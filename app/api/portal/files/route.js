// GET — everything the signed-in client's business has in the portal.
import { listPortal } from '@/lib/portal'
import { portalRoute } from '@/lib/portal-route'

// Our own "seen" state stays private.
const forClient = ({ seen_at, ...row }) => row

export const GET = portalRoute(async ({ session }) => {
  const { files, notes, posts } = await listPortal(session.businessId)
  return {
    files: files.map(forClient),
    notes: notes.map(forClient),
    posts: posts.map((p) => ({ ...forClient(p), photos: p.photos.map(forClient) })),
  }
})
