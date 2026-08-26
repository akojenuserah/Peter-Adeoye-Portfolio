// Aggregates the per-entity seed data files (split out to keep each file
// under the project's ~350-line soft cap) into a single import for seed.js.
module.exports = {
  projects: require('./projects'),
  skillGroups: require('./skillGroups'),
  experienceEntries: require('./experienceEntries'),
  awards: require('./awards'),
  certifications: require('./certifications'),
  publications: require('./publications'),
  heroAbout: require('./heroAbout'),
  contactInfo: require('./contactInfo'),
};
