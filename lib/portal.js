// lib/portal.js
// Client portal (server only): invites, sign-in codes, sessions, files and notes.
//
// Portal people are not Supabase Auth users (WaaS shares this database and
// turns every auth user into a customer). An invite email has a one-time
// link; after that they sign in with an emailed 6-digit code. Either gives an
// httpOnly session cookie. Only hashes of links, codes and sessions are stored.
//
// Every function here takes the business id from the caller. Portal routes must
// pass the one from getPortalSession(), never one sent by the browser.

import crypto from 'crypto'
import { Resend } from 'resend'
import { supabaseCRM as supabase } from './supabase-crm'
import { logActivity } from './crm'
import { sendPushToAll } from './push'
import { sendN8nNotification } from './n8n'
import {
  FOLDERS, MAX_FILE_NOTE_CHARS, MAX_NOTE_CHARS, MAX_POST_PHOTOS, POST_KINDS, POST_LIMITS, fileProblem, isFolder, photoProblem,
} from './portal-shared'

export const BUCKET = 'client-files'
export const SESSION_COOKIE = 'va_portal'
export const SESSION_SECONDS = 30 * 24 * 60 * 60

const CODE_MS = 15 * 60 * 1000
const INVITE_LINK_MS = 7 * 24 * 60 * 60 * 1000
// Together these leave a guesser about 100 tries a day out of a million codes.
const MAX_CODE_ATTEMPTS = 5
const MAX_CODES_PER_WINDOW = 3
const MAX_CODES_PER_DAY = 20
const MAX_PENDING_UPLOADS = 300
const MAX_WAITING_POSTS = 100
const MAX_THUMB_BYTES = 1024 * 1024
const VIEW_SECONDS = 60 * 60
const DAY_MS = 24 * 60 * 60 * 1000

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
const EMAIL = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]+$/

/** An error whose message is safe to show to the person using the page. */
export class PortalError extends Error {
  constructor(message, status = 400) {
    super(message)
    this.status = status
  }
}

export const isUuid = (v) => typeof v === 'string' && UUID.test(v)
const hash = (token) => crypto.createHash('sha256').update(token).digest('hex')
const newToken = () => crypto.randomBytes(32).toString('base64url')
const ago = (ms) => new Date(Date.now() - ms).toISOString()
const ahead = (ms) => new Date(Date.now() + ms).toISOString()
const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

function cleanEmail(raw) {
  const email = String(raw || '').trim().toLowerCase()
  if (!EMAIL.test(email) || email.length > 254) throw new PortalError('Enter a valid email address.')
  return email
}

function must({ data, error }) {
  if (error) throw error
  return data
}

