CREATE TABLE "directory_firms" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"key" varchar(64) NOT NULL,
	"source_id" varchar(64) NOT NULL,
	"slug" varchar(200) NOT NULL,
	"name" varchar(160) NOT NULL,
	"category_id" uuid NOT NULL,
	"city_id" smallint NOT NULL,
	"district_id" integer NOT NULL,
	"address" varchar(255),
	"phone" varchar(16),
	"website" varchar(255),
	"email" varchar(254),
	"sources" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"score" smallint DEFAULT 0 NOT NULL,
	"status" varchar(12) DEFAULT 'listed' NOT NULL,
	"business_id" uuid,
	"removed_at" timestamp with time zone,
	"release" varchar(24) NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "directory_firms_key_unique" UNIQUE("key"),
	CONSTRAINT "directory_firms_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
ALTER TABLE "directory_firms" ADD CONSTRAINT "directory_firms_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "directory_firms" ADD CONSTRAINT "directory_firms_city_id_cities_id_fk" FOREIGN KEY ("city_id") REFERENCES "public"."cities"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "directory_firms" ADD CONSTRAINT "directory_firms_district_id_districts_id_fk" FOREIGN KEY ("district_id") REFERENCES "public"."districts"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "directory_firms" ADD CONSTRAINT "directory_firms_business_id_businesses_id_fk" FOREIGN KEY ("business_id") REFERENCES "public"."businesses"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "directory_firms_place_idx" ON "directory_firms" USING btree ("category_id","city_id","district_id","score") WHERE "directory_firms"."status" = 'listed';--> statement-breakpoint
CREATE INDEX "directory_firms_city_idx" ON "directory_firms" USING btree ("city_id","district_id") WHERE "directory_firms"."status" = 'listed';--> statement-breakpoint
CREATE INDEX "directory_firms_source_idx" ON "directory_firms" USING btree ("source_id");--> statement-breakpoint
CREATE INDEX "directory_firms_business_idx" ON "directory_firms" USING btree ("business_id");--> statement-breakpoint
ALTER TABLE "directory_firms" ENABLE ROW LEVEL SECURITY;