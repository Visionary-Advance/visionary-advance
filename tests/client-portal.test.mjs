// Client portal: sign-in and isolation tests, run against a dev server.
//   PORTAL_MUTE_ALERTS=1 npx next dev -p 3111 -H localhost
//   node --env-file=.env.local --test tests/client-portal.test.mjs
// Uses the real database: creates two "ZZ portal test" businesses and removes
// them, with their files, at the end. Sends no email.
import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import crypto from 'node:crypto'
import { createClient } from '@supabase/supabase-js'
import * as tus from 'tus-js-client'

const BASE = process.env.PORTAL_TEST_URL || 'http://localhost:3111'
const { NEXT_PUBLIC_SUPABASE_URL: URL_, SUPABASE_SERVICE_ROLE_KEY: SERVICE, NEXT_PUBLIC_SUPABASE_ANON_KEY: ANON } = process.env
const noSession = { auth: { persistSession: false } }
const db = createClient(URL_, SERVICE, noSession)
const anon = createClient(URL_, ANON, noSession)
const sha = (t) => crypto.createHash('sha256').update(t).digest('hex')
const ok = ({ data, error }) => { assert.ifError(error); return data }

const businesses = []
let A, B

async function call(client, path, method = 'GET', body) {
  const res = await fetch(BASE + path, {
    method,
    headers: { ...(client ? { cookie: `va_portal=${client.cookie}` } : {}), 'content-type': 'application/json' },
    body: body && JSON.stringify(body),
  })
  return { status: res.status, body: await res.json().catch(() => ({})), res }
}

async function makeLink(memberId, ms = 60_000) {
  const token = crypto.randomBytes(32).toString('base64url')
  ok(await db.from('client_portal_links').insert({ member_id: memberId, token_hash: sha(token), expires_at: new Date(Date.now() + ms).toISOString() }))
  return token
}

async function makeCode(email, code, extra = {}) {
  const id = crypto.randomUUID()
  ok(await db.from('client_portal_codes').insert({ id, email, code_hash: sha(`${id}:${code}`), expires_at: new Date(Date.now() + 60_000).toISOString(), ...extra }))
  return id
}
const tryCode = (email, code) => call(null, '/api/portal/code', 'POST', { email, code })

async function makeClient(label) {
  const business = ok(await db.from('crm_businesses').insert({ name: `ZZ portal test ${label}` }).select().single())
  businesses.push(business.id)
  const member = ok(await db.from('client_portal_members').insert({ business_id: business.id, email: `portal-test-${label}@example.com` }).select().single())
  const { res } = await call(null, '/api/portal/enter', 'POST', { token: await makeLink(member.id) })
  const header = res.headers.get('set-cookie')
  return { business, member, header, cookie: header.match(/va_portal=([^;]+)/)[1] }
}

function send(slot, bytes, endpoint = slot.endpoint, path = slot.path) {
  return new Promise((resolve, reject) => {
    new tus.Upload(bytes, {
      endpoint, headers: { 'x-signature': slot.token }, chunkSize: 6 * 1024 * 1024, retryDelays: null,
      uploadDataDuringCreation: true, metadata: { bucketName: slot.bucket, objectName: path, contentType: 'text/plain' },
      onSuccess: resolve, onError: reject,
    }).start()
  })
}

async function upload(client, name, bytes) {
  const { status, body: slot } = await call(client, '/api/portal/uploads', 'POST', { name, size: bytes.length, type: 'text/plain', folder: 'documents' })
  assert.equal(status, 200)
  await send(slot, bytes)
  assert.equal((await call(client, `/api/portal/uploads/${slot.id}`, 'POST')).status, 200)
  return slot
}

before(async () => { [A, B] = await Promise.all([makeClient('a'), makeClient('b')]) })

after(async () => {
  ok(await db.from('client_portal_codes').delete().like('email', 'portal-test-%@example.com'))
  for (const id of businesses) {
    const { data } = await db.storage.from('client-files').list(id, { limit: 100 })
    if (data?.length) ok(await db.storage.from('client-files').remove(data.map((f) => `${id}/${f.name}`)))
    ok(await db.from('client_portal_files').delete().eq('business_id', id))
    ok(await db.from('client_portal_posts').delete().eq('business_id', id))
    ok(await db.from('crm_businesses').delete().eq('id', id))
  }
})

test('session cookie is httpOnly and SameSite', () => {
  assert.match(A.header, /HttpOnly/i)
  assert.match(A.header, /SameSite=lax/i)
})

