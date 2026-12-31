// POST { email } — emails a 6-digit sign-in code. Same answer whether or not the address has access.
import { after } from 'next/server'
import { requestLoginCode, PortalError } from '@/lib/portal'
import { respond, readJson } from '@/lib/portal-route'

export const POST = (request) =>
  respond(async () => {
    const { email } = await readJson(request)
    if (typeof email !== 'string' || !/^\s*\S+@\S+\.\S+\s*$/.test(email)) {
      throw new PortalError('Enter a valid email address.')
    }
    // After the response, so its timing doesn't reveal which addresses exist.
    after(() => requestLoginCode(email).catch((e) => console.error('Portal sign-in email failed:', e)))
  })
