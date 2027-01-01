'use client'

// Google posts tab: the client sends photos and details, we publish them on
// their Google Business Profile.

import { useEffect, useRef, useState } from 'react'
import { ImagePlus, X } from 'lucide-react'
import { MAX_POST_PHOTOS, POST_KINDS, POST_LIMITS, POST_PHOTO_TYPES, photoProblem } from '@/lib/portal-shared'
import DeleteButton, { ring } from './DeleteButton'
import { portalApi } from './portalApi'
import { primaryButton } from './PortalCard'
import UploadList from './UploadList'

// Dates are plain days; noon keeps them from slipping to the day before.
const day = (v) => new Date(v.length === 10 ? `${v}T12:00:00` : v).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
const field = 'mt-1 w-full rounded-lg border border-zinc-400 bg-white px-3 text-base font-normal focus:outline-2 focus:outline-teal-700'
const textButton = `min-h-11 rounded text-sm font-medium text-teal-800 underline cursor-pointer ${ring}`

const COPY = {
  project: {
    title: 'What did you do?', titleHint: 'Replaced a cedar fence',
    details: 'Tell us about the job', detailsHint: 'What did the customer need, what did you do, and how did it turn out? Materials and sizes help.',
  },
  update: {
    title: "What's the news?", titleHint: 'Now booking spring projects',
    details: 'Tell us more', detailsHint: 'What should customers know, and what should they do next?',
  },
  offer: {
    title: "What's the offer?", titleHint: '10% off deck staining',
    details: 'Offer details', detailsHint: 'What is included, who it is for, and any limits.',
  },
}

export default function PortalPosts({ posts, uploads, act, reload }) {
  const [formKey, setFormKey] = useState(0)
  const [sent, setSent] = useState(false)

  async function create(body, photos) {
    const { id } = await portalApi('/api/portal/posts', 'POST', body)
    uploads.add(photos, 'photos', id)
    setFormKey((k) => k + 1)
    setSent(true)
    reload()
  }

  return (
    <>
      <section aria-labelledby="new-post" className="mt-6 rounded-xl border border-zinc-300 bg-white p-5 sm:p-8">
        <h2 id="new-post" className="text-xl font-semibold">Send us a Google post</h2>
        <p className="mt-1 text-zinc-700">Send photos and a few details. We will write it up and post it on your Google Business Profile.</p>
        <PostForm key={formKey} onSave={create} onEdit={() => setSent(false)} />
        <p role="status" className="mt-3 text-zinc-800">
          {sent && (uploads.busy ? 'Sending your photos. Keep this page open until they finish.' : !uploads.items.length && 'Sent. Thank you!')}
        </p>
        <UploadList uploads={uploads} />
      </section>

      <section aria-labelledby="sent-posts" className="mt-8">
        <h2 id="sent-posts" className="text-xl font-semibold">Your posts</h2>
        {posts.length === 0 ? (
          <p className="py-6 text-zinc-600">Nothing sent yet. A finished job is a good first one.</p>
        ) : (
          <ul className="mt-3 space-y-3">
            {posts.map((p) => <PostCard key={p.id} post={p} uploads={uploads} act={act} reload={reload} />)}
          </ul>
        )}
      </section>
    </>
  )
}

