const { Schema, model } = require('mongoose');

// Singleton — only one ContactInfo document should ever exist.
const ContactInfoSchema = new Schema(
  {
    email: { type: String, default: '' },
    linkedin: { type: String, default: '' },
    ctaEyebrow: { type: String, default: '' },
    ctaHeading: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = model('ContactInfo', ContactInfoSchema);
