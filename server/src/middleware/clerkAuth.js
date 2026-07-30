import { getAuth } from '@clerk/express'
import { prisma } from '../lib/prisma.js'
import { ApiError } from '../utils/ApiError.js'

/**
 * Requires a valid Clerk session (Authorization: Bearer <token> or the
 * __session cookie, both handled by @clerk/express's clerkMiddleware()
 * which must run before this on the app). Loads the matching DB user
 * (created by the /api/webhooks/clerk sync) onto req.dbUser.
 *
 * If a Clerk session exists but no DB user row yet (webhook hasn't landed,
 * or fired out of order), we fail with 409 rather than silently treating
 * the request as unauthenticated — that mismatch is worth surfacing.
 */
export async function requireAuthWithUser(req, res, next) {
  const { userId } = getAuth(req)

  if (!userId) {
    throw new ApiError(401, 'Authentication required')
  }

  const dbUser = await prisma.user.findUnique({ where: { clerkId: userId } })

  if (!dbUser) {
    throw new ApiError(
      409,
      'Account not fully provisioned yet — please retry in a few seconds'
    )
  }

  req.dbUser = dbUser
  next()
}
