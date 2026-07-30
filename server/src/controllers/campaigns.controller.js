import { prisma } from '../lib/prisma.js'
import { ApiError } from '../utils/ApiError.js'

// Shared helper: fetch a campaign and 404 if it doesn't exist OR belongs to
// someone else. Returning 404 rather than 403 avoids confirming to a caller
// that a given campaign ID exists at all when it isn't theirs.
async function getOwnedCampaignOr404(campaignId, ownerId) {
  const campaign = await prisma.campaign.findFirst({
    where: { id: campaignId, ownerId },
    include: { assets: true },
  })
  if (!campaign) {
    throw new ApiError(404, 'Campaign not found')
  }
  return campaign
}

export async function listCampaigns(req, res) {
  const campaigns = await prisma.campaign.findMany({
    where: { ownerId: req.dbUser.id },
    orderBy: { createdAt: 'desc' },
    include: { assets: true },
  })
  res.json({ campaigns })
}

export async function getCampaign(req, res) {
  const campaign = await getOwnedCampaignOr404(req.params.id, req.dbUser.id)
  res.json({ campaign })
}

export async function createCampaign(req, res) {
  const campaign = await prisma.campaign.create({
    data: {
      title: req.body.title,
      ownerId: req.dbUser.id,
    },
  })
  res.status(201).json({ campaign })
}

export async function updateCampaign(req, res) {
  // Confirm ownership before writing (findFirst by id+ownerId), rather than
  // trusting the :id param alone — otherwise any authenticated user could
  // update any other user's campaign by guessing/enumerating ids.
  await getOwnedCampaignOr404(req.params.id, req.dbUser.id)

  const campaign = await prisma.campaign.update({
    where: { id: req.params.id },
    data: req.body,
  })
  res.json({ campaign })
}

export async function deleteCampaign(req, res) {
  await getOwnedCampaignOr404(req.params.id, req.dbUser.id)

  // Delete dependent assets first — MongoDB via Prisma has no cascading
  // FK constraints like a relational DB, so this must be explicit.
  await prisma.mediaAsset.deleteMany({ where: { campaignId: req.params.id } })
  await prisma.campaign.delete({ where: { id: req.params.id } })

  res.status(204).send()
}
