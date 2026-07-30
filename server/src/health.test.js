import { test } from 'node:test'
import assert from 'node:assert/strict'

// Dummy values so env validation and Clerk/Cloudinary SDK init don't throw —
// this test only exercises the unauthenticated /api/health route.
process.env.DATABASE_URL ??= 'mongodb://localhost:27017/test'
process.env.CLERK_SECRET_KEY ??= 'sk_test_dummy'
process.env.CLERK_PUBLISHABLE_KEY ??= 'pk_test_dummy'
process.env.CLERK_WEBHOOK_SIGNING_SECRET ??= 'whsec_dummy'
process.env.CLOUDINARY_CLOUD_NAME ??= 'dummy'
process.env.CLOUDINARY_API_KEY ??= 'dummy'
process.env.CLOUDINARY_API_SECRET ??= 'dummy'

const { loadEnv } = await import('./utils/env.js')
const { createApp } = await import('./app.js')

test('GET /api/health returns 200 and status ok', async () => {
  const env = loadEnv()
  const app = createApp(env)
  const server = app.listen(0)
  const { port } = server.address()

  try {
    const res = await fetch(`http://localhost:${port}/api/health`)
    const body = await res.json()
    assert.equal(res.status, 200)
    assert.equal(body.status, 'ok')
  } finally {
    server.close()
  }
})

test('GET /api/unknown-route returns 404 with a clean error shape', async () => {
  const env = loadEnv()
  const app = createApp(env)
  const server = app.listen(0)
  const { port } = server.address()

  try {
    const res = await fetch(`http://localhost:${port}/api/unknown-route`)
    const body = await res.json()
    assert.equal(res.status, 404)
    assert.ok(body.error.message.includes('Route not found'))
  } finally {
    server.close()
  }
})
