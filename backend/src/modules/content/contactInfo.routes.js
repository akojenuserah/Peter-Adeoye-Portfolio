const createContentRouter = require('./crudFactory');
const ContactInfo = require('../../models/ContactInfo');

module.exports = createContentRouter(ContactInfo, { singleton: true });