function PostForm({ post, onSave, onCancel, onEdit }) {
  const [kind, setKind] = useState(post?.kind || 'project')
  const [photos, setPhotos] = useState([])
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const input = useRef(null)
  const copy = COPY[kind]

  // Free the previews when the form goes away.
  const latest = useRef(photos)
  useEffect(() => { latest.current = photos })
  useEffect(() => () => latest.current.forEach((p) => URL.revokeObjectURL(p.url)), [])

  function addPhotos(list) {
    const good = []
    let problem = ''
    for (const file of list) {
      const bad = photoProblem(file)
      if (bad) problem = `${file.name}: ${bad}`
      else if (photos.length + good.length >= MAX_POST_PHOTOS) problem = `A post can have ${MAX_POST_PHOTOS} photos.`
      else good.push({ file, url: URL.createObjectURL(file), key: crypto.randomUUID() })
    }
    setPhotos([...photos, ...good])
    setError(problem)
    onEdit?.()
  }

  async function submit(e) {
    e.preventDefault()
    if (!post && !photos.length) {
      setError('Add at least one photo.')
      return
    }
    const body = { ...Object.fromEntries(new FormData(e.currentTarget)), kind }
    setBusy(true)
    setError('')
    try {
      await onSave(body, photos.map((p) => p.file))
    } catch (err) {
      setError(err.message)
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit} onChange={onEdit} className="mt-5 space-y-5">
      <fieldset>
        <legend className="font-medium">What kind of post?</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {POST_KINDS.map((k) => (
            <label key={k.id} className={`flex min-h-11 items-center rounded-lg border px-4 font-medium cursor-pointer has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-teal-700 ${kind === k.id ? 'border-teal-700 bg-teal-700 text-white' : 'border-zinc-300 bg-white hover:border-zinc-500'}`}>
              <input type="radio" name="kind" value={k.id} checked={kind === k.id} onChange={() => setKind(k.id)} className="sr-only" />
              {k.label}
            </label>
          ))}
        </div>
      </fieldset>

      {!post && (
        <div>
          <p className="font-medium">Photos</p>
          <p className="text-sm text-zinc-600">JPG or PNG, up to {MAX_POST_PHOTOS}. Before and after shots work well. These will be public.</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {photos.map((p) => (
              <li key={p.key} className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element -- local preview */}
                <img src={p.url} alt={p.file.name} className="h-24 w-24 rounded-lg object-cover" />
                <button
                  type="button" aria-label={`Remove ${p.file.name}`}
                  onClick={() => { URL.revokeObjectURL(p.url); setPhotos(photos.filter((x) => x.key !== p.key)) }}
                  className={`absolute top-0 right-0 grid h-11 w-11 place-items-center cursor-pointer ${ring}`}
                >
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-zinc-900 text-white"><X className="h-4 w-4" aria-hidden /></span>
                </button>
              </li>
            ))}
            {photos.length < MAX_POST_PHOTOS && (
              <li>
                <button type="button" onClick={() => input.current.click()} className={`grid h-24 w-24 place-content-center justify-items-center gap-1 rounded-lg border-2 border-dashed border-zinc-400 text-sm font-medium cursor-pointer hover:border-teal-700 ${ring}`}>
                  <ImagePlus className="h-6 w-6" aria-hidden /> Add
                  <span className="sr-only">photos</span>
                </button>
              </li>
            )}
          </ul>
          <input ref={input} type="file" multiple accept={POST_PHOTO_TYPES} className="sr-only" tabIndex={-1} aria-label="Choose photos for this post"
            onChange={(e) => { addPhotos([...e.target.files]); e.target.value = '' }} />
        </div>
      )}

      <label className="block font-medium">
        {copy.title}
        <input name="title" required maxLength={POST_LIMITS.title} defaultValue={post?.title} placeholder={copy.titleHint} className={`${field} min-h-12`} />
      </label>

      <label className="block font-medium">
        {kind === 'project' ? 'Where was the job?' : 'Area it applies to (optional)'}
        <span className="block text-sm font-normal text-zinc-600">{kind === 'project' ? "City or neighborhood. Leave out the customer's street address." : 'City or neighborhood.'}</span>
        <input name="location" required={kind === 'project'} maxLength={POST_LIMITS.location} defaultValue={post?.location || ''} placeholder="South Eugene" className={`${field} min-h-12`} />
      </label>

      <label className="block font-medium">
        {copy.details}
        <span className="block text-sm font-normal text-zinc-600">{copy.detailsHint}</span>
        <textarea name="details" required rows={5} maxLength={POST_LIMITS.details} defaultValue={post?.details} className={`${field} py-3`} />
      </label>

      {kind === 'project' && (
        <>
          <label className="block font-medium">
            What did the customer say? (optional)
            <textarea name="quote" rows={2} maxLength={POST_LIMITS.quote} defaultValue={post?.quote || ''} className={`${field} py-3`} />
          </label>
          <label className="block font-medium sm:max-w-xs">
            Date finished (optional)
            <input name="starts_on" type="date" defaultValue={post?.starts_on || ''} className={`${field} min-h-12`} />
          </label>
        </>
      )}
      {kind === 'offer' && (
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block font-medium">First day<input name="starts_on" type="date" required defaultValue={post?.starts_on || ''} className={`${field} min-h-12`} /></label>
          <label className="block font-medium">Last day<input name="ends_on" type="date" required defaultValue={post?.ends_on || ''} className={`${field} min-h-12`} /></label>
        </div>
      )}

      {error && <p role="alert" className="text-red-700">{error}</p>}
      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={busy} className={`${primaryButton} sm:w-auto`}>{busy ? 'Sending…' : post ? 'Save changes' : 'Send post'}</button>
        {onCancel && <button type="button" onClick={onCancel} className={textButton}>Cancel</button>}
      </div>
    </form>
  )
}

