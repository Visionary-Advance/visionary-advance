// POST { email, code } — swaps an emailed 6-digit code for a session cookie.
import { PortalError, redeemCode } from '@/lib/portal'
import { respond, readJson, sessionResponse } from '@/lib/portal-route'

export const POST = (request) =>
  respond(async () => {
    const { email, code } = await readJson(request)
    const session = await redeemCode(email, code)
    // One message for every cause, so it never reveals which addresses have access.
    if (!session) throw new PortalError("That code isn't right, or it has expired. Check the newest email, or get a new code.", 401)
    return sessionResponse(session)
  })
