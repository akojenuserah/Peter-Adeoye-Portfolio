const { Schema, model } = require('mongoose');

const ExperienceEntrySchema = new Schema(
  {
    dateRange: { type: String, default: '' },
    company: { type: String, default: '' },
    role: { type: String, default: '' },
    bullets: { type: [String], default: [] },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = model('ExperienceEntry', ExperienceEntrySchema);
