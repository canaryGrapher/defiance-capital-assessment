const ExpenseBucket = require('../models/expenseBucket');
const { SendData, ServerError, NotFound } = require('../helpers/response');

const getUserId = user => {
  if (!user) return null;
  return user._id || user.id || null;
};

module.exports.get = async (req, res, next) => {
  try {
    const userId = getUserId(req.user);
    const buckets = await ExpenseBucket.find({ user: userId }).sort({ createdAt: -1 });

    return next(SendData(buckets));
  } catch (err) {
    return next(ServerError(err));
  }
};

module.exports.getById = async (req, res, next) => {
  try {
    const userId = getUserId(req.user);
    const bucket = await ExpenseBucket.findOne({ _id: req.params.id, user: userId });

    if (!bucket) return next(NotFound());

    return next(SendData(bucket));
  } catch (err) {
    return next(ServerError(err));
  }
};

module.exports.create = async (req, res, next) => {
  try {
    const userId = getUserId(req.user);
    const bucket = await new ExpenseBucket({
      ...req.body,
      user: userId
    }).save();

    return next(SendData(bucket));
  } catch (err) {
    return next(ServerError(err));
  }
};

module.exports.update = async (req, res, next) => {
  try {
    const userId = getUserId(req.user);
    const bucket = await ExpenseBucket.findOne({ _id: req.params.id, user: userId });

    if (!bucket) return next(NotFound());

    Object.assign(bucket, req.body);
    await bucket.save();

    return next(SendData(bucket));
  } catch (err) {
    return next(ServerError(err));
  }
};

module.exports.delete = async (req, res, next) => {
  try {
    const userId = getUserId(req.user);
    const bucket = await ExpenseBucket.findOne({ _id: req.params.id, user: userId });

    if (!bucket) return next(NotFound());

    await bucket.deleteOne();

    return next(SendData({ message: 'Bucket deleted successfully' }));
  } catch (err) {
    return next(ServerError(err));
  }
};

module.exports.addEntry = async (req, res, next) => {
  try {
    const userId = getUserId(req.user);
    const bucket = await ExpenseBucket.findOne({ _id: req.params.bucketId, user: userId });

    if (!bucket) return next(NotFound());

    bucket.entries.push(req.body);
    await bucket.save();

    return next(SendData(bucket));
  } catch (err) {
    return next(ServerError(err));
  }
};

module.exports.updateEntry = async (req, res, next) => {
  try {
    const userId = getUserId(req.user);
    const bucket = await ExpenseBucket.findOne({ _id: req.params.bucketId, user: userId });

    if (!bucket) return next(NotFound());

    const entry = bucket.entries.id(req.params.entryId);
    if (!entry) return next(NotFound());

    Object.assign(entry, req.body);
    await bucket.save();

    return next(SendData(bucket));
  } catch (err) {
    return next(ServerError(err));
  }
};

module.exports.removeEntry = async (req, res, next) => {
  try {
    const userId = getUserId(req.user);
    const bucket = await ExpenseBucket.findOne({ _id: req.params.bucketId, user: userId });

    if (!bucket) return next(NotFound());

    bucket.entries.pull(req.params.entryId);
    await bucket.save();

    return next(SendData(bucket));
  } catch (err) {
    return next(ServerError(err));
  }
};
