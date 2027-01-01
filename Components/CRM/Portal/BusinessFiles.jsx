'use client'

// Files section on a CRM business page: what the client sent, who has portal
// access, and files we share with them.

import { useCallback, useEffect, useRef, useState } from 'react'
import { Download, Trash2, Upload } from 'lucide-react'
import { devopsApi as adminApi } from '@/Components/Admin/DevOps/api'
import { Button, inputClass } from '@/Components/Admin/ui'
import { FileIcon } from '@/Components/Portal/PortalFiles'
import BusinessPosts from './BusinessPosts'
import UploadList from '@/Components/Portal/UploadList'
import { useUploads } from '@/Components/Portal/useUploads'
import { FOLDERS, formatBytes } from '@/lib/portal-shared'

const day = (v) => new Date(v).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })

/** Zip in the browser: the files never pass through our server. */
async function downloadZip(files, zipName) {
  const { downloadZip: makeZip } = await import('client-zip')
  const used = new Map()
  async function* entries() {
    for (const f of files) {
      const res = await fetch(f.viewUrl)
      if (!res.ok) throw new Error(`Couldn't download ${f.file_name}. Refresh the page and try again.`)
      const base = `${f.folder}/${f.file_name}`
      const n = used.get(base) || 0
      used.set(base, n + 1)
      yield { name: n ? base.replace(/(\.[^./]+)?$/, (ext) => ` (${n})${ext}`) : base, input: res, lastModified: new Date(f.created_at) }
    }
  }
  const url = URL.createObjectURL(await makeZip(entries()).blob())
  const a = document.createElement('a')
  a.href = url
  a.download = zipName
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 60_000)
}

