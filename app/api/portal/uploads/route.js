// POST { name, size, type, folder, thumb } — reserves a file and returns
// upload tokens. The browser sends the bytes straight to storage.
import { startUpload } from '@/lib/portal'
import { portalRoute, readJson } from '@/lib/portal-route'

export const POST = portalRoute(async ({ session, request }) =>
  startUpload(session.businessId, await readJson(request), {
    source: 'client',
    memberId: session.memberId,
    uploaderName: session.name,
  })
)
