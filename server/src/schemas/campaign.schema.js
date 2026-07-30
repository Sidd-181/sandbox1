import { z } from 'zod'

export const createCampaignSchema = z.object({
  title: z.string().trim().min(1, 'Title is required').max(120),
})

export const updateCampaignSchema = z.object({
  title: z.string().trim().min(1).max(120).optional(),
  status: z.enum(['DRAFT', 'PROCESSING', 'READY', 'FAILED']).optional(),
})
