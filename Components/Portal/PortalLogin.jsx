'use client'

import { useState } from 'react'
import PortalCard, { primaryButton } from './PortalCard'
import { portalApi } from './portalApi'

export default function PortalLogin() {
  const [email, setEmail] = useState('')
  const [state, setState] = useState('idle')
  const [error, setError] = useState('')

  async function submit(e) {
    e.preventDefault()
    setState('sending')
    setError('')
    try {
      await portalApi('/api/portal/login', 'POST', { email })
      setState('sent')
    } catch (err) {
      setError(err.message)
      setState('idle')
    }
  }

  if (state === 'sent') {
    return (
      <PortalCard title="Check your email">
        <p role="status" className="text-zinc-700">
          If <strong className="break-all">{email.trim()}</strong> has access, a sign-in link is on its way. It works for 30 minutes.
        </p>
        <p className="mt-3 text-zinc-700">Nothing after a few minutes? Check your spam folder, or ask us which email we invited.</p>
        <button type="button" onClick={() => setState('idle')} className="mt-6 min-h-11 font-medium text-teal-800 underline cursor-pointer">
          Use a different email
        </button>
      </PortalCard>
    )
  }

  return (
    <PortalCard title="Send us your files">
      <p className="text-zinc-700">Enter the email we invited. We'll send you a link to sign in, so there's no password to remember.</p>
      <form onSubmit={submit} className="mt-6">
        <label htmlFor="portal-email" className="block text-sm font-medium">Email address</label>
        <input
          id="portal-email" type="email" autoComplete="email" required value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={!!error} aria-describedby={error ? 'portal-email-error' : undefined}
          className="mt-1.5 min-h-12 w-full rounded-lg border border-zinc-400 bg-white px-3.5 text-base focus:border-teal-700 focus:outline-2 focus:outline-teal-700"
        />
        {error && <p id="portal-email-error" role="alert" className="mt-2 text-sm text-red-700">{error}</p>}
        <button type="submit" disabled={state === 'sending'} className={`${primaryButton} mt-4`}>
          {state === 'sending' ? 'Sending link…' : 'Email me a link'}
        </button>
      </form>
    </PortalCard>
  )
}
