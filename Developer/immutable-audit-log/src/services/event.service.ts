import { createEvent } from "../repositories/event.repository";

export async function saveEvent(data: any) {
  return await createEvent(data);
}
