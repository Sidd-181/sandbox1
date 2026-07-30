import { Router } from 'express'
import { requireAuthWithUser } from '../middleware/clerkAuth.js'
import { validateBody } from '../middleware/validate.js'
import { createCampaignSchema, updateCampaignSchema } from '../schemas/campaign.schema.js'
import {
  listCampaigns,
  getCampaign,
  createCampaign,
  updateCampaign,
  deleteCampaign,
} from '../controllers/campaigns.controller.js'

const router = Router()

// Every route here requires a signed-in, DB-synced user.
router.use(requireAuthWithUser)

router.get('/', listCampaigns)
router.get('/:id', getCampaign)
router.post('/', validateBody(createCampaignSchema), createCampaign)
router.patch('/:id', validateBody(updateCampaignSchema), updateCampaign)
router.delete('/:id', deleteCampaign)

export default router
