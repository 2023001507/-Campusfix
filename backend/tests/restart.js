import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { MongoMemoryServer } from "mongodb-memory-server-core";

const dbPath = await mkdtemp(join(tmpdir(), "campusfix-restart-"));
async function run(check) {
  const mongo = await MongoMemoryServer.create({
    binary: { version: "8.0.12" },
    instance: { dbPath, storageEngine: "wiredTiger" },
  });
  const port = String(30000 + Math.floor(Math.random() * 10000));
  const child = spawn(process.execPath, ["backend/server.js"], {
    env: {
      ...process.env,
      PORT: port,
      MONGO_URI: mongo.getUri("restart_test"),
    },
    stdio: ["ignore", "pipe", "inherit"],
    windowsHide: true,
  });
  const exited = once(child, "exit");
  try {
    const [output] = await once(child.stdout, "data", {
      signal: AbortSignal.timeout(20000),
    });
    assert.match(output.toString(), /CampusFix API listening/);
    return await check("http://127.0.0.1:" + port + "/api/complaints");
  } finally {
    if (child.exitCode === null) {
      child.kill();
      await exited;
    }
    await mongo.stop({ doCleanup: false });
  }
}
try {
  const saved = await run(async (url) => {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        studentName: "Demo Student",
        studentId: "DEMO1",
        email: "demo@example.org",
        category: "Library",
        title: "Reading light",
        description: "Lamp needs repair",
        location: "Desk 1",
        priority: "Medium",
      }),
    });
    assert.equal(res.status, 201);
    return (await res.json()).data;
  });
  await run(async (url) => {
    const res = await fetch(url + "/" + saved._id);
    assert.equal(res.status, 200);
    assert.deepEqual((await res.json()).data, saved);
  });
  console.log("PASS: identical complaint after Express and MongoDB restart");
} finally {
  // Only the unique temporary folder created by this test.
  await rm(dbPath, { recursive: true, force: true });
}
