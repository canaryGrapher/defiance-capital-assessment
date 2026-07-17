module.exports = {
  createExpenseBucket: {
    $id: 'createExpenseBucket',
    type: 'object',
    properties: {
      name: { type: 'string' },
      entries: {
        type: 'array',
        items: { $ref: 'createExpenseBucketEntry' }
      }
    },
    additionalProperties: false,
    required: ['name']
  },
  updateExpenseBucket: {
    $id: 'updateExpenseBucket',
    type: 'object',
    properties: {
      name: { type: 'string' }
    },
    additionalProperties: false
  },
  createExpenseBucketEntry: {
    $id: 'createExpenseBucketEntry',
    type: 'object',
    properties: {
      type: { type: 'string', enum: ['income', 'expense'] },
      title: { type: 'string' },
      amount: { type: 'number' },
      description: { type: 'string' },
      date: { type: 'string', format: 'date-time' }
    },
    additionalProperties: false,
    required: ['type', 'amount']
  },
  updateExpenseBucketEntry: {
    $id: 'updateExpenseBucketEntry',
    type: 'object',
    properties: {
      type: { type: 'string', enum: ['income', 'expense'] },
      title: { type: 'string' },
      amount: { type: 'number' },
      description: { type: 'string' },
      date: { type: 'string', format: 'date-time' }
    },
    additionalProperties: false
  }
};
