const express = require('express');
const auth = require('../../middleware/auth');
const requireFreshPassword = require('../../middleware/requireFreshPassword');

const protect = [auth, requireFreshPassword];

// Generic CRUD router factory shared by every content entity, so each
// entity's routes file stays a thin ~5-10 line wrapper instead of
// duplicating the same handlers 8 times.
//
// List entities (singleton: false):
//   GET    /            public   -> Model.find().sort('order')
//   POST   /            admin    -> create (auto order = current count if omitted)
//   PUT    /:id         admin    -> update by id
//   DELETE /:id         admin    -> delete by id
//   PATCH  /reorder     admin    -> body { orderedIds: [id, ...] } -> order = index
//
// Singleton entities (singleton: true):
//   GET    /            public   -> findOne(), creating an empty default doc if none exists
//   PUT    /            admin    -> upsert the single document
function createContentRouter(Model, { singleton = false } = {}) {
  const router = express.Router();

  if (singleton) {
    router.get('/', async (req, res, next) => {
      try {
        let doc = await Model.findOne();
        if (!doc) {
          doc = await Model.create({});
        }
        res.status(200).json(doc);
      } catch (err) {
        next(err);
      }
    });

    router.put('/', ...protect, async (req, res, next) => {
      try {
        const doc = await Model.findOneAndUpdate({}, req.body, {
          upsert: true,
          new: true,
          setDefaultsOnInsert: true,
        });
        res.status(200).json(doc);
      } catch (err) {
        next(err);
      }
    });

    return router;
  }

  router.get('/', async (req, res, next) => {
    try {
      const docs = await Model.find().sort('order');
      res.status(200).json(docs);
    } catch (err) {
      next(err);
    }
  });

  router.post('/', ...protect, async (req, res, next) => {
    try {
      const body = { ...req.body };
      if (body.order === undefined || body.order === null) {
        body.order = await Model.countDocuments();
      }
      const doc = await Model.create(body);
      res.status(201).json(doc);
    } catch (err) {
      next(err);
    }
  });

  // Reorder must be declared before /:id so it isn't swallowed by the param route.
  router.patch('/reorder', ...protect, async (req, res, next) => {
    try {
      const { orderedIds } = req.body || {};
      if (!Array.isArray(orderedIds)) {
        return res.status(400).json({ message: 'orderedIds must be an array' });
      }

      await Promise.all(
        orderedIds.map((id, index) => Model.findByIdAndUpdate(id, { order: index }))
      );

      const docs = await Model.find().sort('order');
      res.status(200).json(docs);
    } catch (err) {
      next(err);
    }
  });

  router.put('/:id', ...protect, async (req, res, next) => {
    try {
      const doc = await Model.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      });
      if (!doc) return res.status(404).json({ message: 'Not found' });
      res.status(200).json(doc);
    } catch (err) {
      next(err);
    }
  });

  router.delete('/:id', ...protect, async (req, res, next) => {
    try {
      const doc = await Model.findByIdAndDelete(req.params.id);
      if (!doc) return res.status(404).json({ message: 'Not found' });
      res.status(200).json({ success: true });
    } catch (err) {
      next(err);
    }
  });

  return router;
}

module.exports = createContentRouter;
