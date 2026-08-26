const mongoose = require('mongoose');
const env = require('../config/env');

const Project = require('../models/Project');
const SkillGroup = require('../models/SkillGroup');
const ExperienceEntry = require('../models/ExperienceEntry');
const Award = require('../models/Award');
const Certification = require('../models/Certification');
const Publication = require('../models/Publication');
const HeroAbout = require('../models/HeroAbout');
const ContactInfo = require('../models/ContactInfo');

const data = require('./data');

async function seed() {
  console.log('[seed] Connecting to MongoDB...');
  await mongoose.connect(env.mongodbUri);
  console.log('[seed] Connected. Clearing existing collections...');

  await Promise.all([
    Project.deleteMany({}),
    SkillGroup.deleteMany({}),
    ExperienceEntry.deleteMany({}),
    Award.deleteMany({}),
    Certification.deleteMany({}),
    Publication.deleteMany({}),
    HeroAbout.deleteMany({}),
    ContactInfo.deleteMany({}),
  ]);

  console.log('[seed] Inserting content extracted from public/index.html...');

  await Project.insertMany(data.projects);
  await SkillGroup.insertMany(data.skillGroups);
  await ExperienceEntry.insertMany(data.experienceEntries);
  await Award.insertMany(data.awards);
  await Certification.insertMany(data.certifications);
  await Publication.insertMany(data.publications);
  await HeroAbout.create(data.heroAbout);
  await ContactInfo.create(data.contactInfo);

  console.log('[seed] Done:');
  console.log(`  - ${data.projects.length} projects`);
  console.log(`  - ${data.skillGroups.length} skill groups`);
  console.log(`  - ${data.experienceEntries.length} experience entries`);
  console.log(`  - ${data.awards.length} awards`);
  console.log(`  - ${data.certifications.length} certifications`);
  console.log(`  - ${data.publications.length} publications`);
  console.log('  - 1 hero/about document');
  console.log('  - 1 contact info document');

  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((err) => {
  console.error('[seed] Failed:', err.message);
  process.exit(1);
});
