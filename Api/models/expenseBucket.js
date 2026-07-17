const mongoose = require('mongoose');

const { Schema } = mongoose;

const bucketEntrySchema = new Schema(
  {
    type: {
      type: String,
      enum: ['income', 'expense'],
      required: true,
      trim: true
    },
    title: {
      type: String,
      trim: true
    },
    amount: {
      type: Number,
      required: true,
      min: 0
    },
    description: {
      type: String,
      trim: true
    },
    date: {
      type: Date,
      default: Date.now
    }
  },
  { _id: true }
);

const expenseBucketSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    name: {
      type: String,
      required: true,
      trim: true
    },
    entries: {
      type: [bucketEntrySchema],
      default: []
    }
  },
  { timestamps: true }
);

module.exports = mongoose.models.ExpenseBucket || mongoose.model('ExpenseBucket', expenseBucketSchema);
