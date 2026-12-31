// POST — a batch of uploads is done; tell us once. The cron covers closed tabs.
import { after } from 'next/server'
import { notifyNewItems } from '@/lib/portal'
import { portalRoute } from '@/lib/portal-route'

export const POST = portalRoute(async ({ session }) => {
  after(() => notifyNewItems(session.businessId).catch((e) => console.error('Portal notify failed:', e)))
})
