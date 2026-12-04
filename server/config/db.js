const mongoose = require('mongoose');

// Connects to MongoDB Atlas using the MONGO_URI from .env
const connectDB = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log(`MongoDB connected: ${mongoose.connection.host}`);
};

module.exports = connectDB;
