// POST { token } — swaps an invite's one-time link for a session cookie. POST
// only, so email scanners that open links can't use them up.
import { PortalError, redeemLink } from '@/lib/portal'
import { respond, readJson, sessionResponse } from '@/lib/portal-route'

export const POST = (request) =>
  respond(async () => {
    const session = await redeemLink((await readJson(request)).token)
    if (!session) throw new PortalError('This link has expired or was already used.', 410)
    return sessionResponse(session)
  })