export default function BusinessFiles({ businessId, businessName, contacts = [] }) {
  const base = `/api/crm/portal/${businessId}`
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [folder, setFolder] = useState('all')
  const [picked, setPicked] = useState(() => new Set())
  const [busy, setBusy] = useState('')
  const [email, setEmail] = useState('')
  const [confirming, setConfirming] = useState('')
  const input = useRef(null)

  const load = useCallback(async () => {
    try {
      setData(await adminApi(base))
    } catch (err) {
      setError(err.message)
    }
  }, [base])
  useEffect(() => { load() }, [load])

  const uploads = useUploads({
    start: (body) => adminApi(`${base}/uploads`, { method: 'POST', body }),
    finish: async (id) => { await adminApi(`${base}/uploads`, { method: 'PATCH', body: { id } }); load() },
    // One email per batch. The cron covers a tab closed before this runs.
    done: async () => {
      try {
        const { emailed, failed } = await adminApi(`${base}/notify`, { method: 'POST' })
        if (emailed.length) setNotice(`Emailed ${emailed.join(', ')} about the shared files.`)
        if (failed.length) setError(`The files are shared, but the email to ${failed.join(', ')} couldn't be sent.`)
      } catch (err) {
        setError(`The files are shared, but the client may not have been emailed: ${err.message}`)
      }
    },
  })

  async function run(name, fn, done = '') {
    setBusy(name)
    setError('')
    setNotice('')
    setConfirming('')
    try {
      await fn()
      setNotice(done)
    } catch (err) {
      setError(err.message)
    }
    setBusy('')
    load()
  }

  function invite(address) {
    const contact = contacts.find((c) => c.email?.toLowerCase() === address.trim().toLowerCase())
    return run('invite', async () => {
      await adminApi(`${base}/members`, { method: 'POST', body: { email: address, name: contact?.full_name, leadId: contact?.id } })
      setEmail('')
    }, `Invite sent to ${address.trim()}.`)
  }

  const files = data?.files || []
  const notes = data?.notes || []
  const posts = data?.posts || []
  const members = data?.members || []
  const shown = folder === 'all' ? files : files.filter((f) => f.folder === folder)
  const selected = files.filter((f) => picked.has(f.id))
  const newCount = [...files, ...notes, ...posts].filter((x) => !x.seen_at || x.photos?.some((f) => !f.seen_at)).length
  const toggle = (id) => setPicked((s) => { const n = new Set(s); if (!n.delete(id)) n.add(id); return n })
  const invited = new Set(members.map((m) => m.email))
  const suggestions = contacts.filter((c) => c.email && !invited.has(c.email.toLowerCase()))

  return (
    <section aria-labelledby="files-title" className="rounded-xl border border-adm-border bg-[#0a0a0a] p-4 text-adm-text sm:p-6">
      <div className="flex flex-wrap items-center gap-2">
        <h2 id="files-title" className="mr-auto text-sm font-medium uppercase tracking-wider text-adm-muted">
          Files{newCount > 0 && <span className="ml-2 rounded-full bg-adm-accent-solid px-2 py-0.5 text-xs normal-case tracking-normal text-white">{newCount} new</span>}
        </h2>
        {newCount > 0 && <Button size="sm" loading={busy === 'seen'} onClick={() => run('seen', () => adminApi(`${base}/seen`, { method: 'POST' }))}>Mark as seen</Button>}
        <Button size="sm" icon={Upload} onClick={() => input.current.click()}>Share a file</Button>
        <input ref={input} type="file" multiple className="sr-only" tabIndex={-1} aria-label="Choose files to share with this client"
          onChange={(e) => { uploads.add(e.target.files, folder === 'all' ? 'documents' : folder); e.target.value = '' }} />
      </div>

      {error && <p role="alert" className="mt-3 text-sm text-adm-bad">{error}</p>}
      <p role="status" className="text-sm text-adm-good">{notice}</p>
      <UploadList uploads={uploads} />

      {!data ? (
        !error && <p className="py-6 text-center text-sm text-adm-muted">Loading files…</p>
      ) : (
        <>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {[{ id: 'all', label: 'All' }, ...FOLDERS].map((f) => (
              <Button key={f.id} size="sm" variant={folder === f.id ? 'primary' : 'ghost'} aria-pressed={folder === f.id} onClick={() => setFolder(f.id)}>{f.label}</Button>
            ))}
            {shown.length > 0 && (
              <Button size="sm" className="ml-auto" icon={Download} loading={busy === 'zip'}
                onClick={() => run('zip', () => downloadZip(selected.length ? selected : shown, `${businessName} files.zip`))}>
                {selected.length ? `Download ${selected.length}` : `Download all ${shown.length}`}
              </Button>
            )}
          </div>

          {shown.length === 0 ? (
            <p className="py-6 text-center text-sm text-adm-muted">{members.length ? 'No files here yet.' : 'No files yet. Invite the client below to get started.'}</p>
          ) : (
            <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {shown.map((f) => (
                <li key={f.id} className="overflow-hidden rounded-lg border border-adm-border bg-adm-surface">
                  <div className="relative">
                    <a href={f.viewUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${f.file_name}`} className="grid h-28 place-items-center bg-adm-raised">
                      {/* eslint-disable-next-line @next/next/no-img-element -- private, expiring URL */}
                      {f.thumbUrl ? <img src={f.thumbUrl} alt="" loading="lazy" className="h-28 w-full object-cover" /> : <FileIcon type={f.mime_type} className="h-7 w-7 text-adm-muted" />}
                    </a>
                    <label className="absolute top-0 left-0 cursor-pointer p-2">
                      <input type="checkbox" checked={picked.has(f.id)} onChange={() => toggle(f.id)} aria-label={`Select ${f.file_name}`} className="h-4 w-4 accent-teal-600" />
                    </label>
                    {!f.seen_at && <span className="absolute top-2 right-2 rounded bg-adm-accent-solid px-1.5 text-xs text-white">New</span>}
                  </div>
                  <div className="p-2 text-xs">
                    <p className="truncate text-sm" title={f.file_name}>{f.file_name}</p>
                    <p className="text-adm-muted">{formatBytes(f.size_bytes)} · {day(f.created_at)}</p>
                    <p className="truncate text-adm-muted">{f.source === 'team' ? 'Shared by you' : f.uploader_name}</p>
                    {f.note && <p className="mt-1 break-words">{f.note}</p>}
                    <div className="mt-1 flex items-center gap-1">
                      <Button size="sm" variant="ghost" icon={Download} href={f.downloadUrl} aria-label={`Download ${f.file_name}`} />
                      {confirming === f.id
                        ? <Button size="sm" variant="danger" onClick={() => run('delete', () => adminApi(`${base}/files?id=${f.id}`, { method: 'DELETE' }))}>Delete?</Button>
                        : <Button size="sm" variant="ghost" icon={Trash2} aria-label={`Delete ${f.file_name}`} onClick={() => setConfirming(f.id)} />}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}

          <BusinessPosts
            posts={posts} busy={busy}
            onCopy={(text) => run('copy', () => navigator.clipboard.writeText(text), 'Text copied.')}
            onDownload={(p) => run('zip', () => downloadZip(p.photos, `${businessName} ${p.title} photos.zip`.replace(/[\\/:*?"<>|]/g, '')))}
            onPosted={(p, posted, url) => run('posted', () => adminApi(`${base}/posts`, { method: 'PATCH', body: { id: p.id, posted, url } }), posted ? 'Marked as posted. The client can see it in their portal.' : '')}
            onDelete={(p) => run('delete', () => adminApi(`${base}/posts?id=${p.id}`, { method: 'DELETE' }))}
          />

          {notes.length > 0 && (
            <div className="mt-6">
              <h3 className="text-sm font-medium">Notes and links</h3>
              <ul className="mt-2 space-y-2">
                {notes.map((n) => (
                  <li key={n.id} className="rounded-lg border border-adm-border p-3 text-sm">
                    <p className="break-words whitespace-pre-wrap">{n.body}</p>
                    <p className="mt-1 text-xs text-adm-muted">{!n.seen_at && 'New · '}{n.author_name} · {day(n.created_at)}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-6 border-t border-adm-border pt-4">
            <h3 className="text-sm font-medium">Portal access</h3>
            <ul className="mt-2 divide-y divide-adm-border">
              {members.map((m) => (
                <li key={m.id} className="flex flex-wrap items-center gap-2 py-2 text-sm">
                  <span className="mr-auto min-w-0 break-all">
                    {m.email}
                    <span className="ml-2 text-xs text-adm-muted">{m.last_login_at ? `Last signed in ${day(m.last_login_at)}` : `Invited ${day(m.invited_at)}`}</span>
                  </span>
                  <Button size="sm" variant="ghost" disabled={!!busy} onClick={() => invite(m.email)}>Resend</Button>
                  {confirming === m.id
                    ? <Button size="sm" variant="danger" onClick={() => run('revoke', () => adminApi(`${base}/members?id=${m.id}`, { method: 'DELETE' }), `${m.email} no longer has access.`)}>Remove access?</Button>
                    : <Button size="sm" variant="danger-ghost" onClick={() => setConfirming(m.id)}>Remove</Button>}
                </li>
              ))}
            </ul>
            <form className="mt-3 flex flex-wrap gap-2" onSubmit={(e) => { e.preventDefault(); invite(email) }}>
              <label htmlFor="portal-invite" className="sr-only">Email to invite</label>
              <input id="portal-invite" type="email" required list="portal-contacts" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="client@example.com" className={`${inputClass} max-w-xs`} />
              <datalist id="portal-contacts">{suggestions.map((c) => <option key={c.id} value={c.email}>{c.full_name}</option>)}</datalist>
              <Button type="submit" variant="primary" loading={busy === 'invite'}>Invite to portal</Button>
            </form>
          </div>
        </>
      )}
    </section>
  )
}
