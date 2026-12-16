CREATE TABLE "guest_event_rsvps" (
	"guest_id" uuid NOT NULL,
	"event_id" uuid NOT NULL,
	"invited" boolean DEFAULT true NOT NULL,
	"status" varchar(16) DEFAULT 'pending' NOT NULL,
	"attending_count" integer,
	"responded_at" timestamp with time zone,
	CONSTRAINT "guest_event_rsvps_guest_id_event_id_pk" PRIMARY KEY("guest_id","event_id")
);
--> statement-breakpoint
CREATE TABLE "guestbook_entries" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"invitation_id" uuid NOT NULL,
	"guest_id" uuid,
	"author_name" varchar(120) NOT NULL,
	"message" text NOT NULL,
	"status" varchar(12) DEFAULT 'pending' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "seating_tables" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"project_id" uuid NOT NULL,
	"name" varchar(40) NOT NULL,
	"shape" varchar(12) DEFAULT 'round' NOT NULL,
	"capacity" integer DEFAULT 10 NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "wedding_events" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"project_id" uuid NOT NULL,
	"kind" varchar(16) NOT NULL,
	"title" varchar(120) NOT NULL,
	"event_date" date,
	"event_time" varchar(5),
	"venue_name" varchar(200),
	"venue_address" text,
	"map_url" text,
	"all_guests" boolean DEFAULT true NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "guests" ADD COLUMN "seating_table_id" uuid;--> statement-breakpoint
ALTER TABLE "invitations" ADD COLUMN "show_table_to_guests" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "invitations" ADD COLUMN "guestbook_enabled" boolean DEFAULT true NOT NULL;--> statement-breakpoint
ALTER TABLE "invitations" ADD COLUMN "gift_enabled" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "invitations" ADD COLUMN "gift_message" text;--> statement-breakpoint
ALTER TABLE "invitations" ADD COLUMN "gift_iban" varchar(34);--> statement-breakpoint
ALTER TABLE "invitations" ADD COLUMN "gift_account_name" varchar(120);--> statement-breakpoint
ALTER TABLE "guest_event_rsvps" ADD CONSTRAINT "guest_event_rsvps_guest_id_guests_id_fk" FOREIGN KEY ("guest_id") REFERENCES "public"."guests"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "guest_event_rsvps" ADD CONSTRAINT "guest_event_rsvps_event_id_wedding_events_id_fk" FOREIGN KEY ("event_id") REFERENCES "public"."wedding_events"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "guestbook_entries" ADD CONSTRAINT "guestbook_entries_invitation_id_invitations_id_fk" FOREIGN KEY ("invitation_id") REFERENCES "public"."invitations"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "guestbook_entries" ADD CONSTRAINT "guestbook_entries_guest_id_guests_id_fk" FOREIGN KEY ("guest_id") REFERENCES "public"."guests"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "seating_tables" ADD CONSTRAINT "seating_tables_project_id_wedding_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."wedding_projects"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "wedding_events" ADD CONSTRAINT "wedding_events_project_id_wedding_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."wedding_projects"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "guest_event_rsvps_event_idx" ON "guest_event_rsvps" USING btree ("event_id");--> statement-breakpoint
CREATE INDEX "guestbook_invitation_idx" ON "guestbook_entries" USING btree ("invitation_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "seating_tables_name_uq" ON "seating_tables" USING btree ("project_id","name");--> statement-breakpoint
CREATE INDEX "wedding_events_project_idx" ON "wedding_events" USING btree ("project_id");--> statement-breakpoint
ALTER TABLE "guests" ADD CONSTRAINT "guests_seating_table_id_seating_tables_id_fk" FOREIGN KEY ("seating_table_id") REFERENCES "public"."seating_tables"("id") ON DELETE set null ON UPDATE no action;