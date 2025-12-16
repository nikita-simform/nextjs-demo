import { MongoClient } from "mongodb";

export async function connectToDatabase() {
  const connectionString = process.env.MONGO_CLIENT;
  const client = await MongoClient.connect(connectionString);

  return client;
}
