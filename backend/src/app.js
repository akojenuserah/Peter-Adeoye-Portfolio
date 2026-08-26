const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const env = require('./config/env');
const errorHandler = require('./middleware/errorHandler');

const authRoutes = require('./modules/auth/auth.routes');
const mediaRoutes = require('./modules/media/media.routes');

const projectsRoutes = require('./modules/content/projects.routes');
const skillGroupsRoutes = require('./modules/content/skillGroups.routes');
const experienceRoutes = require('./modules/content/experience.routes');
const awardsRoutes = require('./modules/content/awards.routes');
const certificationsRoutes = require('./modules/content/certifications.routes');
const publicationsRoutes = require('./modules/content/publications.routes');
const heroAboutRoutes = require('./modules/content/heroAbout.routes');
const contactInfoRoutes = require('./modules/content/contactInfo.routes');

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: env.clientUrl, credentials: true }));

app.get('/api/health', (req, res) => res.status(200).json({ status: 'ok' }));

app.use('/api/auth', authRoutes);
app.use('/api/media', mediaRoutes);

app.use('/api/content/projects', projectsRoutes);
app.use('/api/content/skill-groups', skillGroupsRoutes);
app.use('/api/content/experience', experienceRoutes);
app.use('/api/content/awards', awardsRoutes);
app.use('/api/content/certifications', certificationsRoutes);
app.use('/api/content/publications', publicationsRoutes);
app.use('/api/content/hero-about', heroAboutRoutes);
app.use('/api/content/contact-info', contactInfoRoutes);

// Error handler must be mounted last.
app.use(errorHandler);

module.exports = app;
