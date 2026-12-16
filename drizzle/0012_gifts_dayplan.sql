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
ALTER TABLE "wedding_projects" ADD COLUMN "day_plan_key" varchar(48);--> statement-breakpoint
ALTER TABLE "day_plan_items" ADD CONSTRAINT "day_plan_items_project_id_wedding_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."wedding_projects"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "gift_records" ADD CONSTRAINT "gift_records_project_id_wedding_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."wedding_projects"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "gift_records" ADD CONSTRAINT "gift_records_guest_id_guests_id_fk" FOREIGN KEY ("guest_id") REFERENCES "public"."guests"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "gift_records" ADD CONSTRAINT "gift_records_event_id_wedding_events_id_fk" FOREIGN KEY ("event_id") REFERENCES "public"."wedding_events"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "gift_records" ADD CONSTRAINT "gift_records_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "day_plan_items_project_idx" ON "day_plan_items" USING btree ("project_id","day","start_time");--> statement-breakpoint
CREATE INDEX "day_plan_items_business_idx" ON "day_plan_items" USING btree ("business_id");--> statement-breakpoint
CREATE INDEX "gift_records_project_idx" ON "gift_records" USING btree ("project_id");--> statement-breakpoint
CREATE UNIQUE INDEX "wedding_projects_day_plan_key_uq" ON "wedding_projects" USING btree ("day_plan_key");