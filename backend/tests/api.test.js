import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server-core";
import app from "../app.js";
const api = request(app),
  url = "/api/complaints";
const valid = {
  studentName: "Demo Student",
  studentId: "D1",
  email: "d@example.org",
  title: "Broken lamp [1]",
  description: "Reading desk needs light",
  location: "Room 4",
  category: "Library",
  priority: "High",
};
let db;
before(async () => {
  await api.get("/api/health").expect(503);
  db = await MongoMemoryServer.create({ binary: { version: "8.0.12" } });
  await mongoose.connect(db.getUri("isolated"));
});
after(async () => {
  await mongoose.disconnect();
  await db?.stop();
});
test("health and empty dashboard", async () => {
  await api.get("/api/health").expect(200, { data: { connected: true } });
  assert.equal(
    (await api.get("/api/dashboard/stats").expect(200)).body.data.rate,
    0,
  );
});
for (const bad of [
  { title: " " },
  { email: "bad" },
  { category: "Gym" },
  { priority: "Urgent" },
  { status: "Resolved" },
  { title: "a".repeat(121) },
  { location: { $ne: null } },
]) {
  test("reject " + JSON.stringify(bad).slice(0, 30), async () => {
    await api
      .post(url)
      .send({ ...valid, ...bad })
      .expect(400);
  });
}
test("missing fields, malformed body, invalid id and filters", async () => {
  await api.post(url).send({ title: "missing" }).expect(400);
  await api.post(url).type("json").send("{").expect(400);
  await api.get(url + "/bad").expect(400);
  await api.get(url + "?status=unknown").expect(400);
});
test("registration, search, filters, updates, resolution, statistics and deletion", async () => {
  const read = async (path) => (await api.get(path).expect(200)).body.data;
  const add = async (data) =>
    (await api.post(url).send(data).expect(201)).body.data;
  const first = await add(valid);
  const second = await add({
    ...valid,
    title: "Door",
    category: "Other",
    priority: "Low",
  });
  const path = url + "/" + first._id;
  assert.notEqual(first.complaintId, second.complaintId);
  assert.equal((await read(path)).status, "Pending");
  assert.deepEqual(
    (await read(url)).map((d) => d.title),
    ["Door", valid.title],
  );
  assert.equal((await read(url + "?sort=oldest"))[0]._id, first._id);
  for (const query of [
    "search=[1]",
    "search=" + first.complaintId,
    "priority=High",
    "category=Library",
    "search=lamp&category=Library&status=Pending&priority=High",
  ]) {
    assert.deepEqual(
      (await read(url + "?" + query)).map((d) => d._id),
      [first._id],
    );
  }
  await api.put(path).send({ status: "Resolved" }).expect(400);
  await api.put(path).send({ title: "Light", priority: "Medium" }).expect(200);
  assert.equal((await read(path)).title, "Light");
  const change = async (status) =>
    (
      await api
        .patch(path + "/status")
        .send({ status, resolutionRemarks: "Fixed" })
        .expect(200)
    ).body.data;
  await api
    .patch(path + "/status")
    .send({ status: "done" })
    .expect(400);
  const done = await change("Resolved");
  assert.ok(done.resolvedAt);
  assert.equal((await change("Resolved")).resolvedAt, done.resolvedAt);
  assert.equal((await read(path)).resolutionRemarks, "Fixed");
  assert.equal((await read(url + "?status=Resolved")).length, 1);
  const stats = await read("/api/dashboard/stats");
  assert.deepEqual(
    [
      stats.total,
      stats.pending,
      stats.resolved,
      stats.rate,
      stats.high,
      stats.category.find((c) => c.name === "Library").count,
    ],
    [2, 1, 1, 50, 0, 1],
  );
  await api
    .patch(path + "/status")
    .send({ status: "In Progress" })
    .expect(200);
  const reopened = await read(path);
  assert.equal(reopened.resolvedAt, null);
  assert.equal(reopened.resolutionRemarks, "");
  await api.delete(path).expect(200);
  await api.get(path).expect(404);
});
