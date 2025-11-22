const mongoose = require('mongoose');

async function connectDb(uri) {
  try {
    await mongoose.connect(uri, { dbName: 'tubejoints' });
    console.log('MongoDB connected');
  } catch (err) {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  }
}

module.exports = connectDb;
