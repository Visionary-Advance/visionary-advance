// POST { token } — swaps a one-time link for a session cookie. POST only, so
// email scanners that open links can't use them up.
import { NextResponse } from 'next/server'
import { PortalError, SESSION_COOKIE, SESSION_SECONDS, redeemLink } from '@/lib/portal'
import { respond, readJson } from '@/lib/portal-route'

export const POST = (request) =>
  respond(async () => {
    const { token } = await readJson(request)
    const session = await redeemLink(token)
    if (!session) throw new PortalError('This link has expired or was already used.', 410)
    const res = NextResponse.json({ ok: true })
    res.cookies.set(SESSION_COOKIE, session, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: SESSION_SECONDS,
    })
    return res
  })
