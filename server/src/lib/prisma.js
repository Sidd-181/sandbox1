import { PrismaClient } from '@prisma/client'

// A single shared PrismaClient instance per process. Without this,
// `node --watch` restarts (and any future hot-reload setup) would each
// create a brand new client and leak MongoDB connections.
const globalForPrisma = globalThis

export const prisma = globalForPrisma.prisma ?? new PrismaClient()

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma
}
