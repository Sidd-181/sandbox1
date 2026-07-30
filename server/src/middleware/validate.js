import { ApiError } from '../utils/ApiError.js'

/**
 * Validates req.body against a zod schema. On success, replaces req.body
 * with the parsed (and type-coerced/defaulted) value so controllers can
 * trust its shape. On failure, throws a 400 with field-level details.
 *
 * Usage: router.post('/campaigns', validateBody(createCampaignSchema), ...)
 */
export function validateBody(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body)
    if (!result.success) {
      throw new ApiError(400, 'Invalid request body', result.error.flatten())
    }
    req.body = result.data
    next()
  }
}
