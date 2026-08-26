const { Schema, model } = require('mongoose');

const PublicationSchema = new Schema(
  {
    type: { type: String, default: '' },
    date: { type: String, default: '' },
    title: { type: String, default: '' },
    meta: { type: String, default: '' },
    link: { type: String, default: '' },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = model('Publication', PublicationSchema);
