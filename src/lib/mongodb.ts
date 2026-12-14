import mongoose from "mongoose";

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  var __mongooseCache: MongooseCache | undefined;
}

const cached: MongooseCache = global.__mongooseCache ?? {
  conn: null,
  promise: null,
};

if (!global.__mongooseCache) {
  global.__mongooseCache = cached;
}

/**
 * Returns true when MONGODB_URI is populated with a real MongoDB connection string
 * (ignoring empty values or untouched template placeholders).
 */
export function isMongoConfigured(): boolean {
  const uri = process.env.MONGODB_URI?.trim() || "";
  if (!uri) return false;
  if (
    uri.includes("<db_username>") ||
    uri.includes("<db_password>") ||
    uri.includes("<cluster-url>")
  ) {
    return false;
  }
  return uri.startsWith("mongodb://") || uri.startsWith("mongodb+srv://");
}

/**
 * Connects to MongoDB using a global cached promise so Next.js dev HMR
 * and serverless functions reuse the same connection pool.
 */
export async function connectToDatabase(): Promise<typeof mongoose> {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri || !isMongoConfigured()) {
    throw new Error("MONGODB_URI is not configured in environment variables.");
  }

  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(uri, {
        bufferCommands: false,
      })
      .then((m) => m);
  }

  try {
    cached.conn = await cached.promise;
  } catch (err) {
    cached.promise = null;
    throw err;
  }

  return cached.conn;
}
