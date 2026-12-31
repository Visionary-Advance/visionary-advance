// Every 15 minutes: announce uploads whose tab closed early, clear leftovers.
import { NextResponse } from 'next/server'
import { portalHousekeeping } from '@/lib/portal'
import { verifyCronRequest } from '@/lib/admin-api-auth'
import { respond } from '@/lib/portal-route'

export async function GET(request) {
  const auth = verifyCronRequest(request)
  if (!auth.ok) return NextResponse.json({ error: auth.error }, { status: auth.status })
  return respond(portalHousekeeping)
}
