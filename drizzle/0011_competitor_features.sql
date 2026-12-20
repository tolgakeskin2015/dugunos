CREATE TABLE "day_plan_items" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"project_id" uuid NOT NULL,
	"day" date,
	"start_time" varchar(5) NOT NULL,
	"end_time" varchar(5),
	"title" varchar(160) NOT NULL,
	"location" varchar(200),
	"responsible" varchar(120),
	"business_id" uuid,
	"notes" varchar(500),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "gift_records" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"project_id" uuid NOT NULL,
	"guest_id" uuid,
	"giver_name" varchar(160) NOT NULL,
	"kind" varchar(12) NOT NULL,
	"gold_type" varchar(16),
	"quantity" integer,
	"amount" bigint,
	"currency" varchar(3) DEFAULT 'TRY' NOT NULL,
	"description" varchar(300),
	"event_id" uuid,
	"thanked_at" timestamp with time zone,
	"created_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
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
CREATE TABLE "guest_photos" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"invitation_id" uuid NOT NULL,
	"media_id" uuid NOT NULL,
	"guest_id" uuid,
	"uploader_name" varchar(120),
	"status" varchar(12) DEFAULT 'pending' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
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
CREATE TABLE "real_wedding_photos" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"real_wedding_id" uuid NOT NULL,
	"media_id" uuid NOT NULL,
	"caption" varchar(200),
	"sort_order" integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "real_wedding_vendors" (
	"real_wedding_id" uuid NOT NULL,
	"business_id" uuid NOT NULL,
	CONSTRAINT "real_wedding_vendors_real_wedding_id_business_id_pk" PRIMARY KEY("real_wedding_id","business_id")
);
--> statement-breakpoint
CREATE TABLE "real_weddings" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"couple_id" uuid NOT NULL,
	"slug" varchar(140) NOT NULL,
	"title" varchar(140) NOT NULL,
	"story" text DEFAULT '' NOT NULL,
	"city_id" smallint,
	"wedding_date" date,
	"guest_count" integer,
	"style_tags" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"cover_media_id" uuid,
	"status" varchar(12) DEFAULT 'draft' NOT NULL,
	"review_note" text,
	"consent_at" timestamp with time zone,
	"published_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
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
CREATE TABLE "business_deals" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"business_id" uuid NOT NULL,
	"title" varchar(120) NOT NULL,
	"description" text,
	"kind" varchar(12) NOT NULL,
	"value" integer,
	"terms" text,
	"valid_from" date NOT NULL,
	"valid_until" date NOT NULL,
	"status" varchar(12) DEFAULT 'active' NOT NULL,
	"is_demo" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "business_deals_dates_ck" CHECK ("business_deals"."valid_until" >= "business_deals"."valid_from")
);
--> statement-breakpoint
CREATE TABLE "business_reply_templates" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"business_id" uuid NOT NULL,
	"title" varchar(80) NOT NULL,
	"body" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "businesses" ADD COLUMN "style_tags" jsonb DEFAULT '[]'::jsonb NOT NULL;--> statement-breakpoint
