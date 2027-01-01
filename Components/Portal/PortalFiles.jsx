'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Download, FileText, Film, Image as ImageIcon, Upload } from 'lucide-react'
import { FOLDERS, MAX_FILE_BYTES, MAX_FILE_NOTE_CHARS, MAX_NOTE_CHARS, formatBytes } from '@/lib/portal-shared'
import DeleteButton, { ring } from './DeleteButton'
import { portalApi } from './portalApi'
import { primaryButton } from './PortalCard'
import PortalPosts from './PortalPosts'
import UploadList from './UploadList'
import { useUploads } from './useUploads'

const shortDate = (v) => new Date(v).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })

export function FileIcon({ type, className }) {
  const Icon = type?.startsWith('image/') ? ImageIcon : type?.startsWith('video/') ? Film : FileText
  return <Icon className={className} aria-hidden />
}

export default function PortalFiles({ businessName, email, memberId, businesses }) {
  const [files, setFiles] = useState(null)
  const [notes, setNotes] = useState([])
  const [posts, setPosts] = useState([])
  const [view, setView] = useState('files')
  const [folder, setFolder] = useState('photos')
  const [error, setError] = useState('')
  const [dragging, setDragging] = useState(false)
  const input = useRef(null)

  const load = useCallback(async () => {
    try {
      const data = await portalApi('/api/portal/files')
      setFiles(data.files)
      setNotes(data.notes)
      setPosts(data.posts)
      setError('')
    } catch (err) {
      if (err.status === 401) window.location.reload()
      else setError(err.message)
    }
  }, [])
  useEffect(() => { load() }, [load])

  const uploadApi = {
    start: (body) => portalApi('/api/portal/uploads', 'POST', body),
    finish: async (id) => {
      await portalApi(`/api/portal/uploads/${id}`, 'POST')
      load()
    },
    done: () => portalApi('/api/portal/notify', 'POST').catch(() => {}),
  }
  // Two queues, both kept here so switching tabs never stops an upload.
  const uploads = useUploads(uploadApi)
  const postUploads = useUploads(uploadApi)

  const shown = useMemo(() => files?.filter((f) => f.folder === folder) || [], [files, folder])
  const folderLabel = FOLDERS.find((f) => f.id === folder).label

  async function act(fn) {
    try {
      await fn()
      setError('')
    } catch (err) {
      setError(err.message)
    }
    load()
  }

  async function signOut() {
    await portalApi('/api/portal/logout', 'POST').catch(() => {})
    window.location.reload()
  }

  async function openBusiness(id) {
    try {
      await portalApi('/api/portal/switch', 'POST', { memberId: id })
      window.location.reload()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-10">
      <header className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm font-medium text-zinc-600">Visionary Advance</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight break-words sm:text-3xl">{businessName}</h1>
          {businesses.length > 1 && (
            <label className="mt-2 flex flex-wrap items-center gap-2 text-sm text-zinc-700">
              Business
              <select value={memberId} disabled={uploads.busy || postUploads.busy} onChange={(e) => openBusiness(e.target.value)} className="min-h-11 max-w-full rounded-lg border border-zinc-400 bg-white px-3 text-base">
                {businesses.map((b) => <option key={b.memberId} value={b.memberId}>{b.name}</option>)}
              </select>
            </label>
          )}
        </div>
        <button type="button" onClick={signOut} title={email} className={`min-h-11 shrink-0 rounded px-2 text-sm font-medium text-zinc-700 underline cursor-pointer ${ring}`}>
          Sign out
        </button>
      </header>

      {error && <p role="alert" className="mt-5 rounded-lg bg-red-50 px-4 py-3 text-red-800">{error}</p>}

      <nav aria-label="Sections" className="mt-6 flex gap-6 border-b border-zinc-300">
        {[['files', 'Files'], ['posts', 'Google posts']].map(([id, label]) => (
          <button
            key={id} type="button" aria-pressed={view === id} onClick={() => setView(id)}
            className={`-mb-px min-h-12 border-b-2 px-1 text-lg font-medium cursor-pointer ${ring} ${view === id ? 'border-teal-700 text-teal-800' : 'border-transparent text-zinc-700 hover:border-zinc-400'}`}
          >
            {label}
          </button>
        ))}
      </nav>

      {/* Hidden, not removed: a half-written post survives a look at the files. */}
      <div hidden={view !== 'posts'}>
        {files !== null && <PortalPosts posts={posts} uploads={postUploads} act={act} reload={load} />}
      </div>

      <div hidden={view !== 'files'}>
      <nav aria-label="Folders" className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {FOLDERS.map((f) => {
          const count = files?.filter((x) => x.folder === f.id).length || 0
          const on = f.id === folder
          return (
            <button
              key={f.id} type="button" aria-pressed={on} onClick={() => setFolder(f.id)}
              className={`flex min-h-12 items-center justify-between rounded-lg border px-4 font-medium cursor-pointer ${ring} ${on ? 'border-teal-700 bg-teal-700 text-white' : 'border-zinc-300 bg-white hover:border-zinc-500'}`}
            >
              {f.label}
              <span className="tabular-nums">{count}</span>
            </button>
          )
        })}
      </nav>

      <section
        aria-label={`Add to ${folderLabel}`}
        onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
        onDragLeave={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setDragging(false) }}
        onDrop={(e) => { e.preventDefault(); setDragging(false); uploads.add(e.dataTransfer.files, folder) }}
        className={`mt-4 rounded-xl border-2 border-dashed p-5 sm:p-8 ${dragging ? 'border-teal-700 bg-teal-50' : 'border-zinc-300 bg-white'}`}
      >
        <div className="text-center">
          <button type="button" onClick={() => input.current.click()} className={`${primaryButton} sm:w-auto`}>
            <Upload className="h-5 w-5" aria-hidden /> Add to {folderLabel}
          </button>
          <input
            ref={input} type="file" multiple className="sr-only" tabIndex={-1} aria-label={`Choose files for ${folderLabel}`}
            onChange={(e) => { uploads.add(e.target.files, folder); e.target.value = '' }}
          />
          <p className="mt-3 text-sm text-zinc-600">
            <span className="hidden sm:inline">Or drop files here. </span>Up to {formatBytes(MAX_FILE_BYTES)} each.
          </p>
        </div>
        <UploadList uploads={uploads} />
        {uploads.busy && <p className="mt-3 text-center text-sm text-zinc-600">Keep this page open until your files finish.</p>}
      </section>

      <section aria-label={folderLabel} className="mt-6">
        {files === null ? (
          !error && <p className="py-8 text-center text-zinc-600">Loading your files…</p>
        ) : shown.length === 0 ? (
          <p className="py-8 text-center text-zinc-600">Nothing in {folderLabel} yet.</p>
        ) : (
          <ul className="grid gap-3 sm:grid-cols-2">
            {shown.map((f) => (
              <FileRow
                key={f.id} file={f}
                onNote={(note) => act(() => portalApi(`/api/portal/files/${f.id}`, 'PATCH', { note }))}
                onMove={(to) => act(() => portalApi(`/api/portal/files/${f.id}`, 'PATCH', { folder: to }))}
                onDelete={() => act(() => portalApi(`/api/portal/files/${f.id}`, 'DELETE'))}
              />
            ))}
          </ul>
        )}
      </section>

      <NotesSection
        notes={notes}
        onAdd={async (body) => { await portalApi('/api/portal/notes', 'POST', { body }); load() }}
        onDelete={(id) => act(() => portalApi(`/api/portal/notes?id=${id}`, 'DELETE'))}
      />
      </div>
    </main>
  )
}

