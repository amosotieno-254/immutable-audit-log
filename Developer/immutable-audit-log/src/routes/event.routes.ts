import express from "express";
import {
  handleGetEvents,
  handleGetEventById,
  createEventController,
} from "../controllers/event.controller";

const router = express.Router();

router.post("/events", createEventController);
router.get("/events", handleGetEvents);
router.get("/events/:id", handleGetEventById);

export default router;
