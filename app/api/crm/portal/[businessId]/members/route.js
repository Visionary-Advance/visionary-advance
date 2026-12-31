// POST { email, name, leadId } — invite. DELETE ?id= — remove access.
import { PortalError, inviteMember, isUuid, revokeMember } from '@/lib/portal'
import { adminPortalRoute, readJson } from '@/lib/portal-route'

export const POST = adminPortalRoute(async ({ businessId, admin, request }) => ({
  member: await inviteMember(businessId, await readJson(request), admin.email),
}))

export const DELETE = adminPortalRoute(({ businessId, request }) => {
  const id = request.nextUrl.searchParams.get('id')
  if (!isUuid(id)) throw new PortalError('Person not found.', 404)
  return revokeMember(businessId, id)
})
