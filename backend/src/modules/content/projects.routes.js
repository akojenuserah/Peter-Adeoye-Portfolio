const createContentRouter = require('./crudFactory');
const Project = require('../../models/Project');

module.exports = createContentRouter(Project);
