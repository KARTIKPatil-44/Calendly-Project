CREATE TABLE "EventType" (
	"id" serial PRIMARY KEY,
	"hostId" integer NOT NULL,
	"title" text NOT NULL,
	"description" text,
	"durationMinutes" integer NOT NULL,
	"isActive" boolean DEFAULT true NOT NULL,
	"locationType" text DEFAULT 'online' NOT NULL,
	"locationValue" text,
	"bufferBeforeMinutes" integer DEFAULT 0 NOT NULL,
	"bufferAfterMinutes" integer DEFAULT 0 NOT NULL,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	"updatedAt" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "EventType" ADD CONSTRAINT "EventType_hostId_users_id_fkey" FOREIGN KEY ("hostId") REFERENCES "users"("id") ON DELETE CASCADE;