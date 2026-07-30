import 'dotenv/config'
import { loadEnv } from './utils/env.js'
import { createApp } from './app.js'
import { prisma } from './lib/prisma.js'

const env = loadEnv()
const app = createApp(env)

const server = app.listen(env.PORT, () => {
  console.log(`✅ Server listening on http://localhost:${env.PORT}`)
})

// Ensure the process exits cleanly on deploy/restart instead of dropping
// in-flight requests or leaving the MongoDB connection pool open.
async function shutdown(signal) {
  console.log(`\n${signal} received, shutting down gracefully...`)
  server.close(async () => {
    await prisma.$disconnect()
    process.exit(0)
  })
  // Force-exit if graceful shutdown hangs (e.g. a stuck connection).
  setTimeout(() => process.exit(1), 10_000).unref()
}

process.on('SIGTERM', () => shutdown('SIGTERM'))
process.on('SIGINT', () => shutdown('SIGINT'))

process.on('unhandledRejection', (reason) => {
  console.error('Unhandled promise rejection:', reason)
})
