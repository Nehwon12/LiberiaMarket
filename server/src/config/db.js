import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

let memoryServer;

export const connectDB = async () => {
  const targetUri = process.env.MONGO_URI;

  try {
    await mongoose.connect(targetUri);
    console.log(`MongoDB connected (${targetUri})`);
  } catch (_error) {
    memoryServer = await MongoMemoryServer.create();
    const memoryUri = memoryServer.getUri();
    await mongoose.connect(memoryUri);
    console.log('MongoDB not available locally. Using in-memory MongoDB for development.');
  }
};
