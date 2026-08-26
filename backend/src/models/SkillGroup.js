const { Schema, model } = require('mongoose');

const BulletSchema = new Schema(
  {
    label: { type: String, default: '' },
    detail: { type: String, default: '' },
  },
  { _id: false }
);

const SkillGroupSchema = new Schema(
  {
    title: { type: String, default: '' },
    bullets: { type: [BulletSchema], default: [] },
    softSkills: { type: [String], default: [] },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = model('SkillGroup', SkillGroupSchema);