function FileRow({ file, onNote, onMove, onDelete }) {
  const [editing, setEditing] = useState(false)
  const mine = file.source === 'client'
  return (
    <li className="rounded-xl border border-zinc-200 bg-white p-3">
      <div className="flex gap-3">
        <a href={file.viewUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${file.file_name}`} className={`grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-lg bg-zinc-100 ${ring}`}>
          {/* eslint-disable-next-line @next/next/no-img-element -- private, expiring URL */}
          {file.thumbUrl ? <img src={file.thumbUrl} alt="" loading="lazy" className="h-full w-full object-cover" /> : <FileIcon type={file.mime_type} className="h-7 w-7 text-zinc-500" />}
        </a>
        <div className="min-w-0 flex-1">
          <p className="truncate font-medium" title={file.file_name}>{file.file_name}</p>
          <p className="text-sm text-zinc-600">{formatBytes(file.size_bytes)} · {mine ? shortDate(file.created_at) : 'From Visionary Advance'}</p>
          <div className="mt-1 -ml-2 flex items-center">
            <a href={file.downloadUrl} aria-label={`Download ${file.file_name}`} className={`grid h-11 w-11 place-items-center rounded text-zinc-600 hover:text-teal-800 ${ring}`}>
              <Download className="h-4.5 w-4.5" aria-hidden />
            </a>
            {mine && <DeleteButton label={file.file_name} onDelete={onDelete} />}
          </div>
        </div>
      </div>
      {mine && editing ? (
        <form
          className="mt-3 space-y-2"
          onSubmit={(e) => {
            e.preventDefault()
            const form = new FormData(e.currentTarget)
            const to = form.get('folder')
            setEditing(false)
            if (form.get('note').trim() !== (file.note || '')) onNote(form.get('note'))
            if (to !== file.folder) onMove(to)
          }}
        >
          <label className="block text-sm font-medium">
            Note
            <input name="note" autoFocus defaultValue={file.note || ''} maxLength={MAX_FILE_NOTE_CHARS} placeholder="Use this one on the homepage" className="mt-1 min-h-11 w-full rounded-lg border border-zinc-400 px-3 text-base font-normal" />
          </label>
          <label className="block text-sm font-medium">
            Folder
            <select name="folder" defaultValue={file.folder} className="mt-1 min-h-11 w-full rounded-lg border border-zinc-400 bg-white px-3 text-base font-normal">
              {FOLDERS.map((f) => <option key={f.id} value={f.id}>{f.label}</option>)}
            </select>
          </label>
          <button type="submit" className={`min-h-11 rounded-lg bg-zinc-900 px-4 text-sm font-semibold text-white cursor-pointer ${ring}`}>Save</button>
          <button type="button" onClick={() => setEditing(false)} className={`ml-2 min-h-11 rounded px-2 text-sm underline cursor-pointer ${ring}`}>Cancel</button>
        </form>
      ) : (
        <>
          {file.note && <p className="mt-2 text-sm break-words text-zinc-800">{file.note}</p>}
          {mine && (
            <button type="button" onClick={() => setEditing(true)} aria-label={`Add a note to or move ${file.file_name}`} className={`mt-1 min-h-11 rounded text-sm font-medium text-teal-800 underline cursor-pointer ${ring}`}>
              {file.note ? 'Edit note or move' : 'Add a note or move'}
            </button>
          )}
        </>
      )}
    </li>
  )
}

function NotesSection({ notes, onAdd, onDelete }) {
  const [body, setBody] = useState('')
  const [state, setState] = useState('idle')
  const [error, setError] = useState('')

  async function submit(e) {
    e.preventDefault()
    setState('busy')
    setError('')
    try {
      await onAdd(body)
      setBody('')
      setState('sent')
    } catch (err) {
      setError(err.message)
      setState('idle')
    }
  }

  return (
    <section aria-labelledby="notes-title" className="mt-10 border-t border-zinc-200 pt-8">
      <h2 id="notes-title" className="text-xl font-semibold">Notes and links</h2>
      <form onSubmit={submit} className="mt-3">
        <label htmlFor="portal-note" className="text-zinc-700">
          Paste wording for a page, or a link to files kept somewhere else. Please don't send passwords here.
        </label>
        <textarea
          id="portal-note" rows={4} required maxLength={MAX_NOTE_CHARS} value={body}
          onChange={(e) => { setBody(e.target.value); setState('idle') }}
          className="mt-3 w-full rounded-lg border border-zinc-400 bg-white p-3 text-base focus:outline-2 focus:outline-teal-700"
        />
        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
        <div className="mt-2 flex items-center gap-3">
          <button type="submit" disabled={state === 'busy'} className={`${primaryButton} sm:w-auto`}>{state === 'busy' ? 'Sending…' : 'Send note'}</button>
          <span role="status" className="text-sm text-zinc-700">{state === 'sent' ? 'Sent.' : ''}</span>
        </div>
      </form>
      <ul className="mt-6 space-y-3">
        {notes.map((n) => (
          <li key={n.id} className="flex items-start gap-2 rounded-xl border border-zinc-200 bg-white p-4">
            <div className="min-w-0 flex-1">
              <p className="break-words whitespace-pre-wrap">{n.body}</p>
              <p className="mt-1 text-sm text-zinc-600">{n.author_name} · {shortDate(n.created_at)}</p>
            </div>
            <DeleteButton label="this note" onDelete={() => onDelete(n.id)} />
          </li>
        ))}
      </ul>
    </section>
  )
}
