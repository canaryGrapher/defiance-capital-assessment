/* eslint-disable max-len */
/* eslint-disable no-console */
const mongoose = require('mongoose');
const config = require('./config');

const { MONGO_DATABASE_USERNAME, MONGO_DATABASE_PASSWORD, MONGO_DATABASE_HOST, MONGO_DATABASE_NAME } = process.env;

const remoteDb = `${MONGO_DATABASE_HOST}/${MONGO_DATABASE_NAME}?authSource=%24external&authMechanism=MONGODB-AWS&retryWrites=true&w=majority`;
const localUrl = host => `mongodb://${MONGO_DATABASE_USERNAME}:${MONGO_DATABASE_PASSWORD}@${host}:27017/${MONGO_DATABASE_NAME}`;

// Inside docker-compose the mongo service is reachable at "mongo", locally at "localhost"
const localHosts = [...new Set([MONGO_DATABASE_HOST, 'mongo', 'localhost'])].filter(Boolean);

const connect = async () => {
  mongoose.set('strictQuery', false);

  if (process.env.ENV !== 'dev') {
    return mongoose
      .connect(remoteDb, config)
      .then(() => console.log('[MongoDB] CONNECTED!'))
      .catch(err => {
        console.error(err);
        console.error(`[MongoDB] ERROR: NOT CONNECTED! -> ${remoteDb}`);
      });
  }

  for (const host of localHosts) {
    try {
      await mongoose.connect(localUrl(host), { ...config, serverSelectionTimeoutMS: 3000 });
      console.log(`[MongoDB] CONNECTED! (${host})`);
      return mongoose.connection;
    } catch (err) {
      console.error(`[MongoDB] Failed to connect to ${host}: ${err.message}`);
    }
  }

  console.error('[MongoDB] ERROR: NOT CONNECTED to any host!');
  return null;
};

connect();

module.exports = mongoose.connection;
