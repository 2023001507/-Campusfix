import { chromium } from "playwright";
import { preview } from "vite";
import { MongoMemoryServer } from "mongodb-memory-server-core";
import mongoose from "mongoose";
import { once } from "node:events";
import assert from "node:assert/strict";
import app from "../app.js";
import { mkdir } from "node:fs/promises";
const db = await MongoMemoryServer.create({ binary: { version: "8.0.12" } });
let browser, web, server;
try {
  await mongoose.connect(db.getUri("ui"));
  server = app.listen(0, "127.0.0.1");
  await once(server, "listening");
  const host = "http://127.0.0.1:" + server.address().port;
  const root = host + "/api/complaints";
  const {
    data: { choices },
  } = await (await fetch(host + "/api/options")).json();
  const student = {
    studentName: "Demo Student",
    studentId: "CF001",
    email: "demo@example.org",
  };
  const titles = [
    "Network drops during lectures",
    "Projector screen jammed",
    "Flickering corridor lights",
    "Drinking fountain leaking",
    "Window latch broken",
    "Waste bins overflowing",
    "Reading lamps out",
    "Bicycle rack loose",
  ];
  for (let i = 0; i < 8; i++) {
    const response = await fetch(root, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...student,
        category: choices.category[i],
        location: "Block " + String.fromCharCode(65 + i),
        title: titles[i],
        description: "Please inspect this facility.",
        priority: choices.priority[i % 3],
      }),
    });
    assert.equal(response.status, 201);
    const { data } = await response.json();
    if (i % 3)
      await fetch(root + "/" + data._id + "/status", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: choices.status[i % 3] }),
      });
  }
  web = await preview({
    root: "frontend",
    preview: { port: 4187, strictPort: true },
  });
  browser = await chromium.launch({ channel: "msedge" });
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1024 },
  });
  page.setDefaultTimeout(8000);
  page.on("pageerror", (e) => console.error(e.message));
  // Forward only to the temporary API, including all mutations.
  await page.route("**/api/**", async (route) => {
    const u = new URL(route.request().url());
    const response = await route.fetch({ url: host + u.pathname + u.search });
    await route.fulfill({
      response,
      headers: {
        ...response.headers(),
        "access-control-allow-origin": "http://localhost:4187",
      },
    });
  });
  await mkdir("screenshots", { recursive: true });
  const shot = async (name) => {
    await page.waitForTimeout(450);
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await page.screenshot({
      path: "screenshots/" + name + ".png",
      fullPage: true,
    });
    console.log(name);
  };
  const click = (text) => page.getByText(text, { exact: true }).first().click();
  const wait = (text) =>
    page.getByText(text, { exact: true }).first().waitFor();
  const field = (name) => page.locator('[name="' + name + '"]');
  await page.goto("http://localhost:4187/");
  await wait("Status breakdown");
  await page.waitForTimeout(1700);
  await shot("dashboard");
  await page.setViewportSize({ width: 390, height: 844 });
  await shot("mobile");
  await page.getByLabel("Navigation").click();
  await click("Register Complaint");
  await page.setViewportSize({ width: 1440, height: 1024 });
  for (const [key, value] of Object.entries({
    ...student,
    title: "Loose desk hinge",
    description: "The desk beside the window needs repair.",
    location: "Reading room",
  }))
    await field(key).fill(value);
  await field("category").selectOption("Library");
  await shot("register");
  await click("Submit complaint");
  await wait("Resolution");
  await page.reload();
  await wait("Loose desk hinge");
  await shot("details");
  await click("Edit complaint");
  await field("priority").selectOption("High");
  await shot("edit");
  await click("Save changes");
  await wait("Resolution");
  await wait("High");
  await page.getByRole("combobox", { name: "Status" }).selectOption("Resolved");
  await page
    .getByLabel("Resolution remarks")
    .fill("Hinge replaced and checked.");
  await click("Update status");
  await wait("Status saved");
  await shot("status");
  await click("All Complaints");
  await wait("9 results");
  await shot("complaints");
  await page.getByLabel("Search").fill("hinge");
  await page.getByLabel("category", { exact: true }).selectOption("Library");
  await wait("1 results");
  await shot("filters");
  await click("Loose desk hinge");
  await wait("Resolution");
  assert.equal(
    await page.getByLabel("Resolution remarks").inputValue(),
    "Hinge replaced and checked.",
  );
  page.once("dialog", (d) => d.dismiss());
  await click("Delete complaint");
  await wait("Resolution");
  page.once("dialog", (d) => d.accept());
  await click("Delete complaint");
  await wait("8 results");
  await page.route("**/api/options", async (route) => {
    await new Promise((r) => setTimeout(r, 700));
    await route.abort();
  });
  await page.reload();
  await page
    .getByRole("status")
    .filter({ hasText: /Loading/ })
    .waitFor();
  await wait("Retry");
  await page.unrouteAll({ behavior: "wait" });
  await page.goto(host + "/api/dashboard/stats");
  await shot("api");
  console.log("Browser checks passed");
} finally {
  await browser?.close();
  await web?.close();
  server?.close();
  await mongoose.disconnect();
  await db.stop();
}
