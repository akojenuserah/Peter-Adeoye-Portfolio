const { Schema, model } = require('mongoose');
const ImageSchema = require('./shared/imageSchema');

const AwardSchema = new Schema(
  {
    date: { type: String, default: '' },
    title: { type: String, default: '' },
    description: { type: String, default: '' },
    image: { type: ImageSchema, default: () => ({}) },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = model('Award', AwardSchema);
