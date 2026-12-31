'use client'

// Landing page for emailed links. The person presses a button to sign in, so
// email scanners that preload links can't use up the one-time token.

import { useState } from 'react'
import PortalCard, { primaryButton } from './PortalCard'
import { portalApi } from './portalApi'

export default function PortalEnter() {
  const [state, setState] = useState('idle')
  const [error, setError] = useState(null)

  async function enter() {
    setState('busy')
    setError(null)
    try {
      await portalApi('/api/portal/enter', 'POST', { token: window.location.hash.slice(1) })
      window.location.replace('/portal')
    } catch (err) {
      setError(err)
      setState('idle')
    }
  }

  if (error?.status === 410) {
    return (
      <PortalCard title="This link no longer works">
        <p role="alert" className="text-zinc-700">It has expired or was already used. You can still sign in with the email address we invited.</p>
        <a href="/portal" className={`${primaryButton} mt-6`}>Sign in with a code</a>
      </PortalCard>
    )
  }

  return (
    <PortalCard title="Open your portal">
      <p className="text-zinc-700">You'll stay signed in on this device for 30 days.</p>
      <button type="button" onClick={enter} disabled={state === 'busy'} className={`${primaryButton} mt-6`}>
        {state === 'busy' ? 'Opening…' : 'Open my portal'}
      </button>
      {error && <p role="alert" className="mt-3 text-sm text-red-700">{error.message}</p>}
    </PortalCard>
  )
}
