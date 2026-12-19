import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import api from "./routes/api.js";
import { errors } from "./middleware/errors.js";
const app = express();
app.use(
  helmet(),
  cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }),
  rateLimit({
    windowMs: 60000,
    limit: 240,
    message: { error: "Too many requests. Wait a minute." },
  }),
  express.json({ limit: "24kb" }),
);
app.use((req, res, next) => {
  const connected = mongoose.connection.readyState === 1;
  if (req.path === "/api/health" && req.method === "GET")
    return res.status(connected ? 200 : 503).json({ data: { connected } });
  if (!connected)
    return res.status(503).json({ error: "Database unavailable." });
  next();
});
app.use("/api", api);
app.use((req, res) => res.status(404).json({ error: "Route not found." }));
app.use(errors);
export default app;
