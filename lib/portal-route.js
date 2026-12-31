// lib/portal-route.js
// Wrappers for client portal API routes, so no handler can skip its guard.

import { NextResponse } from 'next/server'
import { requireAdmin } from './admin-api-auth'
import { PortalError, SESSION_COOKIE, SESSION_SECONDS, getPortalSession, isUuid } from './portal'

export async function respond(fn) {
  try {
    const data = await fn()
    return data instanceof Response
      ? data
      : NextResponse.json(data ?? { ok: true }, { headers: { 'Cache-Control': 'no-store' } })
  } catch (error) {
    if (error instanceof PortalError) return NextResponse.json({ error: error.message }, { status: error.status })
    console.error('Client portal error:', error)
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 })
  }
}

/** Signs the browser in: a 30-day cookie that scripts can't read. */
export function sessionResponse(token) {
  const res = NextResponse.json({ ok: true }, { headers: { 'Cache-Control': 'no-store' } })
  res.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_SECONDS,
  })
  return res
}

export const readJson = (request) => request.json().catch(() => ({}))

/** Handler for a signed-in client: fn({ session, request, params }). */
export const portalRoute = (fn) => (request, context) =>
  respond(async () => {
    const session = await getPortalSession(request.cookies.get(SESSION_COOKIE)?.value)
    if (!session) throw new PortalError('Please sign in again.', 401)
    return fn({ session, request, params: await context.params })
  })

/** Handler for an admin on one business: fn({ businessId, admin, request }). */
export const adminPortalRoute = (fn) => (request, context) =>
  respond(async () => {
    const auth = await requireAdmin(request)
    if (!auth.ok) throw new PortalError(auth.error, auth.status)
    const { businessId } = await context.params
    if (!isUuid(businessId)) throw new PortalError('Business not found.', 404)
    return fn({ businessId, admin: auth.user, request })
  })
