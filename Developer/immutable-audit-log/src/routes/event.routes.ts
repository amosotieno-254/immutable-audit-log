import { Router } from "express";

import { createEvent } from "../controllers/event.controller";

const router = Router();

router.post("/", createEvent);

router.put("/", (_, res) => {
  return res.status(405).json({
    ok: false,
    message: "Write only system",
  });
});

router.patch("/", (_, res) => {
  return res.status(405).json({
    ok: false,
    message: "Write only system",
  });
});

router.delete("/", (_, res) => {
  return res.status(405).json({
    ok: false,
    message: "Write only system",
  });
});

export default router;
