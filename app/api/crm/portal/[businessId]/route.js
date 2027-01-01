// GET — portal members, files, notes and Google posts for one business (admin).
import { listMembers, listPortal } from '@/lib/portal'
import { adminPortalRoute } from '@/lib/portal-route'

export const GET = adminPortalRoute(async ({ businessId }) => {
  const [members, content] = await Promise.all([listMembers(businessId), listPortal(businessId)])
  return { members, ...content }
})
