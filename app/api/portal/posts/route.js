// POST: a new Google post idea. Its photos follow through /api/portal/uploads
// with postId; the browser calls /notify once they are in.
import { addPost } from '@/lib/portal'
import { portalRoute, readJson } from '@/lib/portal-route'

export const POST = portalRoute(async ({ session, request }) => addPost(session, await readJson(request)))
