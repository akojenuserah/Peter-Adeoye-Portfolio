const { Schema, model } = require('mongoose');
const ImageSchema = require('./shared/imageSchema');

const CertificationSchema = new Schema(
  {
    title: { type: String, default: '' },
    issuedDate: { type: String, default: '' },
    issuer: { type: String, default: '' },
    image: { type: ImageSchema, default: () => ({}) },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = model('Certification', CertificationSchema);
