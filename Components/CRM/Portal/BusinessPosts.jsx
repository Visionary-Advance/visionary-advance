'use client'

// Google post ideas from the client, inside the CRM Files section: copy the
// text, download the photos, publish on Google, then mark as posted.

import { useState } from 'react'
import { Copy, Download, Trash2 } from 'lucide-react'
import { Button, inputClass } from '@/Components/Admin/ui'
import { POST_KINDS, postText } from '@/lib/portal-shared'

const day = (v) => new Date(v.length === 10 ? `${v}T12:00:00` : v).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })

export default function BusinessPosts({ posts, busy, onCopy, onDownload, onPosted, onDelete }) {
  const [showPosted, setShowPosted] = useState(false)
  if (!posts.length) return null
  const waiting = posts.filter((p) => !p.posted_at)
  const posted = posts.length - waiting.length
  const shown = showPosted ? posts : waiting

  return (
    <div className="mt-6 border-t border-adm-border pt-4">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="mr-auto text-sm font-medium">Google posts ({waiting.length} to publish)</h3>
        {posted > 0 && <Button size="sm" variant="ghost" aria-pressed={showPosted} onClick={() => setShowPosted(!showPosted)}>{showPosted ? 'Hide posted' : `Show ${posted} posted`}</Button>}
      </div>
      {shown.length === 0 && <p className="mt-2 text-sm text-adm-muted">Everything is posted.</p>}
      <ul className="mt-2 space-y-3">
        {shown.map((p) => <Post key={p.id} post={p} {...{ busy, onCopy, onDownload, onPosted, onDelete }} />)}
      </ul>
    </div>
  )
}

function Post({ post, busy, onCopy, onDownload, onPosted, onDelete }) {
  const [step, setStep] = useState('')
  const [url, setUrl] = useState('')
  const isNew = !post.seen_at || post.photos.some((f) => !f.seen_at)
  const dates = post.kind === 'offer'
    ? `Runs ${day(post.starts_on)} to ${day(post.ends_on)}`
    : post.starts_on && `Finished ${day(post.starts_on)}`

  return (
    <li className="rounded-lg border border-adm-border bg-adm-surface p-3 text-sm">
      <p className="text-xs text-adm-muted">
        {[isNew && 'New', POST_KINDS.find((k) => k.id === post.kind).label, dates, post.author_name, `Sent ${day(post.created_at)}`].filter(Boolean).join(' · ')}
      </p>
      {post.photos.length > 0 ? (
        <ul className="mt-2 flex flex-wrap gap-2">
          {post.photos.map((f) => (
            <li key={f.id}>
              <a href={f.viewUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${f.file_name}`} className="block h-24 w-24 overflow-hidden rounded-lg bg-adm-raised">
                {/* eslint-disable-next-line @next/next/no-img-element -- private, expiring URL */}
                <img src={f.thumbUrl || f.viewUrl} alt="" loading="lazy" className="h-full w-full object-cover" />
              </a>
            </li>
          ))}
        </ul>
      ) : <p className="mt-2 text-adm-warn">No photos arrived for this post.</p>}
      <p className="mt-2 break-words whitespace-pre-wrap">{postText(post)}</p>

      {post.posted_at ? (
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span className="mr-auto text-adm-good">Posted {day(post.posted_at)}</span>
          {post.posted_url && <Button size="sm" href={post.posted_url} external>View on Google</Button>}
          <Button size="sm" variant="ghost" disabled={!!busy} onClick={() => onPosted(post, false)}>Undo</Button>
        </div>
      ) : step === 'posted' ? (
        <form className="mt-3 flex flex-wrap items-center gap-2" onSubmit={(e) => { e.preventDefault(); onPosted(post, true, url) }}>
          <label htmlFor={`url-${post.id}`} className="sr-only">Link to the post on Google (optional)</label>
          <input id={`url-${post.id}`} type="url" pattern="https://.*" autoFocus value={url} onChange={(e) => setUrl(e.target.value)} placeholder="Link to the post (optional)" className={`${inputClass} max-w-xs`} />
          <Button type="submit" variant="primary" disabled={!!busy}>Mark as posted</Button>
          <Button variant="ghost" onClick={() => setStep('')}>Cancel</Button>
        </form>
      ) : (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Button size="sm" icon={Copy} onClick={() => onCopy(postText(post))}>Copy text</Button>
          {post.photos.length === 1 && <Button size="sm" icon={Download} href={post.photos[0].downloadUrl}>Download photo</Button>}
          {post.photos.length > 1 && <Button size="sm" icon={Download} disabled={!!busy} onClick={() => onDownload(post)}>Download {post.photos.length} photos</Button>}
          <Button size="sm" variant="primary" onClick={() => setStep('posted')}>Mark as posted</Button>
          {step === 'delete'
            ? <Button size="sm" variant="danger" disabled={!!busy} onClick={() => onDelete(post)}>Delete post and photos?</Button>
            : <Button size="sm" variant="ghost" icon={Trash2} aria-label={`Delete ${post.title}`} onClick={() => setStep('delete')} />}
        </div>
      )}
    </li>
  )
}
