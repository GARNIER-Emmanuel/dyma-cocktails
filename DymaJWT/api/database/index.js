import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

let mongod;

export async function connectDatabase() {
  mongod = await MongoMemoryServer.create();
  const uri = mongod.getUri();

  await mongoose.connect(uri);
  console.log("CONNEXION DB MEMOIRE OK !");
}

export async function disconnectDatabase() {
  await mongoose.disconnect();
  if (mongod) {
    await mongod.stop();
  }
}
