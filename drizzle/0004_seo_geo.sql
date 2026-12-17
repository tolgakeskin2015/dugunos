CREATE TABLE "seo_texts" (
	"path" varchar(300) PRIMARY KEY NOT NULL,
	"title" varchar(200),
	"meta_description" varchar(320),
	"intro" text DEFAULT '' NOT NULL,
	"updated_by" uuid,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "districts" ADD COLUMN "seo_enabled" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "categories" ADD COLUMN "seo_guide" text;--> statement-breakpoint
ALTER TABLE "seo_texts" ADD CONSTRAINT "seo_texts_updated_by_users_id_fk" FOREIGN KEY ("updated_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;