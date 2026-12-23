CREATE TABLE "system_errors" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"fingerprint" varchar(64) NOT NULL,
	"source" varchar(12) NOT NULL,
	"route" varchar(200) NOT NULL,
	"message" varchar(500) NOT NULL,
	"digest" varchar(64),
	"count" integer DEFAULT 1 NOT NULL,
	"first_seen_at" timestamp with time zone DEFAULT now() NOT NULL,
	"last_seen_at" timestamp with time zone DEFAULT now() NOT NULL,
	"resolved_at" timestamp with time zone
);
--> statement-breakpoint
CREATE UNIQUE INDEX "system_errors_fingerprint_uq" ON "system_errors" USING btree ("fingerprint");--> statement-breakpoint
CREATE INDEX "system_errors_seen_idx" ON "system_errors" USING btree ("last_seen_at");--> statement-breakpoint
ALTER TABLE "system_errors" ENABLE ROW LEVEL SECURITY;
