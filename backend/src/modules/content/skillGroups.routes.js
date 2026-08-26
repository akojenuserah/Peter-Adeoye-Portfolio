const createContentRouter = require('./crudFactory');
const SkillGroup = require('../../models/SkillGroup');

module.exports = createContentRouter(SkillGroup);
