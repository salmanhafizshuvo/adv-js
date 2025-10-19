const mongoose = require('mongoose');

async function connectToDatabase(uri) {
  if (!uri) {
    throw new Error('MONGO_URI is not defined');
  }
  mongoose.set('strictQuery', true);
  await mongoose.connect(uri, {
    dbName: 'bubt',
  });
  return mongoose.connection;
}

module.exports = { connectToDatabase };
