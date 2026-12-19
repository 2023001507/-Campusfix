import { Router } from "express";
import * as controller from "../controllers/complaints.js";
const router = Router();
const send =
  (handler, status = 200) =>
  async (req, res) =>
    res.status(status).json({ data: await handler(req) });
router.get("/options", send(controller.options));
router.get("/dashboard/stats", send(controller.stats));
router
  .route("/complaints")
  .get(send(controller.list))
  .post(send(controller.create, 201));
router
  .route("/complaints/:id")
  .get(send(controller.record))
  .put(send(controller.edit))
  .delete(send(controller.remove));
router.patch("/complaints/:id/status", send(controller.updateStatus));
export default router;
