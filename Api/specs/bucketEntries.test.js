const supertest = require('supertest');

const app = require('../app');
const db = require('../db/connect-test');
const { generateToken } = require('../helpers/auth');
const User = require('../models/user');

const agent = supertest.agent(app);

jest.mock('../helpers/secrets.js');

describe('Bucket entries API', () => {
  let user;
  let token;

  beforeAll(async () => await db.connect());
  beforeEach(async () => {
    await db.clear();

    user = await new User({
      email: 'user@example.com',
      password: 'testtest',
      name: 'Test',
      lastname: 'User',
      active: true
    }).save();

    token = (await generateToken({ cookie: () => {} }, user)).accessToken;
  });
  afterEach(() => jest.clearAllMocks());
  afterAll(async () => await db.close());

  test('create bucket, add three entries, delete one entry, and delete the bucket', async () => {
    const bucketRes = await agent.post('/expenseBuckets').set('Cookie', `accessToken=${token}`).send({ name: 'Monthly' }).expect(200);
    const bucketId = bucketRes.body._id;

    const firstEntry = await agent
      .post(`/expenseBuckets/${bucketId}/entries`)
      .set('Cookie', `accessToken=${token}`)
      .send({ type: 'expense', title: 'Groceries', amount: 45, description: 'Weekly groceries' })
      .expect(200);

    const secondEntry = await agent
      .post(`/expenseBuckets/${bucketId}/entries`)
      .set('Cookie', `accessToken=${token}`)
      .send({ type: 'income', title: 'Salary', amount: 2000, description: 'Monthly salary' })
      .expect(200);

    const thirdEntry = await agent
      .post(`/expenseBuckets/${bucketId}/entries`)
      .set('Cookie', `accessToken=${token}`)
      .send({ type: 'expense', title: 'Transport', amount: 18, description: 'Bus pass' })
      .expect(200);

    expect(firstEntry.body.entries).toHaveLength(1);
    expect(secondEntry.body.entries).toHaveLength(2);
    expect(thirdEntry.body.entries).toHaveLength(3);

    const entryIdToRemove = firstEntry.body.entries[0]._id;

    const afterDeleteOne = await agent
      .delete(`/expenseBuckets/${bucketId}/entries/${entryIdToRemove}`)
      .set('Cookie', `accessToken=${token}`)
      .expect(200);

    expect(afterDeleteOne.body.entries).toHaveLength(2);

    const bucketAfterDelete = await agent.delete(`/expenseBuckets/${bucketId}`).set('Cookie', `accessToken=${token}`).expect(200);
    expect(bucketAfterDelete.body.message).toBe('Bucket deleted successfully');

    const listedBuckets = await agent.get('/expenseBuckets').set('Cookie', `accessToken=${token}`).expect(200);
    expect(listedBuckets.body).toHaveLength(0);
  });
});
