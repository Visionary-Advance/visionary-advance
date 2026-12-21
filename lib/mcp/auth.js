// lib/mcp/auth.js
// Bearer token check for /api/mcp. Two kinds of token are accepted:
//  1. MCP_API_TOKEN: a long random secret for Claude Code and other header-based
//     clients. Constant-time compare; never matches when the env var is unset.
//  2. A Supabase access token of a user in ADMIN_EMAILS (same check as the
//     admin API routes). This is what the claude.ai OAuth flow will hand out.

import crypto from 'crypto'
import { requireAdmin } from '../admin-api-auth'

function matchesStaticToken(token) {
  const secret = process.env.MCP_API_TOKEN
  if (!secret || secret.length < 32) return false
  const a = crypto.createHash('sha256').update(token).digest()
  const b = crypto.createHash('sha256').update(secret).digest()
  return crypto.timingSafeEqual(a, b)
}

export async function verifyMcpToken(req, bearerToken) {
  if (!bearerToken) return undefined

  if (matchesStaticToken(bearerToken)) {
    return { token: bearerToken, clientId: 'mcp-api-token', scopes: ['mcp:read'] }
  }

  // Only JWT-shaped tokens are worth a round trip to Supabase.
  if (bearerToken.split('.').length !== 3) return undefined

  const result = await requireAdmin(req)
  if (result.ok) {
    return {
      token: bearerToken,
      clientId: result.user.email,
      scopes: ['mcp:read'],
      extra: { userId: result.user.id, email: result.user.email },
    }
  }
  if (result.status >= 500) {
    // Supabase down or ADMIN_EMAILS unset: an error, not a verdict on the token.
    throw new Error(result.error)
  }
  return undefined
}
