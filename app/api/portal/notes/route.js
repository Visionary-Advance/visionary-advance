import { after } from 'next/server'
import { addNote, deleteNote, notifyNewItems } from '@/lib/portal'
import { portalRoute, readJson } from '@/lib/portal-route'

export const POST = portalRoute(async ({ session, request }) => {
  const { seen_at, ...note } = await addNote(session, (await readJson(request)).body)
  after(() => notifyNewItems(session.businessId).catch((e) => console.error('Portal notify failed:', e)))
  return { note }
})

export const DELETE = portalRoute(({ session, request }) =>
  deleteNote(session.businessId, request.nextUrl.searchParams.get('id'))
)
