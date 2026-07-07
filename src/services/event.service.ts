import { db } from "../db/db";
import { events } from "../db/schema";
import { eq, and, gte, lte, desc, sql } from "drizzle-orm";

export const createEvent = async (data: any) => {
  const { actor_id, action, resource_type, resource_id } = data;
  const newEvent = {
    actor_id,
    action,
    resource_type,
    resource_id,
  };
  return await db.insert(events).values(newEvent).returning();
};

export const createBulkEvent = async (data: any[]) => {
  const eventList = data.map((item) => ({
    actor_id: item.actor_id,
    action: item.action,
    resource_type: item.resource_type,
    resource_id: item.resource_id,
  }));

  return await db.insert(events).values(eventList).returning();
};
export async function getEvents(query: any) {
  const {
    actor_id,
    action,
    resource_type,
    resource_id,
    from,
    to,
    limit = 20,
    offset = 0,
  } = query;

  const conditions = [];

  if (actor_id) conditions.push(eq(events.actor_id, actor_id));
  if (action) conditions.push(eq(events.action, action));
  if (resource_type) conditions.push(eq(events.resource_type, resource_type));
  if (resource_id) conditions.push(eq(events.resource_id, resource_id));

  if (from) conditions.push(gte(events.created_at, new Date(from)));
  if (to) conditions.push(lte(events.created_at, new Date(to)));

  const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

  const data = await db
    .select()
    .from(events)
    .where(whereClause)
    .orderBy(desc(events.created_at))
    .limit(Number(limit))
    .offset(Number(offset));

  const totalResult = await db
    .select({ count: sql<number>`count(*)` })
    .from(events)
    .where(whereClause);

  const total = Number(totalResult[0].count);

  return {
    data,
    meta: {
      total,
      limit: Number(limit),
      offset: Number(offset),
    },
  };
}

export async function getEventById(id: string) {
  const result = await db
    .select()
    .from(events)
    .where(eq(events.id, id))
    .limit(1);

  return result[0] || null;
}
