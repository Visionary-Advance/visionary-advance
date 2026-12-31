import { deletePost, editPost } from '@/lib/portal'
import { portalRoute, readJson } from '@/lib/portal-route'

export const PATCH = portalRoute(async ({ session, params, request }) =>
  editPost(session.businessId, params.id, await readJson(request))
)

export const DELETE = portalRoute(({ session, params }) =>
  deletePost(session.businessId, params.id, { clientOnly: true })
)
