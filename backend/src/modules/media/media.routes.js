const express = require('express');
const multer = require('multer');
const auth = require('../../middleware/auth');
const requireFreshPassword = require('../../middleware/requireFreshPassword');
const { uploadImage, deleteImage } = require('./media.controller');

const upload = multer({ storage: multer.memoryStorage() });
const protect = [auth, requireFreshPassword];

const router = express.Router();

router.post('/upload', ...protect, upload.single('image'), uploadImage);
// publicId is passed in the body (not a URL param) because Cloudinary
// public ids commonly contain slashes (e.g. "portfolio/abc123").
router.delete('/', ...protect, deleteImage);

module.exports = router;
