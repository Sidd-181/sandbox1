import express from 'express'
import 'express-async-errors' // patches Express so thrown/rejected errors in async handlers reach errorHandler
import helmet from 'helmet'
import cors from 'cors'
import morgan from 'morgan'
import rateLimit from 'express-rate-limit'
import { clerkMiddleware } from '@clerk/express'

import healthRoutes from './routes/health.routes.js'
import webhookRoutes from './routes/webhooks.routes.js'
import userRoutes from './routes/users.routes.js'
import campaignRoutes from './routes/campaigns.routes.js'
import uploadRoutes from './routes/uploads.routes.js'
import { notFoundHandler, errorHandler } from './middleware/errorHandler.js'

export function createApp(env) {
  const app = express()

  app.set('trust proxy', 1) // needed for correct req.ip behind a reverse proxy (rate limiting, logging)

  app.use(helmet())
  app.use(
    cors({
      origin: env.CLIENT_ORIGIN,
      credentials: true,
    })
  )
  app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'))

  // Applies to all routes below. Tune per-route if some endpoints need
  // stricter (e.g. uploads) or looser limits later.
  app.use(
    rateLimit({
      windowMs: 60 * 1000,
      limit: 100,
      standardHeaders: true,
      legacyHeaders: false,
    })
  )

  // Attaches Clerk auth state to req for getAuth(req) to read later;
  // does NOT itself require a session (that's requireAuthWithUser's job).
  app.use(clerkMiddleware())

  app.use('/api/health', healthRoutes)

  // Mounted BEFORE the global JSON body parser: this route needs the raw,
  // unparsed body to verify Clerk's webhook signature (see routes/webhooks.routes.js).
  app.use('/api/webhooks', webhookRoutes)

  // Every route registered after this point gets JSON body parsing.
  app.use(express.json())

  app.use('/api/users', userRoutes)
  app.use('/api/campaigns', campaignRoutes)
  app.use('/api/campaigns', uploadRoutes)

  app.use(notFoundHandler)
  app.use(errorHandler)

  return app
}
