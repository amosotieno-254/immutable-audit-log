import { Request, Response } from "express";
import {
  getEvents,
  getEventById,
  createEvent,
} from "../services/event.service";

export const createEventController = async (req: Request, res: Response) => {
  try {
    const event = await createEvent(req.body);

    res.status(201).json({
      ok: true,
      events: event,
      error: [],
    });
  } catch (error) {
    res.status(400).json({
      ok: false,
      event: null,
      error: error,
    });
  }
};

// GET /events
export async function handleGetEvents(req: Request, res: Response) {
  try {
    const result = await getEvents(req.query);

    res.status(200).json({
      ok: true,
      events: result.data,
      errors: [],
    });
  } catch (err) {
    res.status(404).json({
      ok: false,
      events: null,
      errors: " Event not founnd",
    });
  }
}

// GET /events/:id
export async function handleGetEventById(req: Request, res: Response) {
  try {
    const event = await getEventById(String(req.params.id));
    if (!event) {
      return res.status(404).json({
        ok: false,
        event: null,
        errors: [
          {
            field: "id",
            message: "Event not found",
            code: "NOT_FOUND",
          },
        ],
      });
    }

    res.status(200).json({
      ok: true,
      event,
      errors: [],
    });
  } catch (err) {
    res.status(500).json({
      ok: false,
      event: null,
      errors: [
        {
          field: null,
          message: "Internal server error",
          code: "SERVER_ERROR",
        },
      ],
    });
  }
}
