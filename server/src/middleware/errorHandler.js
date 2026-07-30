import { ApiError } from '../utils/ApiError.js'

export function notFoundHandler(req, res, next) {
  next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`))
}

export function errorHandler(err, req, res, next) {
  const isApiError = err instanceof ApiError
  const statusCode = isApiError ? err.statusCode : err.statusCode || 500

  // Known Prisma "record not found" style errors -> 404 instead of a raw 500.
  const isPrismaNotFound = err.code === 'P2025'

  const status = isPrismaNotFound ? 404 : statusCode

  if (status >= 500) {
    // Log full detail server-side; never leak stack traces to clients.
    console.error(`[error] ${req.method} ${req.originalUrl}`, err)
  }

  res.status(status).json({
    error: {
      message: isPrismaNotFound
        ? 'Resource not found'
        : status >= 500
          ? 'Internal server error'
          : err.message,
      ...(isApiError && err.details ? { details: err.details } : {}),
    },
  })
}
