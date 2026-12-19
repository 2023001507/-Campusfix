import "dotenv/config";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server-core";
import { mkdir } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";

let local;
export async function connect() {
  let uri = process.env.MONGO_URI;
  if (!uri) {
    const dbPath = join(
      process.env.LOCALAPPDATA || homedir(),
      "CampusFix",
      "db",
    );
    await mkdir(dbPath, { recursive: true });
    local = await MongoMemoryServer.create({
      binary: { version: "8.0.12" },
      instance: { storageEngine: "wiredTiger", dbPath, port: 27027 },
      portGeneration: false,
    });
    uri = local.getUri("campusfix");
  }
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
}
export async function disconnect() {
  await mongoose.disconnect();
  await local?.stop({ doCleanup: false });
}
