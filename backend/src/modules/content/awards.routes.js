const createContentRouter = require('./crudFactory');
const Award = require('../../models/Award');

module.exports = createContentRouter(Award);
