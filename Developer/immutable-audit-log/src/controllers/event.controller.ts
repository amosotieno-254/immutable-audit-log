import { Request, Response } from "express";

import { validateEvent } from "../validators/event.validator";

import { saveEvent } from "../services/event.service";

export async function createEvent(req: Request, res: Response) {
  try {
    const errors = validateEvent(req.body);

    if (errors.length > 0) {
      return res.status(400).json({
        ok: false,
        event: null,
        errors,
      });
    }

    const event = await saveEvent(req.body);

    return res.status(201).json({
      ok: true,
      event,
      errors: [],
    });
  } catch (error: any) {
    console.error("EVENT ERROR FULL:", error);

    return res.status(500).json({
      ok: false,
      message: error?.message,
      stack: error?.stack,
    });
  }
}
