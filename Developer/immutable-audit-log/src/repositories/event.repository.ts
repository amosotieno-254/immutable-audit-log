import { db } from "../db/db";
import { events } from "../db/schema";

export async function createEvent(data: any) {
  const result = await db
    .insert(events)
    .values({
      actor_id: data.actor_id,
      action: data.action,
      resource_type: data.resource_type,
      resource_id: data.resource_id,
    })
    .returning();

  return result[0];
}
