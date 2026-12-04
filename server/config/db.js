const mongoose = require("mongoose");

async function connectDB() {
  try {
    const mongoURI = process.env.MONGO_URI;
    if (!mongoURI) {
      throw new Error("MONGO_URI is not defined in the .env file");
    }
    const connection = await mongoose.connect(
      mongoURI,
      {
        serverSelectionTimeoutMS: 5000,
      }
    );
    console.log(`MongoDB connected: ${connection.connection.host}`);

  } catch (error) {
    console.error("MongoDB connection failed:",error.message);
    process.exit(1);
  }
}
module.exports = connectDB;