test('links work once, expire, and only one of two clicks wins', async () => {
  const enter = (token) => call(null, '/api/portal/enter', 'POST', { token })
  const token = await makeLink(A.member.id)
  const both = await Promise.all([enter(token), enter(token)])
  assert.deepEqual(both.map((r) => r.status).sort(), [200, 410])
  assert.equal((await enter(await makeLink(A.member.id, -1000))).status, 410)
  assert.equal((await enter('x'.repeat(43))).status, 410)
  assert.equal((await enter({ a: 1 })).status, 410)
})

test('codes: right one signs in for 30 days, once', async () => {
  await makeCode(A.member.email, '012345')
  assert.equal((await tryCode(B.member.email, '012345')).status, 401)
  const r = await tryCode(` ${A.member.email.toUpperCase()} `, '012 345')
  assert.equal(r.status, 200)
  assert.match(r.res.headers.get('set-cookie'), /Max-Age=2592000/)
  assert.match(r.res.headers.get('set-cookie'), /HttpOnly/i)
  assert.equal((await tryCode(A.member.email, '012345')).status, 401)
})

test('codes: expired, replaced and malformed ones are refused', async () => {
  await makeCode(A.member.email, '111111', { expires_at: new Date(Date.now() - 1000).toISOString() })
  assert.equal((await tryCode(A.member.email, '111111')).status, 401)
  await makeCode(A.member.email, '222222', { created_at: new Date(Date.now() - 5000).toISOString() })
  await makeCode(A.member.email, '333333')
  assert.equal((await tryCode(A.member.email, '222222')).status, 401)
  for (const bad of ['', '33333', null, { a: 1 }, ['333333', '1']]) assert.equal((await tryCode(A.member.email, bad)).status, 401)
  assert.equal((await tryCode('nobody-here@example.com', '333333')).status, 401)
})

test('codes: five wrong tries lock it, even all at once', async () => {
  const id = await makeCode(B.member.email, '444444')
  await Promise.all(Array.from({ length: 12 }, () => tryCode(B.member.email, '000000')))
  const { attempts } = ok(await db.from('client_portal_codes').select('attempts').eq('id', id).single())
  assert.ok(attempts >= 1 && attempts <= 5, `attempts ${attempts}`)
  for (let i = attempts; i < 5; i++) await tryCode(B.member.email, '000000')
  assert.equal((await tryCode(B.member.email, '444444')).status, 401)
})

test('switching works only between businesses the same email was invited to', async () => {
  const session = { cookie: A.cookie }
  assert.equal((await call(session, '/api/portal/switch', 'POST', { memberId: B.member.id })).status, 404)
  const second = ok(await db.from('client_portal_members').insert({ business_id: B.business.id, email: A.member.email }).select().single())
  assert.equal((await call(session, '/api/portal/switch', 'POST', { memberId: second.id })).status, 200)
  const { body: slot } = await call(session, '/api/portal/uploads', 'POST', { name: 'x.txt', size: 5, folder: 'other' })
  assert.ok(slot.path.startsWith(`${B.business.id}/`))
  assert.equal((await call(session, '/api/portal/switch', 'POST', { memberId: A.member.id })).status, 200)
  ok(await db.from('client_portal_members').delete().eq('id', second.id))
})

test('login gives the same answer for unknown addresses', async () => {
  const r = await call(null, '/api/portal/login', 'POST', { email: 'nobody-here@example.com' })
  assert.equal(r.status, 200)
  assert.deepEqual(r.body, { ok: true })
})

test('signed-out and forged sessions are refused everywhere', async () => {
  const id = crypto.randomUUID()
  for (const client of [null, { cookie: 'forged' }]) {
    for (const [path, method] of [['files', 'GET'], [`files/${id}`, 'DELETE'], [`files/${id}`, 'PATCH'], ['uploads', 'POST'], [`uploads/${id}`, 'POST'], ['notes', 'POST'], ['notify', 'POST'], ['switch', 'POST'], ['posts', 'POST'], [`posts/${id}`, 'PATCH'], [`posts/${id}`, 'DELETE']]) {
      assert.equal((await call(client, `/api/portal/${path}`, method, method === 'GET' ? undefined : {})).status, 401, `${method} ${path}`)
    }
  }
})