ALTER TABLE "businesses" ADD COLUMN "attributes" jsonb DEFAULT '{}'::jsonb NOT NULL;--> statement-breakpoint
ALTER TABLE "businesses" ADD COLUMN "auto_reply_enabled" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "businesses" ADD COLUMN "auto_reply_body" text;--> statement-breakpoint
ALTER TABLE "businesses" ADD COLUMN "review_summary" text;--> statement-breakpoint
ALTER TABLE "businesses" ADD COLUMN "review_summary_at" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "guests" ADD COLUMN "seating_table_id" uuid;--> statement-breakpoint
ALTER TABLE "invitations" ADD COLUMN "show_table_to_guests" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "invitations" ADD COLUMN "guestbook_enabled" boolean DEFAULT true NOT NULL;--> statement-breakpoint
ALTER TABLE "invitations" ADD COLUMN "gift_enabled" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "invitations" ADD COLUMN "gift_message" text;--> statement-breakpoint
ALTER TABLE "invitations" ADD COLUMN "gift_iban" varchar(34);--> statement-breakpoint
ALTER TABLE "invitations" ADD COLUMN "gift_account_name" varchar(120);--> statement-breakpoint
ALTER TABLE "invitations" ADD COLUMN "photo_upload_enabled" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "invitations" ADD COLUMN "photo_upload_key" varchar(40);--> statement-breakpoint
ALTER TABLE "wedding_projects" ADD COLUMN "day_plan_key" varchar(48);--> statement-breakpoint
ALTER TABLE "bids" ADD COLUMN "reject_reason" varchar(24);--> statement-breakpoint
ALTER TABLE "bids" ADD COLUMN "reject_note" varchar(300);--> statement-breakpoint
ALTER TABLE "messages" ADD COLUMN "automated" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "day_plan_items" ADD CONSTRAINT "day_plan_items_project_id_wedding_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."wedding_projects"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "gift_records" ADD CONSTRAINT "gift_records_project_id_wedding_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."wedding_projects"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "gift_records" ADD CONSTRAINT "gift_records_guest_id_guests_id_fk" FOREIGN KEY ("guest_id") REFERENCES "public"."guests"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "gift_records" ADD CONSTRAINT "gift_records_event_id_wedding_events_id_fk" FOREIGN KEY ("event_id") REFERENCES "public"."wedding_events"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "gift_records" ADD CONSTRAINT "gift_records_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "guest_event_rsvps" ADD CONSTRAINT "guest_event_rsvps_guest_id_guests_id_fk" FOREIGN KEY ("guest_id") REFERENCES "public"."guests"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "guest_event_rsvps" ADD CONSTRAINT "guest_event_rsvps_event_id_wedding_events_id_fk" FOREIGN KEY ("event_id") REFERENCES "public"."wedding_events"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "guest_photos" ADD CONSTRAINT "guest_photos_invitation_id_invitations_id_fk" FOREIGN KEY ("invitation_id") REFERENCES "public"."invitations"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "guest_photos" ADD CONSTRAINT "guest_photos_guest_id_guests_id_fk" FOREIGN KEY ("guest_id") REFERENCES "public"."guests"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "guestbook_entries" ADD CONSTRAINT "guestbook_entries_invitation_id_invitations_id_fk" FOREIGN KEY ("invitation_id") REFERENCES "public"."invitations"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "guestbook_entries" ADD CONSTRAINT "guestbook_entries_guest_id_guests_id_fk" FOREIGN KEY ("guest_id") REFERENCES "public"."guests"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "real_wedding_photos" ADD CONSTRAINT "real_wedding_photos_real_wedding_id_real_weddings_id_fk" FOREIGN KEY ("real_wedding_id") REFERENCES "public"."real_weddings"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "real_wedding_vendors" ADD CONSTRAINT "real_wedding_vendors_real_wedding_id_real_weddings_id_fk" FOREIGN KEY ("real_wedding_id") REFERENCES "public"."real_weddings"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "real_weddings" ADD CONSTRAINT "real_weddings_couple_id_couples_id_fk" FOREIGN KEY ("couple_id") REFERENCES "public"."couples"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "real_weddings" ADD CONSTRAINT "real_weddings_city_id_cities_id_fk" FOREIGN KEY ("city_id") REFERENCES "public"."cities"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "seating_tables" ADD CONSTRAINT "seating_tables_project_id_wedding_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."wedding_projects"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "wedding_events" ADD CONSTRAINT "wedding_events_project_id_wedding_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."wedding_projects"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "business_deals" ADD CONSTRAINT "business_deals_business_id_businesses_id_fk" FOREIGN KEY ("business_id") REFERENCES "public"."businesses"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "business_reply_templates" ADD CONSTRAINT "business_reply_templates_business_id_businesses_id_fk" FOREIGN KEY ("business_id") REFERENCES "public"."businesses"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "day_plan_items_project_idx" ON "day_plan_items" USING btree ("project_id","day","start_time");--> statement-breakpoint
CREATE INDEX "day_plan_items_business_idx" ON "day_plan_items" USING btree ("business_id");--> statement-breakpoint
CREATE INDEX "gift_records_project_idx" ON "gift_records" USING btree ("project_id");--> statement-breakpoint
CREATE INDEX "guest_event_rsvps_event_idx" ON "guest_event_rsvps" USING btree ("event_id");--> statement-breakpoint
CREATE INDEX "guest_photos_invitation_idx" ON "guest_photos" USING btree ("invitation_id","status");--> statement-breakpoint
CREATE INDEX "guestbook_invitation_idx" ON "guestbook_entries" USING btree ("invitation_id","status");--> statement-breakpoint
CREATE INDEX "real_wedding_photos_idx" ON "real_wedding_photos" USING btree ("real_wedding_id");--> statement-breakpoint
CREATE INDEX "real_wedding_vendors_business_idx" ON "real_wedding_vendors" USING btree ("business_id");--> statement-breakpoint
CREATE UNIQUE INDEX "real_weddings_slug_uq" ON "real_weddings" USING btree ("slug");--> statement-breakpoint
CREATE UNIQUE INDEX "real_weddings_couple_uq" ON "real_weddings" USING btree ("couple_id");--> statement-breakpoint
CREATE INDEX "real_weddings_status_idx" ON "real_weddings" USING btree ("status","published_at");--> statement-breakpoint
CREATE UNIQUE INDEX "seating_tables_name_uq" ON "seating_tables" USING btree ("project_id","name");--> statement-breakpoint
CREATE INDEX "wedding_events_project_idx" ON "wedding_events" USING btree ("project_id");--> statement-breakpoint
CREATE INDEX "business_deals_business_idx" ON "business_deals" USING btree ("business_id");--> statement-breakpoint
CREATE INDEX "business_deals_live_idx" ON "business_deals" USING btree ("status","valid_until");--> statement-breakpoint
CREATE INDEX "reply_templates_business_idx" ON "business_reply_templates" USING btree ("business_id");--> statement-breakpoint
ALTER TABLE "guests" ADD CONSTRAINT "guests_seating_table_id_seating_tables_id_fk" FOREIGN KEY ("seating_table_id") REFERENCES "public"."seating_tables"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "wedding_projects_day_plan_key_uq" ON "wedding_projects" USING btree ("day_plan_key");