function PostCard({ post, uploads, act, reload }) {
  const [editing, setEditing] = useState(false)
  const input = useRef(null)
  const open = !post.posted_at
  const url = `/api/portal/posts/${post.id}`
  const facts = [
    POST_KINDS.find((k) => k.id === post.kind).label,
    post.location,
    post.starts_on && (post.ends_on ? `${day(post.starts_on)} to ${day(post.ends_on)}` : day(post.starts_on)),
  ].filter(Boolean)

  return (
    <li className="rounded-xl border border-zinc-200 bg-white p-4">
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold break-words">{post.title}</h3>
          <p className="text-sm break-words text-zinc-600">{facts.join(' · ')}</p>
        </div>
        <span className={`shrink-0 rounded-full px-3 py-1 text-sm font-medium ${open ? 'bg-zinc-100 text-zinc-800' : 'bg-teal-50 text-teal-900'}`}>
          {open ? 'With us' : `Posted ${day(post.posted_at)}`}
        </span>
      </div>

      {post.photos.length > 0 ? (
        <ul className="mt-3 flex flex-wrap gap-2">
          {post.photos.map((f) => (
            <li key={f.id}>
              <a href={f.viewUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${f.file_name}`} className={`block h-20 w-20 overflow-hidden rounded-lg bg-zinc-100 ${ring}`}>
                {/* eslint-disable-next-line @next/next/no-img-element -- private, expiring URL */}
                <img src={f.thumbUrl || f.viewUrl} alt="" loading="lazy" className="h-full w-full object-cover" />
              </a>
              {open && editing && <DeleteButton label={f.file_name} onDelete={() => act(() => portalApi(`/api/portal/files/${f.id}`, 'DELETE'))} />}
            </li>
          ))}
        </ul>
      ) : open && !uploads.busy && <p className="mt-3 text-sm text-red-700">No photos arrived for this post. Add one below.</p>}

      {editing ? (
        <PostForm post={post} onCancel={() => setEditing(false)}
          onSave={async (body) => { await portalApi(url, 'PATCH', body); setEditing(false); reload() }} />
      ) : (
        <>
          <p className="mt-3 break-words whitespace-pre-wrap">{post.details}</p>
          {post.quote && <p className="mt-2 break-words text-zinc-700">Customer: {post.quote}</p>}
          {post.posted_url && <a href={post.posted_url} target="_blank" rel="noopener noreferrer" className={`mt-2 inline-flex items-center ${textButton}`}>See it on Google</a>}
          {open && (
            <div className="mt-2 flex flex-wrap items-center gap-x-4">
              <button type="button" onClick={() => setEditing(true)} aria-label={`Edit ${post.title}`} className={textButton}>Edit</button>
              {post.photos.length < MAX_POST_PHOTOS && <button type="button" onClick={() => input.current.click()} aria-label={`Add photos to ${post.title}`} className={textButton}>Add photos</button>}
              <input ref={input} type="file" multiple accept={POST_PHOTO_TYPES} className="sr-only" tabIndex={-1} aria-label={`Choose photos for ${post.title}`}
                onChange={(e) => { uploads.add(e.target.files, 'photos', post.id); e.target.value = '' }} />
              <DeleteButton label={post.title} onDelete={() => act(() => portalApi(url, 'DELETE'))} />
            </div>
          )}
        </>
      )}
    </li>
  )
}
