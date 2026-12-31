'use client'

import { useState } from 'react'
import PortalCard, { primaryButton } from './PortalCard'
import { portalApi } from './portalApi'

const field =
  'mt-1.5 min-h-12 w-full rounded-lg border border-zinc-400 bg-white px-3.5 focus:border-teal-700 focus:outline-2 focus:outline-teal-700'
const textButton = 'min-h-11 font-medium text-teal-800 underline cursor-pointer disabled:opacity-60'

export default function PortalLogin() {
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [step, setStep] = useState('email')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  async function run(fn) {
    setBusy(true)
    setError('')
    setNotice('')
    try {
      await fn()
    } catch (err) {
      setError(err.message)
    }
    setBusy(false)
  }

  const sendCode = (again) =>
    run(async () => {
      await portalApi('/api/portal/login', 'POST', { email })
      setCode('')
      setStep('code')
      if (again) setNotice('If you have access, a new code is on its way. Use the newest email.')
    })

  const signIn = () =>
    run(async () => {
      await portalApi('/api/portal/code', 'POST', { email, code })
      window.location.replace('/portal')
      await new Promise(() => {}) // stay busy until the page changes
    })

  const problem = error && <p id="portal-error" role="alert" className="mt-2 text-sm text-red-700">{error}</p>

  if (step === 'code') {
    return (
      <PortalCard title="Enter your code">
        <p className="text-zinc-700">
          If <strong className="break-all">{email.trim()}</strong> has access, we just emailed it a 6-digit code. It works for 15 minutes.
        </p>
        <form className="mt-6" onSubmit={(e) => { e.preventDefault(); signIn() }}>
          <label htmlFor="portal-code" className="block text-sm font-medium">6-digit code</label>
          <input
            id="portal-code" key="code" type="text" inputMode="numeric" autoComplete="one-time-code" autoFocus required
            pattern="[0-9]{6}" title="The 6 digits from the email" value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
            aria-invalid={!!error} aria-describedby={error ? 'portal-error' : undefined}
            className={`${field} text-center text-2xl font-semibold tracking-[0.4em] tabular-nums`}
          />
          {problem}
          <button type="submit" disabled={busy} className={`${primaryButton} mt-4`}>{busy ? 'One moment…' : 'Sign in'}</button>
        </form>
        <p className="mt-3 text-sm text-zinc-600">You'll stay signed in on this device for 30 days.</p>
        <p role="status" className="mt-3 text-sm text-zinc-700">{notice}</p>
        <p className="mt-3 text-zinc-700">Nothing after a few minutes? Check your spam folder, or ask us which email we invited.</p>
        <div className="mt-2 flex flex-wrap gap-x-6">
          <button type="button" disabled={busy} onClick={() => sendCode(true)} className={textButton}>Send a new code</button>
          <button type="button" disabled={busy} onClick={() => { setStep('email'); setError(''); setNotice('') }} className={textButton}>Use a different email</button>
        </div>
      </PortalCard>
    )
  }

  return (
    <PortalCard title="Send us your files">
      <p className="text-zinc-700">Enter the email we invited. We'll send you a 6-digit code to sign in, so there's no password to remember.</p>
      <form className="mt-6" onSubmit={(e) => { e.preventDefault(); sendCode(false) }}>
        <label htmlFor="portal-email" className="block text-sm font-medium">Email address</label>
        <input
          id="portal-email" key="email" type="email" autoComplete="email" required value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={!!error} aria-describedby={error ? 'portal-error' : undefined}
          className={`${field} text-base`}
        />
        {problem}
        <button type="submit" disabled={busy} className={`${primaryButton} mt-4`}>{busy ? 'Sending code…' : 'Email me a code'}</button>
      </form>
    </PortalCard>
  )
}
