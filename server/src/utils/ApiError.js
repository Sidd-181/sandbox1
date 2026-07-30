/**
 * Error subclass carrying an HTTP status code, so the centralized error
 * handler can respond with the right status instead of always 500.
 *
 * Usage: throw new ApiError(404, 'Campaign not found')
 */
export class ApiError extends Error {
  constructor(statusCode, message, details) {
    super(message)
    this.name = 'ApiError'
    this.statusCode = statusCode
    this.details = details
  }
}
