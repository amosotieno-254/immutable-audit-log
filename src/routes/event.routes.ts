import express from "express";
import {
  handleGetEvents,
  handleGetEventById,
  createEventController,
  handleBulkCreateEvents,
} from "../controllers/event.controller";

const router = express.Router();

router.post("/events", createEventController);
router.get("/events", handleGetEvents);
router.get("/events/:id", handleGetEventById);
router.post("/events/bulk", handleBulkCreateEvents);

export default router;