test('a client session does not open admin routes or the cron', async () => {
  const base = `/api/crm/portal/${A.business.id}`
  for (const [path, method] of [['', 'GET'], ['/members', 'POST'], ['/members', 'DELETE'], ['/uploads', 'POST'], ['/uploads', 'PATCH'], ['/files', 'DELETE'], ['/seen', 'POST'], ['/notify', 'POST'], ['/posts', 'PATCH'], ['/posts', 'DELETE']]) {
    assert.equal((await call(A, base + path, method, method === 'GET' ? undefined : {})).status, 401, `${method} ${path}`)
  }
  assert.notEqual((await call(A, '/api/cron/client-portal')).status, 200)
})

test('files: 13 MB upload arrives intact and stays with its business', async () => {
  const bytes = crypto.randomBytes(13 * 1024 * 1024)
  const slot = await upload(A, 'plans ü "final".txt', bytes)

  const mine = (await call(A, '/api/portal/files')).body.files
  assert.equal(mine.length, 1)
  assert.equal(mine[0].size_bytes, bytes.length)
  assert.equal('seen_at' in mine[0], false)
  const got = await fetch(mine[0].downloadUrl)
  assert.match(got.headers.get('content-disposition'), /attachment/)
  assert.equal(sha(Buffer.from(await got.arrayBuffer())), sha(bytes))

  // B can't list, edit, finish or delete it, even with the id. A body business id is ignored.
  assert.equal((await call(B, `/api/portal/files?businessId=${A.business.id}`)).body.files.length, 0)
  assert.equal((await call(B, `/api/portal/files/${slot.id}`, 'PATCH', { note: 'hi' })).status, 404)
  assert.equal((await call(B, `/api/portal/files/${slot.id}`, 'DELETE')).status, 404)
  assert.equal((await call(B, `/api/portal/uploads/${slot.id}`, 'POST')).status, 404)
  const other = await call(B, '/api/portal/uploads', 'POST', { name: 'x.txt', size: 5, folder: 'other', businessId: A.business.id })
  assert.ok(other.body.path.startsWith(`${B.business.id}/`))

  // B's upload token only works for B's reserved path.
  await assert.rejects(send(other.body, Buffer.from('hello'), other.body.endpoint, `${A.business.id}/planted.txt`))
  assert.equal((await call(B, `/api/portal/uploads/${other.body.id}`, 'POST')).status, 409)

  // The bucket is private.
  assert.notEqual((await fetch(`${URL_}/storage/v1/object/public/client-files/${slot.path}`)).status, 200)
  assert.ok((await anon.storage.from('client-files').download(slot.path)).error)

  // The owner can edit and delete it, and the bytes go too.
  assert.equal((await call(A, `/api/portal/files/${slot.id}`, 'PATCH', { note: 'homepage', folder: 'photos' })).status, 200)
  assert.equal((await call(A, `/api/portal/files/${slot.id}`, 'DELETE')).status, 200)
  assert.ok((await db.storage.from('client-files').info(slot.path)).error)
})

test('clients cannot change or delete files we shared', async () => {
  const id = crypto.randomUUID()
  ok(await db.from('client_portal_files').insert({ id, business_id: A.business.id, source: 'team', folder: 'other', file_name: 'proof.pdf', storage_path: `${A.business.id}/${id}.pdf`, status: 'ready' }))
  assert.equal((await call(A, `/api/portal/files/${id}`, 'DELETE')).status, 404)
  assert.equal((await call(A, `/api/portal/files/${id}`, 'PATCH', { note: 'x' })).status, 404)
})

test('bad files are refused before upload', async () => {
  const good = { name: 'a.txt', size: 5, folder: 'other' }
  for (const bad of [{ size: 51 * 1024 * 1024 }, { size: 0 }, { size: '5' }, { name: 'virus.exe' }, { name: '' }, { folder: '../x' }]) {
    assert.equal((await call(A, '/api/portal/uploads', 'POST', { ...good, ...bad })).status, 400, JSON.stringify(bad))
  }
})

test('notes stay with their business', async () => {
  const { body: { note } } = await call(A, '/api/portal/notes', 'POST', { body: 'Use the blue logo' })
  assert.equal((await call(B, '/api/portal/files')).body.notes.length, 0)
  assert.equal((await call(B, `/api/portal/notes?id=${note.id}`, 'DELETE')).status, 404)
  assert.equal((await call(A, `/api/portal/notes?id=${note.id}`, 'DELETE')).status, 200)
  assert.equal((await call(A, '/api/portal/notes', 'POST', { body: '  ' })).status, 400)
})

