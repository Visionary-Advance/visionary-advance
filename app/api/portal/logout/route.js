import { NextResponse } from 'next/server'
import { SESSION_COOKIE, endSession } from '@/lib/portal'
import { respond } from '@/lib/portal-route'

export const POST = (request) =>
  respond(async () => {
    await endSession(request.cookies.get(SESSION_COOKIE)?.value)
    const res = NextResponse.json({ ok: true })
    res.cookies.delete(SESSION_COOKIE)
    return res
  })
