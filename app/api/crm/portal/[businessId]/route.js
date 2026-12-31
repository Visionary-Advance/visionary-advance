// GET — portal members, files and notes for one business (admin).
import { listFiles, listMembers, listNotes } from '@/lib/portal'
import { adminPortalRoute } from '@/lib/portal-route'

export const GET = adminPortalRoute(async ({ businessId }) => {
  const [members, files, notes] = await Promise.all([listMembers(businessId), listFiles(businessId), listNotes(businessId)])
  return { members, files, notes }
})
