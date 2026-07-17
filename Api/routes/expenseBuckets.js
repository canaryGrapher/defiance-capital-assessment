const express = require('express');
const controller = require('../controllers/expenseBuckets');
const { isAuth } = require('../middlewares/isAuth');
const { validator } = require('../middlewares/validator');

const router = express.Router();

router
  .route('/')
  .get(isAuth, controller.get)
  .post(validator('createExpenseBucket'), isAuth, controller.create);

router
  .route('/:id')
  .get(validator({ params: 'id' }), isAuth, controller.getById)
  .patch(validator({ params: 'id', body: 'updateExpenseBucket' }), isAuth, controller.update)
  .delete(validator({ params: 'id' }), isAuth, controller.delete);

router
  .route('/:bucketId/entries')
  .post(validator({ body: 'createExpenseBucketEntry' }), isAuth, controller.addEntry);

router
  .route('/:bucketId/entries/:entryId')
  .patch(validator({ body: 'updateExpenseBucketEntry' }), isAuth, controller.updateEntry)
  .delete(isAuth, controller.removeEntry);

module.exports = router;
