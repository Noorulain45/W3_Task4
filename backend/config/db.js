const mongoose = require("mongoose");

if (!global.mongoose) {
  global.mongoose = { conn: null, promise: null };
}

async function connectDB() {
  if (global.mongoose.conn) return global.mongoose.conn;

  if (!global.mongoose.promise) {
    mongoose.set("strictQuery", false);
    
    global.mongoose.promise = mongoose
      .connect(process.env.MONGO_URI, {
        serverSelectionTimeoutMS: 100000,
        socketTimeoutMS: 100000,
        // bufferCommands: false, // Disable buffering for serverless
        maxPoolSize: 10,
        minPoolSize: 2,
        retryWrites: true,
        retryReads: true,
        ssl: true,
      })
      .then((mongoose) => mongoose)
      .catch((err) => {
        console.error("MongoDB connection error:", err.message);
        throw err;
      });
  }

  console.log("MONGO_URI =>", process.env.MONGO_URI);

  global.mongoose.conn = await global.mongoose.promise;
  return global.mongoose.conn;
}

module.exports = connectDB;
