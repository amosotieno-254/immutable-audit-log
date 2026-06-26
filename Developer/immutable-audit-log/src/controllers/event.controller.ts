import { Request, Response } from "express";

import { validateEvent } from "../validators/event.validator";

import { saveEvent } from "../services/event.service";

export function createEvent(req: Request, res: Response) {
  const errors = validateEvent(req.body);

  if (errors.length > 0) {
    return res.status(400).json({
      ok: false,
      event: null,
      errors,
    });
  }

  const event = saveEvent(req.body);

  return res.status(201).json({
    ok: true,
    event,
    errors: [],
  });
}
