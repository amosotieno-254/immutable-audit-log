import { prisma } from "../config/database";

export async function createEvent(data: any) {
  return await prisma.auditEvent.create({
    data: {
      actor_id: data.actor_id,
      action: data.action,
      resource_type: data.resource_type,
      resource_id: data.resource_id,
      before_state: data.before_state ?? null,
      after_state: data.after_state ?? null,
      ip_address: data.ip_address ?? null,
      user_agent: data.user_agent ?? null,
    },
  });
}
