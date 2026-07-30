import { z } from 'zod'

const envSchema = z.object({
  PORT: z.string().default('5000'),
  CLIENT_ORIGIN: z.string().url().default('http://localhost:5175'),
  DATABASE_URL: z.string().min(1, 'DATABASE_URL is required (MongoDB connection string)'),
  CLERK_SECRET_KEY: z.string().min(1, 'CLERK_SECRET_KEY is required'),
  CLERK_PUBLISHABLE_KEY: z.string().min(1, 'CLERK_PUBLISHABLE_KEY is required'),
  CLERK_WEBHOOK_SIGNING_SECRET: z.string().min(1, 'CLERK_WEBHOOK_SIGNING_SECRET is required'),
  CLOUDINARY_CLOUD_NAME: z.string().min(1, 'CLOUDINARY_CLOUD_NAME is required'),
  CLOUDINARY_API_KEY: z.string().min(1, 'CLOUDINARY_API_KEY is required'),
  CLOUDINARY_API_SECRET: z.string().min(1, 'CLOUDINARY_API_SECRET is required'),
})

/**
 * Parses and validates process.env once at startup. Throwing here (instead of
 * hitting a confusing "undefined is not a function" deep in some SDK later)
 * makes misconfiguration obvious immediately when the server boots.
 */
export function loadEnv() {
  const parsed = envSchema.safeParse(process.env)
  if (!parsed.success) {
    console.error('❌ Invalid environment configuration:')
    for (const issue of parsed.error.issues) {
      console.error(`  - ${issue.path.join('.')}: ${issue.message}`)
    }
    throw new Error('Environment validation failed. See server/.env.example.')
  }
  return parsed.data
}
