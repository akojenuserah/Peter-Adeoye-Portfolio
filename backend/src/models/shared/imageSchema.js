const { Schema } = require('mongoose');

// Reusable subdocument for any image stored via the media/Cloudinary upload flow.
// `publicId` is required for deletion (`cloudinary.uploader.destroy`), so keep it
// alongside `url` on every document that stores an image.
const ImageSchema = new Schema(
  {
    url: { type: String, default: '' },
    publicId: { type: String, default: '' },
    alt: { type: String, default: '' },
  },
  { _id: false }
);

module.exports = ImageSchema;
