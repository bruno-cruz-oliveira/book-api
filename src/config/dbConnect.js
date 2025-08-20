require('dotenv').config();
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    mongoose.connect(process.env.MONGO_URI);
    console.log('[DB] MongoDB Connected');
  } catch (error) {
    console.log(`[DB] ${error.message}`);
  }
};

module.exports = connectDB;
