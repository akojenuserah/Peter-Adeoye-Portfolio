const createContentRouter = require('./crudFactory');
const Publication = require('../../models/Publication');

module.exports = createContentRouter(Publication);
