'use client'

// Upload queue shared by the client portal and the CRM Files section.
// Bytes go straight from the browser to storage in resumable 6 MB chunks.

import { useCallback, useEffect, useRef, useState } from 'react'
import * as tus from 'tus-js-client'
import { fileProblem, photoProblem } from '@/lib/portal-shared'

const PARALLEL = 3
const THUMB_PX = 480

// Windows gives iPhone photos no type at all.
const isHeic = (file) => /\.(heic|heif)$/i.test(file.name)
const typeOf = (file) => file.type || (isHeic(file) ? 'image/heic' : '')

/** Small JPEG preview, or null when the browser can't read the image (HEIC outside Safari). */
async function makeThumb(file) {
  if (!typeOf(file).startsWith('image/')) return null
  try {
    const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' })
    const scale = Math.min(1, THUMB_PX / Math.max(bitmap.width, bitmap.height))
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(bitmap.width * scale))
    canvas.height = Math.max(1, Math.round(bitmap.height * scale))
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = '#e4e4e7' // JPEG has no transparency; keeps white logos visible
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
    bitmap.close()
    return await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.8))
  } catch {
    return null
  }
}

function sendBytes(file, slot, onProgress, onUpload) {
  return new Promise((resolve, reject) => {
    const upload = new tus.Upload(file, {
      endpoint: slot.endpoint,
      headers: { 'x-signature': slot.token },
      retryDelays: [0, 2000, 5000, 10000, 20000, 30000],
      // The default stops at once when the phone is offline; keep trying instead.
      onShouldRetry: (err) => {
        const status = err.originalResponse?.getStatus() || 0
        return status < 400 || status >= 500 || status === 409 || status === 423
      },
      chunkSize: 6 * 1024 * 1024, // Supabase requires exactly 6 MB
      uploadDataDuringCreation: true,
      storeFingerprintForResuming: false, // each upload has its own signed path
      metadata: {
        bucketName: slot.bucket,
        objectName: slot.path,
        contentType: typeOf(file) || 'application/octet-stream',
        cacheControl: '3600',
      },
      onProgress: (sent, total) => onProgress(sent / total),
      onSuccess: resolve,
      onError: reject,
    })
    onUpload(upload)
    upload.start()
  })
}

/**
 * api: { start(body) → slot, finish(id), done() }
 * start/finish throw Errors with readable messages. done() runs once per emptied queue.
 */
export function useUploads(api) {
  const [items, setItems] = useState([])
  const queue = useRef([])
  const active = useRef(0)
  const finished = useRef(0)
  const apiRef = useRef(api)
  useEffect(() => { apiRef.current = api })

  const patch = (key, change) => setItems((all) => all.map((i) => (i.key === key ? { ...i, ...change } : i)))

  const pump = useCallback(() => {
    while (active.current < PARALLEL && queue.current.length) {
      const job = queue.current.shift()
      active.current += 1
      run(job).finally(() => {
        active.current -= 1
        if (active.current === 0 && queue.current.length === 0 && finished.current) {
          finished.current = 0
          apiRef.current.done?.()
        }
        pump()
      })
    }

    async function run(job) {
      const { key, file, folder, postId } = job
      patch(key, { state: 'sending', error: null })
      try {
        if (!job.sent) {
          const onProgress = (p) => patch(key, { progress: p })
          if (job.upload) {
            // Retry: carry on from the last chunk that arrived.
            await new Promise((resolve, reject) => {
              job.upload.options.onSuccess = resolve
              job.upload.options.onError = reject
              job.upload.start()
            })
          } else {
            const thumb = await makeThumb(file)
            job.slot = await apiRef.current.start({ name: file.name, size: file.size, type: typeOf(file), folder, postId, thumb: !!thumb })
            if (thumb && job.slot.thumbUploadUrl) {
              await fetch(job.slot.thumbUploadUrl, { method: 'PUT', headers: { 'Content-Type': 'image/jpeg' }, body: thumb }).catch(() => {})
            }
            await sendBytes(file, job.slot, onProgress, (u) => { job.upload = u })
          }
          job.sent = true
        }
        await apiRef.current.finish(job.slot.id)
        finished.current += 1
        setItems((all) => all.filter((i) => i.key !== key))
      } catch (err) {
        console.error('Upload failed:', err)
        // tus errors are technical; ours are written for people.
        const message = err.originalRequest ? 'The connection dropped.' : err.message
        patch(key, { state: 'failed', error: message, job })
      }
    }
  }, [])

  // postId: these are photos for that Google post.
  const add = useCallback((files, folder, postId) => {
    const next = [...files].map((file) => {
      const key = crypto.randomUUID()
      const problem = (postId ? photoProblem : fileProblem)(file)
      if (!problem) queue.current.push({ key, file, folder, postId })
      return { key, name: file.name, size: file.size, progress: 0, state: problem ? 'rejected' : 'waiting', error: problem }
    })
    setItems((all) => [...all, ...next])
    pump()
  }, [pump])

  const retry = useCallback((item) => {
    queue.current.push(item.job)
    patch(item.key, { state: 'waiting', error: null })
    pump()
  }, [pump])

  const dismiss = useCallback((key) => setItems((all) => all.filter((i) => i.key !== key)), [])

  const busy = items.some((i) => i.state === 'sending' || i.state === 'waiting')
  useEffect(() => {
    if (!busy) return
    const warn = (e) => e.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [busy])

  return { items, add, retry, dismiss, busy }
}
