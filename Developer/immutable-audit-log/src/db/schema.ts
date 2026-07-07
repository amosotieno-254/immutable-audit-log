import { pgTable, uuid, varchar, timestamp, json } from "drizzle-orm/pg-core";

export const auditEvents = pgTable("audit_events", {
  id: uuid("id").defaultRandom().primaryKey(),

  actor_id: varchar("actor_id", { length: 255 }).notNull(),

  action: varchar("action", { length: 255 }).notNull(),

  resource_type: varchar("resource_type", {
    length: 255,
  }).notNull(),

  resource_id: varchar("resource_id", {
    length: 255,
  }).notNull(),

  before_state: json("before_state"),

  after_state: json("after_state"),

  ip_address: varchar("ip_address", {
    length: 255,
  }),

  user_agent: varchar("user_agent", {
    length: 255,
  }),

  timestamp: timestamp("timestamp").defaultNow(),
});
