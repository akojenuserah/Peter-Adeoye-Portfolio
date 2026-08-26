const { Schema, model } = require('mongoose');
const ImageSchema = require('./shared/imageSchema');

const ProjectSchema = new Schema(
  {
    title: { type: String, default: '' },
    company: { type: String, default: '' },
    dateRange: { type: String, default: '' },
    tag: { type: String, default: '' },
    preview: { type: String, default: '' },
    tools: { type: String, default: '' },
    technologies: { type: String, default: '' },
    fullDescription: { type: [String], default: [] },
    images: { type: [ImageSchema], default: [] },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = model('Project', ProjectSchema);
