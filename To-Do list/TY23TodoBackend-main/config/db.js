const mongoose = require('mongoose')

// Connect to MongoDB using MONGO_URI from environment.
// If connection fails in development, fall back to an in-memory MongoDB server
// (mongodb-memory-server) so the backend can run without a local Mongo install.
const connectDB = async () => {
  const uri = process.env.MONGO_URI
  try {
    if (uri) {
      await mongoose.connect(uri)
      console.log('MongoDB Connected to', uri)
      return
    }

    // No MONGO_URI provided — in development, start an in-memory server
    if (process.env.NODE_ENV === 'production') {
      throw new Error('MONGO_URI must be provided in production')
    }

    // Lazy require to avoid adding this in production dependencies
    const { MongoMemoryServer } = require('mongodb-memory-server')
    const mongod = await MongoMemoryServer.create()
    const memUri = mongod.getUri()
    await mongoose.connect(memUri)
    console.log('MongoDB Connected (in-memory)')
    // Keep mongod reference to prevent GC if needed
    connectDB._mongod = mongod
  } catch (err) {
    console.error('MongoDB connection error:', err.message)
    // In dev, do not exit — throw to allow caller to decide. Caller may exit.
    throw err
  }
}

module.exports = connectDB
