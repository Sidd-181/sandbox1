import { Router } from 'express'
import { requireAuthWithUser } from '../middleware/clerkAuth.js'
import { getCurrentUser } from '../controllers/users.controller.js'

const router = Router()

router.get('/me', requireAuthWithUser, getCurrentUser)

export default router
