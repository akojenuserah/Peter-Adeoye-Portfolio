const { Schema, model } = require('mongoose');
const ImageSchema = require('./shared/imageSchema');

const StatSchema = new Schema(
  {
    value: { type: String, default: '' },
    label: { type: String, default: '' },
  },
  { _id: false }
);

// Singleton — only one HeroAbout document should ever exist.
// Enforced at the route layer (crudFactory singleton mode uses findOne / upsert),
// not via a unique index, since Mongoose has no first-class "singleton" concept.
const HeroAboutSchema = new Schema(
  {
    eyebrow: { type: String, default: '' },
    heroTitle: { type: String, default: '' },
    heroLede: { type: String, default: '' },
    heroImages: { type: [ImageSchema], default: [] },
    aboutHeading: { type: String, default: '' },
    aboutParagraphs: { type: [String], default: [] },
    stats: { type: [StatSchema], default: [] },
  },
  { timestamps: true }
);

module.exports = model('HeroAbout', HeroAboutSchema);
