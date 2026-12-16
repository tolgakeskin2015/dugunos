ALTER TABLE "guests" ADD COLUMN "invite_token" varchar(64) DEFAULT replace(gen_random_uuid()::text, '-', '') NOT NULL;--> statement-breakpoint
ALTER TABLE "guests" ADD COLUMN "attending_count" integer;--> statement-breakpoint
ALTER TABLE "guests" ADD COLUMN "rsvp_message" text;--> statement-breakpoint
ALTER TABLE "guests" ADD COLUMN "rsvp_at" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "guests" ADD COLUMN "rsvp_source" varchar(16);--> statement-breakpoint
ALTER TABLE "guests" ADD COLUMN "invite_viewed_at" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "invitations" ADD COLUMN "story" text;--> statement-breakpoint
ALTER TABLE "invitations" ADD COLUMN "programme" jsonb DEFAULT '[]'::jsonb NOT NULL;--> statement-breakpoint
ALTER TABLE "invitations" ADD COLUMN "rsvp_deadline" date;--> statement-breakpoint
ALTER TABLE "invitations" ADD COLUMN "show_details_publicly" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "invitations" ADD COLUMN "updated_at" timestamp with time zone DEFAULT now() NOT NULL;--> statement-breakpoint
CREATE UNIQUE INDEX "guests_invite_token_uq" ON "guests" USING btree ("invite_token");--> statement-breakpoint
CREATE UNIQUE INDEX "invitations_project_uq" ON "invitations" USING btree ("project_id");