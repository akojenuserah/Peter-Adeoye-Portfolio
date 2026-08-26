const createContentRouter = require('./crudFactory');
const HeroAbout = require('../../models/HeroAbout');

module.exports = createContentRouter(HeroAbout, { singleton: true });
