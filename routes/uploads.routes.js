import { Router } from 'express'
import multer from 'multer'
import { requireAuthWithUser } from '../middleware/clerkAuth.js'
import { ApiError } from '../utils/ApiError.js'
import { uploadCampaignAsset } from '../controllers/uploads.controller.js'

const ALLOWED_MIME_TYPES = new Set([
  'image/png',
  'image/jpeg',
  'image/webp',
  'video/mp4',
  'video/quicktime',
])

// Memory storage (not disk): files are small/medium campaign assets and we
// stream the buffer straight to Cloudinary in the controller, so nothing
// needs to touch local disk.
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 50 * 1024 * 1024 }, // 50 MB
  fileFilter: (req, file, cb) => {
    if (!ALLOWED_MIME_TYPES.has(file.mimetype)) {
      return cb(new ApiError(400, `Unsupported file type: ${file.mimetype}`))
    }
    cb(null, true)
  },
})

const router = Router()

router.use(requireAuthWithUser)

router.post('/:campaignId/assets', upload.single('file'), uploadCampaignAsset)

export default router