test('Google posts: photos, edits and deletes stay with their business', async () => {
  const good = { kind: 'project', title: 'Cedar fence', location: 'South Eugene', details: 'Replaced 80 feet.', quote: 'Great work', starts_on: '2026-12-01' }
  const { status, body: { id } } = await call(A, '/api/portal/posts', 'POST', { ...good, businessId: B.business.id, posted_at: '2026-01-01' })
  assert.equal(status, 200)
  const photo = { name: 'fence.JPG', size: 5, type: 'image/jpeg', postId: id }
  const { body: slot } = await call(A, '/api/portal/uploads', 'POST', { ...photo, folder: 'logos' })
  await send(slot, Buffer.from('hello'))
  assert.equal((await call(A, `/api/portal/uploads/${slot.id}`, 'POST')).status, 200)

  const mine = (await call(A, '/api/portal/files')).body
  assert.equal(mine.files.some((f) => f.id === slot.id), false)
  assert.equal(mine.posts.length, 1)
  assert.equal(mine.posts[0].posted_at, null)
  assert.equal('seen_at' in mine.posts[0], false)
  assert.equal('seen_at' in mine.posts[0].photos[0], false)
  assert.deepEqual(mine.posts[0].photos.map((f) => [f.id, f.folder]), [[slot.id, 'photos']])

  assert.equal((await call(B, '/api/portal/files')).body.posts.length, 0)
  assert.equal((await call(B, `/api/portal/posts/${id}`, 'PATCH', good)).status, 404)
  assert.equal((await call(B, `/api/portal/posts/${id}`, 'DELETE')).status, 404)
  assert.equal((await call(B, '/api/portal/uploads', 'POST', photo)).status, 404)
  assert.equal((await call(A, '/api/portal/uploads', 'POST', { ...photo, postId: 'x' })).status, 404)
  assert.equal((await call(A, '/api/portal/uploads', 'POST', { ...photo, name: 'fence.heic' })).status, 400)

  assert.equal((await call(A, `/api/portal/posts/${id}`, 'PATCH', { ...good, title: 'Cedar gate' })).status, 200)
  // Once it is on Google the client can no longer change it.
  ok(await db.from('client_portal_posts').update({ posted_at: new Date().toISOString() }).eq('id', id))
  assert.equal((await call(A, `/api/portal/posts/${id}`, 'PATCH', good)).status, 404)
  assert.equal((await call(A, `/api/portal/posts/${id}`, 'DELETE')).status, 404)
  assert.equal((await call(A, '/api/portal/uploads', 'POST', photo)).status, 404)
  ok(await db.from('client_portal_posts').update({ posted_at: null }).eq('id', id))
  assert.equal((await call(A, `/api/portal/posts/${id}`, 'DELETE')).status, 200)
  assert.ok((await db.storage.from('client-files').info(slot.path)).error)
})

test('Google posts: missing or bad details are refused', async () => {
  const offer = { kind: 'offer', title: '10% off', details: 'Decks', starts_on: '2026-12-01', ends_on: '2026-12-31' }
  for (const bad of [{ kind: 'x' }, { title: ' ' }, { title: 'x'.repeat(101) }, { details: '' }, { kind: 'project' }, { ends_on: '' }, { ends_on: '2026-11-30' }, { starts_on: '2026-02-31' }]) {
    assert.equal((await call(A, '/api/portal/posts', 'POST', { ...offer, ...bad })).status, 400, JSON.stringify(bad))
  }
})

test('the public key reads none of the portal or SEO plan tables', async () => {
  for (const t of ['client_portal_members', 'client_portal_links', 'client_portal_codes', 'client_portal_sessions', 'client_portal_files', 'client_portal_notes', 'client_portal_posts', 'seo_plans', 'seo_plan_tasks']) {
    assert.ok((await anon.from(t).select('*').limit(1)).error, t)
  }
  // The service role still works for SEO.
  ok(await db.from('seo_plans').select('id').limit(1))
})

test('removing access ends open sessions; signing out does too', async () => {
  const token = await makeLink(B.member.id)
  const { res } = await call(null, '/api/portal/enter', 'POST', { token })
  const second = { cookie: res.headers.get('set-cookie').match(/va_portal=([^;]+)/)[1] }
  assert.equal((await call(second, '/api/portal/files')).status, 200)
  await call(second, '/api/portal/logout', 'POST')
  assert.equal((await call(second, '/api/portal/files')).status, 401)

  const unused = await makeLink(B.member.id)
  ok(await db.from('client_portal_members').update({ revoked_at: new Date().toISOString() }).eq('id', B.member.id))
  assert.equal((await call(B, '/api/portal/files')).status, 401)
  assert.equal((await call(null, '/api/portal/enter', 'POST', { token: unused })).status, 410)
})
