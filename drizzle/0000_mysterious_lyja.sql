CREATE TABLE "audit_events" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"actor_id" varchar(255) NOT NULL,
	"action" varchar(255) NOT NULL,
	"resource_type" varchar(255) NOT NULL,
	"resource_id" varchar(255) NOT NULL,
	"before_state" json,
	"after_state" json,
	"ip_address" varchar(255),
	"user_agent" varchar(255),
	"timestamp" timestamp DEFAULT now()
);
