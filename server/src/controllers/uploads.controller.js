import { prisma } from '../lib/prisma.js'
import { uploadBuffer } from '../lib/cloudinary.js'
import { ApiError } from '../utils/ApiError.js'

export async function uploadCampaignAsset(req, res) {
  const { campaignId } = req.params

  if (!req.file) {
    throw new ApiError(400, 'No file provided (expected multipart field "file")')
  }

  // Ownership check BEFORE spending an upload against Cloudinary — no point
  // paying for/storing an upload we're about to reject.
  const campaign = await prisma.campaign.findFirst({
    where: { id: campaignId, ownerId: req.dbUser.id },
  })
  if (!campaign) {
    throw new ApiError(404, 'Campaign not found')
  }

  const isVideo = req.file.mimetype.startsWith('video/')
  const result = await uploadBuffer(req.file.buffer, {
    folder: `sandbox1/${campaignId}`,
    resourceType: isVideo ? 'video' : 'image',
  })

  const asset = await prisma.mediaAsset.create({
    data: {
      campaignId,
      type: isVideo ? 'VIDEO' : 'IMAGE',
      url: result.secure_url,
      publicId: result.public_id,
      width: result.width ?? null,
      height: result.height ?? null,
      durationSec: result.duration ?? null,
    },
  })

  res.status(201).json({ asset })
}
