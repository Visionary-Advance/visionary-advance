// lib/portal-shared.js
// Client portal rules used by both the browser and the API. No secrets here.

// Keep in step with the `client-files` bucket limit (see migrations/014_client_portal.sql).
export const MAX_FILE_BYTES = 50 * 1024 * 1024
export const MAX_NOTE_CHARS = 5000
export const MAX_FILE_NOTE_CHARS = 300

export const FOLDERS = [
  { id: 'logos', label: 'Logos' },
  { id: 'photos', label: 'Photos' },
  { id: 'documents', label: 'Documents' },
  { id: 'other', label: 'Other' },
]

export const isFolder = (id) => FOLDERS.some((f) => f.id === id)

// Programs and scripts: nothing a client needs to send us, and risky to open.
const BLOCKED = /\.(exe|msi|bat|cmd|com|scr|ps1|vbs|vbe|js|jse|wsf|hta|jar|lnk|reg|dll|apk|dmg|pkg|app|sh)$/i

/** Returns a plain-language reason a file can't be sent, or null. */
export function fileProblem({ name, size }) {
  if (!name || typeof name !== 'string') return 'This file has no name.'
  if (!Number.isFinite(size) || size <= 0) return 'This file is empty.'
  if (size > MAX_FILE_BYTES) {
    return `Over the ${formatBytes(MAX_FILE_BYTES)} limit. Share a link to it below instead.`
  }
  if (BLOCKED.test(name)) return "Programs and scripts can't be uploaded."
  return null
}

export function formatBytes(bytes) {
  if (!bytes) return '0 KB'
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`
  const mb = bytes / (1024 * 1024)
  return `${mb < 10 ? mb.toFixed(1).replace(/\.0$/, '') : Math.round(mb)} MB`
}

// ---------------------------------------------------------------------------
// Google Business posts

export const MAX_POST_PHOTOS = 10
// Together these stay under Google's 1,500 characters per post.
export const POST_LIMITS = { title: 100, location: 100, details: 1000, quote: 250 }
export const POST_KINDS = [
  { id: 'project', label: 'Finished job' },
  { id: 'update', label: 'News' },
  { id: 'offer', label: 'Offer' },
]

/** Google only takes JPG and PNG. iPhones convert HEIC when the file picker asks for JPG. */
export const POST_PHOTO_TYPES = 'image/jpeg,image/png'
export function photoProblem(file) {
  return fileProblem(file) || (/\.(jpe?g|png)$/i.test(file.name) ? null : 'Google needs a JPG or PNG photo.')
}

/** Text ready to paste into Google. */
export function postText(post) {
  const title = post.title.replace(/[.\s]+$/, '')
  return [
    post.location ? `${title} in ${post.location}` : title,
    post.details,
    post.quote && `“${post.quote.replace(/^["“”\s]+|["“”\s]+$/g, '')}”`,
  ].filter(Boolean).join('\n\n')
}
