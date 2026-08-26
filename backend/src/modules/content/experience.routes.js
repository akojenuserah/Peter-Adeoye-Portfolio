const createContentRouter = require('./crudFactory');
const ExperienceEntry = require('../../models/ExperienceEntry');

module.exports = createContentRouter(ExperienceEntry);
