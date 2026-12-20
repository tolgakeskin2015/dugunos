CREATE TABLE "couple_appointments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"project_id" uuid NOT NULL,
	"area" varchar(16) NOT NULL,
	"kind" varchar(40) DEFAULT 'diger' NOT NULL,
	"title" varchar(120) NOT NULL,
	"date" date NOT NULL,
	"time" varchar(5),
	"place" varchar(200),
	"who" varchar(16) DEFAULT 'ortak' NOT NULL,
	"note" varchar(500),
	"done" boolean DEFAULT false NOT NULL,
	"created_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "couple_tool_data" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"project_id" uuid NOT NULL,
	"key" varchar(40) NOT NULL,
	"data" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"note" text,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "trousseau_items" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"project_id" uuid NOT NULL,
	"category" varchar(40) NOT NULL,
	"name" varchar(120) NOT NULL,
	"quantity" integer DEFAULT 1 NOT NULL,
	"status" varchar(16) DEFAULT 'needed' NOT NULL,
	"side" varchar(16) DEFAULT 'ortak' NOT NULL,
	"amount" bigint,
	"note" varchar(300),
	"done_at" timestamp with time zone,
	"created_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "guests" ADD COLUMN "reminded_at" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "guests" ADD COLUMN "reminder_count" integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE "couple_appointments" ADD CONSTRAINT "couple_appointments_project_id_wedding_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."wedding_projects"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "couple_appointments" ADD CONSTRAINT "couple_appointments_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "couple_tool_data" ADD CONSTRAINT "couple_tool_data_project_id_wedding_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."wedding_projects"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "trousseau_items" ADD CONSTRAINT "trousseau_items_project_id_wedding_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."wedding_projects"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "trousseau_items" ADD CONSTRAINT "trousseau_items_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "couple_appointments_project_idx" ON "couple_appointments" USING btree ("project_id","area");--> statement-breakpoint
CREATE UNIQUE INDEX "couple_tool_data_uq" ON "couple_tool_data" USING btree ("project_id","key");--> statement-breakpoint
CREATE INDEX "trousseau_items_project_idx" ON "trousseau_items" USING btree ("project_id");