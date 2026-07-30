import { Webhook } from 'svix'
import { prisma } from '../lib/prisma.js'
import { ApiError } from '../utils/ApiError.js'

/**
 * Handles Clerk's user.created / user.updated / user.deleted events.
 * This is the ONLY place User rows are created or updated — clients never
 * write their own user record, which avoids a client being able to spoof
 * another user's profile.
 *
 * Requires the raw (unparsed) request body, since svix verifies the
 * signature against the exact bytes Clerk sent. See routes/webhooks.routes.js
 * for the express.raw() wiring this depends on.
 */
export async function handleClerkWebhook(req, res) {
  const signingSecret = process.env.CLERK_WEBHOOK_SIGNING_SECRET

  const svixId = req.headers['svix-id']
  const svixTimestamp = req.headers['svix-timestamp']
  const svixSignature = req.headers['svix-signature']

  if (!svixId || !svixTimestamp || !svixSignature) {
    throw new ApiError(400, 'Missing svix headers')
  }

  const wh = new Webhook(signingSecret)
  let event

  try {
    event = wh.verify(req.body, {
      'svix-id': svixId,
      'svix-timestamp': svixTimestamp,
      'svix-signature': svixSignature,
    })
  } catch {
    throw new ApiError(400, 'Webhook signature verification failed')
  }

  const { type, data } = event

  switch (type) {
    case 'user.created':
    case 'user.updated': {
      const primaryEmail = data.email_addresses?.find(
        (e) => e.id === data.primary_email_address_id
      )?.email_address

      if (!primaryEmail) {
        // Don't 500 on a webhook we can't act on — ack it so Clerk doesn't
        // retry forever, but log loudly since it likely needs investigation.
        console.error('Clerk webhook: user has no primary email', data.id)
        break
      }

      await prisma.user.upsert({
        where: { clerkId: data.id },
        create: {
          clerkId: data.id,
          email: primaryEmail,
          name: [data.first_name, data.last_name].filter(Boolean).join(' ') || null,
          imageUrl: data.image_url || null,
        },
        update: {
          email: primaryEmail,
          name: [data.first_name, data.last_name].filter(Boolean).join(' ') || null,
          imageUrl: data.image_url || null,
        },
      })
      break
    }

    case 'user.deleted': {
      // data.id may be undefined for already-deleted users per Clerk's docs;
      // guard rather than let Prisma throw on a bad where clause.
      if (data.id) {
        await prisma.user.deleteMany({ where: { clerkId: data.id } })
      }
      break
    }

    default:
      // Unhandled event types are fine to ignore — just ack.
      break
  }

  res.status(200).json({ received: true })
}
