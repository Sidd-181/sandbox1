import { Router } from 'express'
import express from 'express'
import { handleClerkWebhook } from '../controllers/webhooks.controller.js'

const router = Router()

// express.raw() here is deliberate and must not be replaced with express.json():
// svix verifies the signature against the raw request bytes, so the body must
// reach the controller unparsed.
router.post('/clerk', express.raw({ type: 'application/json' }), handleClerkWebhook)

export default router
