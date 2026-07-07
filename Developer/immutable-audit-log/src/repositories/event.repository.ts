import { db } from "../db";
import { auditEvents } from "../db/schema";

export async function createEvent(data: any) {
  const result = await db
    .insert(auditEvents)
    .values({
      actor_id: data.actor_id,
      action: data.action,
      resource_type: data.resource_type,
      resource_id: data.resource_id,
      before_state: data.before_state,
      after_state: data.after_state,
      ip_address: data.ip_address,
      user_agent: data.user_agent,
    })
    .returning();

  return result[0];
}
