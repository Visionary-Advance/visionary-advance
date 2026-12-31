// POST { memberId } — open another business this person was invited to.
import { SESSION_COOKIE, switchBusiness } from '@/lib/portal'
import { portalRoute, readJson } from '@/lib/portal-route'

export const POST = portalRoute(async ({ session, request }) =>
  switchBusiness(session, request.cookies.get(SESSION_COOKIE).value, (await readJson(request)).memberId)
)
