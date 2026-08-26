const createContentRouter = require('./crudFactory');
const Certification = require('../../models/Certification');

module.exports = createContentRouter(Certification);
