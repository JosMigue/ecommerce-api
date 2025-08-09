const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('✅ MongoDB connected successfully');
  mongoose.connection.on('error', err => {
    console.error('❌', err);
  });
};

module.exports = connectDB;