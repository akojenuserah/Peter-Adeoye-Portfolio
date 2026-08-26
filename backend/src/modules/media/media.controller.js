const cloudinary = require('../../config/cloudinary');

function uploadBufferToCloudinary(buffer) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: 'portfolio' },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );
    stream.end(buffer);
  });
}

async function uploadImage(req, res, next) {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No image file provided' });
    }

    const result = await uploadBufferToCloudinary(req.file.buffer);
    res.status(200).json({ url: result.secure_url, publicId: result.public_id });
  } catch (err) {
    next(err);
  }
}

async function deleteImage(req, res, next) {
  try {
    const { publicId } = req.body || {};
    if (!publicId) {
      return res.status(400).json({ message: 'publicId is required' });
    }

    await cloudinary.uploader.destroy(publicId);
    res.status(200).json({ success: true });
  } catch (err) {
    next(err);
  }
}

module.exports = { uploadImage, deleteImage };
