// lib/google-sa-auth.js
// Google access tokens for the mcp-analytics service account, with no key and
// no human login: Workload Identity Federation trusts this Vercel project's
// OIDC token and lets it impersonate the service account.
//
// GCP side (project analytics-456605): pool `vercel`, provider `vercel`,
// issuer https://oidc.vercel.com/visionary-advance, accepting only the
// visionary-advance project's production and development environments.
// Locally, `vercel env pull` writes a VERCEL_OIDC_TOKEN (development, ~12h).
//
// The service account must be added to each GA4 property (Viewer) and each
// Search Console property (Users and permissions) it should read.

import { getVercelOidcToken } from '@vercel/oidc'
import { ExternalAccountClient } from 'google-auth-library'

export const GOOGLE_SA_SCOPES = [
  'https://www.googleapis.com/auth/analytics.readonly',
  'https://www.googleapis.com/auth/webmasters.readonly',
]

let authClient = null

function getConfig() {
  const projectNumber = process.env.GCP_PROJECT_NUMBER
  const poolId = process.env.GCP_WORKLOAD_IDENTITY_POOL_ID || 'vercel'
  const providerId = process.env.GCP_WORKLOAD_IDENTITY_POOL_PROVIDER_ID || 'vercel'
  const serviceAccount = process.env.GCP_SERVICE_ACCOUNT_EMAIL

  if (!projectNumber || !serviceAccount) {
    return null
  }

  return {
    audience: `//iam.googleapis.com/projects/${projectNumber}/locations/global/workloadIdentityPools/${poolId}/providers/${providerId}`,
    serviceAccount,
  }
}

export function isGoogleServiceAccountConfigured() {
  return getConfig() !== null
}

function getAuthClient() {
  if (authClient) return authClient

  const config = getConfig()
  if (!config) {
    throw new Error('Google service account is not configured (GCP_PROJECT_NUMBER, GCP_SERVICE_ACCOUNT_EMAIL)')
  }

  // The OIDC token's `aud` must be the provider's full resource URL with an
  // https: prefix; STS takes the same name without it.
  const oidcAudience = `https:${config.audience}`

  authClient = ExternalAccountClient.fromJSON({
    type: 'external_account',
    audience: config.audience,
    subject_token_type: 'urn:ietf:params:oauth:token-type:jwt',
    token_url: 'https://sts.googleapis.com/v1/token',
    service_account_impersonation_url: `https://iamcredentials.googleapis.com/v1/projects/-/serviceAccounts/${config.serviceAccount}:generateAccessToken`,
    scopes: GOOGLE_SA_SCOPES,
    subject_token_supplier: {
      getSubjectToken: () => getVercelOidcToken({ audience: oidcAudience }),
    },
  })

  return authClient
}

/**
 * A valid access token for the service account. google-auth-library caches it
 * and fetches a new one shortly before it expires (about an hour).
 */
export async function getServiceAccountToken() {
  const { token } = await getAuthClient().getAccessToken()
  if (!token) {
    throw new Error('Could not get a Google access token for the service account')
  }
  return token
}