// Sign-in links must never be built from a request's Host header.
function baseUrl() {
  if (process.env.NODE_ENV === 'development') return process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  if (process.env.VERCEL_ENV === 'preview' && process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`
  return 'https://visionaryadvance.com'
}

// ---------------------------------------------------------------------------
// Sign-in

async function createLink(memberId, lifetimeMs) {
  const token = newToken()
  must(
    await supabase
      .from('client_portal_links')
      .insert({ member_id: memberId, token_hash: hash(token), expires_at: ahead(lifetimeMs) })
  )
  // In the fragment, so the token never reaches server logs or Referer headers.
  return `${baseUrl()}/portal/enter#${token}`
}

async function sendEmail({ to, subject, heading, intro, code, buttons = [], footer }) {
  const resend = new Resend(process.env.RESEND_API_KEY)
  const buttonHtml = buttons
    .map(
      (b) => `<p style="margin:24px 0"><a href="${escapeHtml(b.url)}" style="background:#0f766e;color:#fff;padding:13px 22px;text-decoration:none;border-radius:8px;display:inline-block;font-weight:600">${escapeHtml(b.label)}</a></p>`
    )
    .join('')
  const codeHtml = code
    ? `<p style="margin:24px 0;font-size:34px;font-weight:700;letter-spacing:8px;font-family:Consolas,Menlo,monospace">${escapeHtml(code)}</p>`
    : ''
  const { error } = await resend.emails.send({
    from: 'Visionary Advance <no-reply@mail.visionaryadvance.com>',
    to,
    subject,
    html: `<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;max-width:520px;margin:0 auto;color:#18181b;line-height:1.55"><h1 style="font-size:22px">${escapeHtml(heading)}</h1><p>${escapeHtml(intro)}</p>${codeHtml}${buttonHtml}<p style="color:#71717a;font-size:14px">${escapeHtml(footer)}</p></div>`,
    text: [heading, intro, ...(code ? [code] : []), ...buttons.map((b) => `${b.label}: ${b.url}`), footer].join('\n\n'),
  })
  if (error) throw new Error(`Portal email failed: ${error.message}`)
}

/** Email a 6-digit sign-in code if this address has access. Never reveals whether it does. */
export async function requestLoginCode(rawEmail) {
  const email = cleanEmail(rawEmail)
  const members = must(
    await supabase.from('client_portal_members').select('id').eq('email', email).is('revoked_at', null).limit(1)
  )
  if (!members.length) return

  const id = crypto.randomUUID()
  const code = String(crypto.randomInt(0, 1_000_000)).padStart(6, '0')
  must(
    await supabase
      .from('client_portal_codes')
      .insert({ id, email, code_hash: hash(`${id}:${code}`), expires_at: ahead(CODE_MS) })
  )
  // Counted after the insert, so requests sent at the same moment can't slip past the limits.
  const sent = must(
    await supabase.from('client_portal_codes').select('created_at').eq('email', email).gte('created_at', ago(DAY_MS))
  )
  const recent = sent.filter((r) => new Date(r.created_at) > Date.now() - CODE_MS).length
  if (recent > MAX_CODES_PER_WINDOW || sent.length > MAX_CODES_PER_DAY) {
    must(await supabase.from('client_portal_codes').delete().eq('id', id))
    return
  }

  await sendEmail({
    to: email,
    subject: `${code} is your Visionary Advance sign-in code`,
    heading: 'Your sign-in code',
    intro: 'Enter this code on the client portal page. It works once, for the next 15 minutes.',
    code,
    footer: "If you didn't ask for this, you can ignore this email. Never share this code with anyone.",
  })
}

/** Swap an emailed code for a session token. Returns null if it's wrong, used up or expired. */
export async function redeemCode(rawEmail, rawCode) {
  const email = cleanEmail(rawEmail)
  const code = String(rawCode ?? '').replace(/\s/g, '')
  if (!/^\d{6}$/.test(code)) return null

  // Only the newest code counts.
  const row = must(
    await supabase
      .from('client_portal_codes')
      .select('id, code_hash, attempts, expires_at, used_at')
      .eq('email', email)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle()
  )
  if (!row || row.used_at || row.attempts >= MAX_CODE_ATTEMPTS || new Date(row.expires_at) <= new Date()) return null

  // Pay for the attempt before checking it. The match on `attempts` means
  // guesses sent at the same moment can't share one attempt.
  const right = crypto.timingSafeEqual(Buffer.from(hash(`${row.id}:${code}`)), Buffer.from(row.code_hash))
  const claimed = must(
    await supabase
      .from('client_portal_codes')
      .update({ attempts: row.attempts + 1, ...(right ? { used_at: new Date().toISOString() } : {}) })
      .eq('id', row.id)
      .eq('attempts', row.attempts)
      .is('used_at', null)
      .select('id')
  )
  if (!right || !claimed.length) return null

  // Someone with several businesses starts in the one they used last.
  const [member] = must(
    await supabase
      .from('client_portal_members')
      .select('id')
      .eq('email', email)
      .is('revoked_at', null)
      .order('last_login_at', { ascending: false, nullsFirst: false })
      .limit(1)
  )
  return member ? startSession(member.id) : null
}

async function startSession(memberId) {
  const session = newToken()
  must(
    await supabase.from('client_portal_sessions').insert({
      member_id: memberId,
      token_hash: hash(session),
      expires_at: ahead(SESSION_SECONDS * 1000),
    })
  )
  must(
    await supabase.from('client_portal_members').update({ last_login_at: new Date().toISOString() }).eq('id', memberId)
  )
  return session
}

/** Every business this signed-in person can open. */
export async function listPortalBusinesses(session) {
  const rows = must(
    await supabase
      .from('client_portal_members')
      .select('id, business:crm_businesses(name)')
      .eq('email', session.email)
      .is('revoked_at', null)
  )
  return rows
    .map((r) => ({ memberId: r.id, name: r.business.name }))
    .sort((a, b) => a.name.localeCompare(b.name))
}

/** Move a session to another business the same email address was invited to. */
export async function switchBusiness(session, token, memberId) {
  const allowed = (await listPortalBusinesses(session)).some((b) => b.memberId === memberId)
  if (!allowed) throw new PortalError('Business not found.', 404)
  must(await supabase.from('client_portal_sessions').update({ member_id: memberId }).eq('token_hash', hash(token)))
}

/** Swap a one-time link token for a session token. Returns null if it can't be used. */
export async function redeemLink(token) {
  if (typeof token !== 'string' || token.length < 20 || token.length > 100) return null

  // One conditional update, so two clicks can't both succeed.
  const link = must(
    await supabase
      .from('client_portal_links')
      .update({ used_at: new Date().toISOString() })
      .eq('token_hash', hash(token))
      .is('used_at', null)
      .gt('expires_at', new Date().toISOString())
      .select('member:client_portal_members(id, revoked_at)')
      .maybeSingle()
  )
  if (!link?.member || link.member.revoked_at) return null

  return startSession(link.member.id)
}

/** The signed-in person for a session token, or null. */
export async function getPortalSession(token) {
  if (!token) return null
  const row = must(
    await supabase
      .from('client_portal_sessions')
      .select('member:client_portal_members(id, email, name, lead_id, business_id, revoked_at, business:crm_businesses(name))')
      .eq('token_hash', hash(token))
      .gt('expires_at', new Date().toISOString())
      .maybeSingle()
  )
  const m = row?.member
  if (!m || m.revoked_at) return null
  return {
    memberId: m.id,
    email: m.email,
    name: m.name || m.email,
    businessId: m.business_id,
    businessName: m.business.name,
  }
}

export async function endSession(token) {
  if (token) must(await supabase.from('client_portal_sessions').delete().eq('token_hash', hash(token)))
}

// ---------------------------------------------------------------------------
// Members (admin)

export async function listMembers(businessId) {
  return must(
    await supabase
      .from('client_portal_members')
      .select('id, email, name, invited_at, last_login_at')
      .eq('business_id', businessId)
      .is('revoked_at', null)
      .order('created_at')
  )
}

/** Give an email access (or send a fresh invite) and email the link. */
export async function inviteMember(businessId, { email: rawEmail, name, leadId }, invitedBy) {
  const email = cleanEmail(rawEmail)

  const business = must(await supabase.from('crm_businesses').select('name').eq('id', businessId).maybeSingle())
  if (!business) throw new PortalError('Business not found.', 404)

  // Only link a CRM contact that belongs to this business.
  let lead = null
  if (isUuid(leadId)) {
    lead = must(
      await supabase.from('crm_leads').select('id').eq('id', leadId).eq('business_id', businessId).maybeSingle()
    )
  }

  const member = must(
    await supabase
      .from('client_portal_members')
      .upsert(
        {
          business_id: businessId,
          email,
          invited_by: invitedBy,
          invited_at: new Date().toISOString(),
          revoked_at: null,
          ...(name ? { name: String(name).trim().slice(0, 120) } : {}),
          ...(lead ? { lead_id: lead.id } : {}),
        },
        { onConflict: 'business_id,email' }
      )
      .select('id, email, name, invited_at, last_login_at')
      .single()
  )

  try {
    await sendEmail({
      to: email,
      subject: `Send us your files for ${business.name}`,
      heading: `Your file portal for ${business.name}`,
      intro:
        'This is a private place to send us photos, logos, documents and notes for your website. You can add files from your phone or computer.',
      buttons: [{ label: 'Open my portal', url: await createLink(member.id, INVITE_LINK_MS) }],
      footer: `This button works once, for 7 days. After that, sign in any time at ${baseUrl()}/portal with this email address and we will email you a code.`,
    })
  } catch (error) {
    console.error('Portal invite email failed:', error)
    throw new PortalError(`${email} has access, but the invite email couldn't be sent. Try Resend.`, 502)
  }
  return member
}

export async function revokeMember(businessId, memberId) {
  const rows = must(
    await supabase
      .from('client_portal_members')
      .update({ revoked_at: new Date().toISOString() })
      .eq('id', memberId)
      .eq('business_id', businessId)
      .select('id')
  )
  if (!rows.length) throw new PortalError('Person not found.', 404)
  must(await supabase.from('client_portal_sessions').delete().eq('member_id', memberId))
  must(await supabase.from('client_portal_links').delete().eq('member_id', memberId))
}

// ---------------------------------------------------------------------------
// Files

const FILE_FIELDS =
  'id, post_id, source, uploader_name, folder, file_name, storage_path, thumb_path, mime_type, size_bytes, note, seen_at, created_at'

async function signPaths(paths) {
  if (!paths.length) return new Map()
  const signed = must(await supabase.storage.from(BUCKET).createSignedUrls(paths, VIEW_SECONDS))
  return new Map(signed.filter((s) => s.signedUrl).map((s) => [s.path, s.signedUrl]))
}

/** Finished files, newest first, with links that expire after an hour. */
export async function listFiles(businessId) {
  const rows = must(
    await supabase
      .from('client_portal_files')
      .select(FILE_FIELDS)
      .eq('business_id', businessId)
      .eq('status', 'ready')
      .order('created_at', { ascending: false })
      .limit(1000)
  )
  const urls = await signPaths(rows.flatMap((r) => (r.thumb_path ? [r.storage_path, r.thumb_path] : [r.storage_path])))
  return rows.map(({ storage_path, thumb_path, ...r }) => {
    const url = urls.get(storage_path) || null
    return {
      ...r,
      thumbUrl: urls.get(thumb_path) || null,
      viewUrl: url,
      downloadUrl: url && `${url}&download=${encodeURIComponent(r.file_name)}`,
    }
  })
}

/** Reserve a file and return one-file upload tokens for the browser. */
export async function startUpload(businessId, body, { source, memberId = null, uploaderName }) {
  const { name, size, type, thumb, postId } = body || {}
  const folder = postId ? 'photos' : body?.folder
  const problem = (postId ? photoProblem : fileProblem)({ name, size })
  if (problem) throw new PortalError(problem)
  if (!isFolder(folder)) throw new PortalError('Pick a folder.')
  if (postId) await checkRoomForPhoto(businessId, postId)

  const { count, error } = await supabase
    .from('client_portal_files')
    .select('id', { count: 'exact', head: true })
    .eq('business_id', businessId)
    .eq('status', 'pending')
  if (error) throw error
  if (count >= MAX_PENDING_UPLOADS) throw new PortalError('Too many unfinished uploads. Try again tomorrow.', 429)

  const id = crypto.randomUUID()
  const ext = (name.match(/\.([a-z0-9]{1,8})$/i)?.[1] || 'bin').toLowerCase()
  const path = `${businessId}/${id}.${ext}`
  const thumbPath = thumb === true ? `${businessId}/${id}.thumb.jpg` : null

  must(
    await supabase.from('client_portal_files').insert({
      id,
      business_id: businessId,
      post_id: postId || null,
      member_id: memberId,
      source,
      uploader_name: uploaderName,
      folder,
      file_name: name.replace(/[\u0000-\u001f\u007f/\\]/g, '_').slice(0, 200),
      storage_path: path,
      thumb_path: thumbPath,
      mime_type: typeof type === 'string' ? type.slice(0, 120) : null,
      size_bytes: size,
      // Our own uploads need no "new" badge in the CRM.
      ...(source === 'team' ? { seen_at: new Date().toISOString() } : {}),
    })
  )

  const bucket = supabase.storage.from(BUCKET)
  const main = must(await bucket.createSignedUploadUrl(path))
  const small = thumbPath ? must(await bucket.createSignedUploadUrl(thumbPath)) : null
  return {
    id,
    bucket: BUCKET,
    path,
    token: main.token,
    endpoint: `${process.env.NEXT_PUBLIC_SUPABASE_URL.replace('.supabase.co', '.storage.supabase.co')}/storage/v1/upload/resumable/sign`,
    thumbUploadUrl: small?.signedUrl || null,
  }
}

/** Mark an upload finished once the bytes are really in storage. */
export async function finishUpload(businessId, fileId) {
  if (!isUuid(fileId)) throw new PortalError('File not found.', 404)
  const row = must(
    await supabase
      .from('client_portal_files')
      .select('id, status, storage_path, thumb_path')
      .eq('id', fileId)
      .eq('business_id', businessId)
      .maybeSingle()
  )
  if (!row) throw new PortalError('File not found.', 404)
  if (row.status === 'ready') return

  const bucket = supabase.storage.from(BUCKET)
  const { data: info } = await bucket.info(row.storage_path)
  if (!info) throw new PortalError("That upload didn't finish. Try it again.", 409)

  let thumbPath = row.thumb_path
  if (thumbPath) {
    const { data: t } = await bucket.info(thumbPath)
    if (!t) thumbPath = null
    else if (t.size > MAX_THUMB_BYTES) {
      await bucket.remove([thumbPath])
      thumbPath = null
    }
  }
  must(
    await supabase
      .from('client_portal_files')
      .update({ status: 'ready', size_bytes: info.size, thumb_path: thumbPath })
      .eq('id', fileId)
      .eq('business_id', businessId)
  )
}

/** A client changes the note or folder of a file their business sent. */
export async function editFile(businessId, fileId, { note, folder }) {
  if (!isUuid(fileId)) throw new PortalError('File not found.', 404)
  const changes = {}
  if (typeof note === 'string') changes.note = note.trim().slice(0, MAX_FILE_NOTE_CHARS) || null
  if (folder !== undefined) {
    if (!isFolder(folder)) throw new PortalError('Pick a folder.')
    changes.folder = folder
  }
  if (!Object.keys(changes).length) throw new PortalError('Nothing to change.')
  const rows = must(
    await supabase
      .from('client_portal_files')
      .update(changes)
      .eq('id', fileId)
      .eq('business_id', businessId)
      .eq('source', 'client')
      .select('id')
  )
  if (!rows.length) throw new PortalError('File not found.', 404)
}

async function removeRows(rows) {
  if (!rows.length) return
  // Storage first: if it fails the row stays, so the file is never orphaned.
  must(
    await supabase.storage
      .from(BUCKET)
      .remove(rows.flatMap((r) => (r.thumb_path ? [r.storage_path, r.thumb_path] : [r.storage_path])))
  )
  must(await supabase.from('client_portal_files').delete().in('id', rows.map((r) => r.id)))
}

/** Delete one file. Clients can only delete what their own business sent. */
export async function deleteFile(businessId, fileId, { clientOnly }) {
  if (!isUuid(fileId)) throw new PortalError('File not found.', 404)
  let query = supabase
    .from('client_portal_files')
    .select('id, storage_path, thumb_path')
    .eq('id', fileId)
    .eq('business_id', businessId)
  if (clientOnly) query = query.eq('source', 'client')
  const row = must(await query.maybeSingle())
  if (!row) throw new PortalError('File not found.', 404)
  await removeRows([row])
}

// ---------------------------------------------------------------------------
// Google Business posts: the client sends the photos and details, we post them.

const POST_FIELDS =
  'id, author_name, kind, title, location, details, quote, starts_on, ends_on, posted_at, posted_url, seen_at, created_at'

function cleanPost(body) {
  const text = (key) => (typeof body?.[key] === 'string' ? body[key].trim() : '')
  const day = (key) => {
    const v = text(key)
    if (!v) return null
    const d = new Date(`${v}T00:00:00Z`)
    if (!/^20\d\d-\d\d-\d\d$/.test(v) || isNaN(d) || d.toISOString().slice(0, 10) !== v) throw new PortalError('Enter a real date.')
    return v
  }
  const { kind } = body || {}
  if (!POST_KINDS.some((k) => k.id === kind)) throw new PortalError('Pick what kind of post this is.')
  for (const [key, max] of Object.entries(POST_LIMITS)) {
    if (text(key).length > max) throw new PortalError(`Keep the ${key} under ${max} characters.`)
  }
  if (!text('title')) throw new PortalError('Add a short title.')
  if (!text('details')) throw new PortalError('Add a few details.')
  if (kind === 'project' && !text('location')) throw new PortalError('Add the city or neighborhood.')

  const post = {
    kind,
    title: text('title'),
    location: text('location') || null,
    details: text('details'),
    quote: kind === 'project' ? text('quote') || null : null,
    starts_on: kind === 'update' ? null : day('starts_on'),
    ends_on: kind === 'offer' ? day('ends_on') : null,
  }
  if (kind === 'offer') {
    // Google won't take an offer without both.
    if (!post.starts_on || !post.ends_on) throw new PortalError('Add the first and last day of the offer.')
    if (post.ends_on < post.starts_on) throw new PortalError('The offer ends before it starts.')
  }
  return post
}

async function checkRoomForPhoto(businessId, postId) {
  const post = isUuid(postId) && must(
    await supabase
      .from('client_portal_posts')
      .select('id, photos:client_portal_files(id)')
      .eq('id', postId)
      .eq('business_id', businessId)
      .is('posted_at', null)
      .maybeSingle()
  )
  if (!post) throw new PortalError('Post not found.', 404)
  if (post.photos.length >= MAX_POST_PHOTOS) throw new PortalError(`A post can have ${MAX_POST_PHOTOS} photos.`)
}

/** Everything in a business's portal. Photos of a post come with the post, not in files. */
export async function listPortal(businessId) {
  const [all, notes, posts] = await Promise.all([
    listFiles(businessId),
    listNotes(businessId),
    supabase
      .from('client_portal_posts')
      .select(POST_FIELDS)
      .eq('business_id', businessId)
      .order('created_at', { ascending: false })
      .limit(200)
      .then(must),
  ])
  return {
    files: all.filter((f) => !f.post_id),
    notes,
    posts: posts.map((p) => ({ ...p, photos: all.filter((f) => f.post_id === p.id).reverse() })),
  }
}

export async function addPost(session, body) {
  const post = cleanPost(body)
  const { count, error } = await supabase
    .from('client_portal_posts')
    .select('id', { count: 'exact', head: true })
    .eq('business_id', session.businessId)
    .is('posted_at', null)
  if (error) throw error
  if (count >= MAX_WAITING_POSTS) throw new PortalError('You have a lot of posts waiting already. Let us catch up first.', 429)
  return must(
    await supabase
      .from('client_portal_posts')
      .insert({ ...post, business_id: session.businessId, member_id: session.memberId, author_name: session.name })
      .select('id')
      .single()
  )
}

/** A client changes a post we haven't published yet. It shows as new to us again. */
export async function editPost(businessId, postId, body) {
  if (!isUuid(postId)) throw new PortalError('Post not found.', 404)
  const rows = must(
    await supabase
      .from('client_portal_posts')
      .update({ ...cleanPost(body), seen_at: null })
      .eq('id', postId)
      .eq('business_id', businessId)
      .is('posted_at', null)
      .select('id')
  )
  if (!rows.length) throw new PortalError('This post is already on Google, or was deleted.', 404)
}

/** Clients can only delete posts we haven't published yet. */
export async function deletePost(businessId, postId, { clientOnly }) {
  if (!isUuid(postId)) throw new PortalError('Post not found.', 404)
  let query = supabase
    .from('client_portal_posts')
    .select('id, photos:client_portal_files(id, storage_path, thumb_path)')
    .eq('id', postId)
    .eq('business_id', businessId)
  if (clientOnly) query = query.is('posted_at', null)
  const post = must(await query.maybeSingle())
  if (!post) throw new PortalError('Post not found.', 404)
  await removeRows(post.photos)
  must(await supabase.from('client_portal_posts').delete().eq('id', post.id))
}

/** We published it (or marked it by mistake). The client sees this in the portal. */
export async function markPosted(businessId, postId, { posted, url }) {
  if (!isUuid(postId)) throw new PortalError('Post not found.', 404)
  const link = typeof url === 'string' ? url.trim() : ''
  if (link && (!/^https:\/\/[^\s]+$/i.test(link) || link.length > 500)) throw new PortalError('The link must start with https://')
  const now = new Date().toISOString()
  const rows = must(
    await supabase
      .from('client_portal_posts')
      .update(posted === true ? { posted_at: now, posted_url: link || null, seen_at: now } : { posted_at: null, posted_url: null })
      .eq('id', postId)
      .eq('business_id', businessId)
      .select('id')
  )
  if (!rows.length) throw new PortalError('Post not found.', 404)
}

// ---------------------------------------------------------------------------
// Notes

export async function listNotes(businessId) {
  return must(
    await supabase
      .from('client_portal_notes')
      .select('id, author_name, body, seen_at, created_at')
      .eq('business_id', businessId)
      .order('created_at', { ascending: false })
      .limit(200)
  )
}

export async function addNote(session, rawBody) {
  const body = typeof rawBody === 'string' ? rawBody.trim() : ''
  if (!body) throw new PortalError('Write something first.')
  if (body.length > MAX_NOTE_CHARS) throw new PortalError(`Keep it under ${MAX_NOTE_CHARS} characters, or upload it as a document.`)
  return must(
    await supabase
      .from('client_portal_notes')
      .insert({ business_id: session.businessId, member_id: session.memberId, author_name: session.name, body })
      .select('id, author_name, body, seen_at, created_at')
      .single()
  )
}

export async function deleteNote(businessId, noteId) {
  if (!isUuid(noteId)) throw new PortalError('Note not found.', 404)
  const rows = must(
    await supabase.from('client_portal_notes').delete().eq('id', noteId).eq('business_id', businessId).select('id')
  )
  if (!rows.length) throw new PortalError('Note not found.', 404)
}

export async function markSeen(businessId) {
  const seen = { seen_at: new Date().toISOString() }
  must(await supabase.from('client_portal_files').update(seen).eq('business_id', businessId).is('seen_at', null))
  must(await supabase.from('client_portal_notes').update(seen).eq('business_id', businessId).is('seen_at', null))
  must(await supabase.from('client_portal_posts').update(seen).eq('business_id', businessId).is('seen_at', null))
}

// ---------------------------------------------------------------------------
// Notifications

async function timelineLead(businessId, memberIds) {
  if (memberIds.length) {
    const [m] = must(
      await supabase.from('client_portal_members').select('lead_id').in('id', memberIds).not('lead_id', 'is', null).limit(1)
    )
    if (m) return m.lead_id
  }
  const [lead] = must(
    await supabase
      .from('crm_leads')
      .select('id')
      .eq('business_id', businessId)
      .order('is_client', { ascending: false, nullsFirst: false })
      .order('created_at')
      .limit(1)
  )
  return lead?.id || null
}

/**
 * One message for everything new from a business. Rows are claimed by the
 * update, so overlapping calls never announce the same file twice.
 */
export async function notifyNewItems(businessId) {
  const claim = { notified_at: new Date().toISOString() }
  const sent = must(
    await supabase
      .from('client_portal_files')
      .update(claim)
      .eq('business_id', businessId)
      .eq('source', 'client')
      .eq('status', 'ready')
      .is('notified_at', null)
      .select('file_name, folder, member_id, post_id')
  )
  const notes = must(
    await supabase
      .from('client_portal_notes')
      .update(claim)
      .eq('business_id', businessId)
      .is('notified_at', null)
      .select('body, member_id')
  )
  const posts = must(
    await supabase
      .from('client_portal_posts')
      .update(claim)
      .eq('business_id', businessId)
      .is('notified_at', null)
      .select('id, title, location, member_id')
  )
  // Photos that arrive with their post are part of it; later ones get their own mention.
  const files = sent.filter((f) => !f.post_id)
  const latePhotos = sent.filter((f) => f.post_id && !posts.some((p) => p.id === f.post_id))
  if (!files.length && !notes.length && !posts.length && !latePhotos.length) return

  const business = must(await supabase.from('crm_businesses').select('name').eq('id', businessId).single())
  const parts = []
  if (posts.length) parts.push(posts.length === 1 ? '1 Google post' : `${posts.length} Google posts`)
  if (latePhotos.length) parts.push(`${latePhotos.length === 1 ? '1 photo' : `${latePhotos.length} photos`} for a Google post`)
  if (files.length) parts.push(files.length === 1 ? '1 file' : `${files.length} files`)
  if (notes.length) parts.push(notes.length === 1 ? '1 note' : `${notes.length} notes`)
  const title = `${business.name} sent ${new Intl.ListFormat('en').format(parts)}`

  const detail = FOLDERS.map((f) => [f.label, files.filter((x) => x.folder === f.id).length])
    .filter(([, n]) => n)
    .map(([label, n]) => `${label}: ${n}`)
    .concat(posts.map((p) => (p.location ? `${p.title} (${p.location})` : p.title)))
    .concat(notes.map((n) => `"${n.body.slice(0, 160)}"`))
    .join('\n')
  const path = `/admin/crm/businesses/${businessId}`

  const leadId = await timelineLead(businessId, [...posts, ...sent, ...notes].map((r) => r.member_id).filter(Boolean))
  const jobs = [
    leadId &&
      logActivity({
        lead_id: leadId,
        type: 'system',
        title,
        description: detail,
        metadata: { source: 'client_portal', business_id: businessId, file_names: sent.slice(0, 50).map((f) => f.file_name) },
      }),
  ]
  if (process.env.PORTAL_MUTE_ALERTS !== '1') {
    jobs.push(
      sendPushToAll({ title, body: detail, url: path, tag: `portal-${businessId}` }),
      sendN8nNotification({
        type: 'client_portal',
        business: business.name,
        text: `📁 ${title}\n${detail}\nhttps://visionaryadvance.com${path}`,
      })
    )
  }
  for (const r of await Promise.allSettled(jobs)) {
    if (r.status === 'rejected') console.error('Portal notification failed:', r.reason)
  }
}

/**
 * Email everyone with access about files we shared: one email per batch.
 * Rows are claimed by the update, so overlapping calls never email twice.
 */
export async function notifySharedFiles(businessId) {
  const files = must(
    await supabase
      .from('client_portal_files')
      .update({ notified_at: new Date().toISOString() })
      .eq('business_id', businessId)
      .eq('source', 'team')
      .eq('status', 'ready')
      .is('notified_at', null)
      .select('file_name')
  )
  if (!files.length) return { emailed: [], failed: [] }

  const members = await listMembers(businessId)
  const business = must(await supabase.from('crm_businesses').select('name').eq('id', businessId).single())
  const what = files.length === 1 ? 'a file' : `${files.length} files`
  const names = files.slice(0, 5).map((f) => f.file_name).join(', ')
  const more = files.length > 5 ? ` and ${files.length - 5} more` : ''

  // One email each, so people never see each other's addresses.
  const results = await Promise.allSettled(
    members.map((m) =>
      sendEmail({
        to: m.email,
        subject: `We shared ${what} with you for ${business.name}`,
        heading: `We shared ${what} with you`,
        intro: `Ready in your portal for ${business.name}: ${names}${more}.`,
        buttons: [{ label: 'Open my portal', url: `${baseUrl()}/portal` }],
        footer: 'If you are asked to sign in, enter this email address and we will send you a code.',
      })
    )
  )
  const failed = members.filter((_, i) => results[i].status === 'rejected').map((m) => m.email)
  for (const r of results) if (r.status === 'rejected') console.error('Portal shared-file email failed:', r.reason)
  return { emailed: members.map((m) => m.email).filter((e) => !failed.includes(e)), failed }
}

/** Cron: announce batches whose tab was closed early, and clear leftovers. */
export async function portalHousekeeping() {
  const settled = ago(10 * 60 * 1000)
  const [files, notes, posts] = await Promise.all([
    supabase.from('client_portal_files').select('business_id, source').eq('status', 'ready').is('notified_at', null).lt('created_at', settled).limit(500),
    supabase.from('client_portal_notes').select('business_id').is('notified_at', null).lt('created_at', settled).limit(500),
    supabase.from('client_portal_posts').select('business_id').is('notified_at', null).lt('created_at', settled).limit(500),
  ])
  const fileRows = must(files)
  const fromClients = [...fileRows.filter((r) => r.source === 'client'), ...must(notes), ...must(posts)]
  const fromUs = fileRows.filter((r) => r.source === 'team')
  const ids = (rows) => [...new Set(rows.map((r) => r.business_id))]
  for (const id of ids(fromClients)) await notifyNewItems(id)
  for (const id of ids(fromUs)) await notifySharedFiles(id)

  const stale = must(
    await supabase
      .from('client_portal_files')
      .select('id, storage_path, thumb_path')
      .eq('status', 'pending')
      .lt('created_at', ago(DAY_MS))
      .limit(200)
  )
  await removeRows(stale)
  must(await supabase.from('client_portal_links').delete().lt('expires_at', ago(DAY_MS)))
  must(await supabase.from('client_portal_codes').delete().lt('created_at', ago(DAY_MS)))
  must(await supabase.from('client_portal_sessions').delete().lt('expires_at', new Date().toISOString()))
  return { announced: ids(fromClients).length, shared: ids(fromUs).length, staleUploadsRemoved: stale.length }
}
