import { deleteFile, editFile } from '@/lib/portal'
import { portalRoute, readJson } from '@/lib/portal-route'

export const PATCH = portalRoute(async ({ session, params, request }) =>
  editFile(session.businessId, params.id, await readJson(request))
)

export const DELETE = portalRoute(({ session, params }) =>
  deleteFile(session.businessId, params.id, { clientOnly: true })
)
