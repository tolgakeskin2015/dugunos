CREATE TABLE "business_link_clicks" (
	"business_id" uuid NOT NULL,
	"day" date NOT NULL,
	"kind" varchar(16) NOT NULL,
	"clicks" integer DEFAULT 0 NOT NULL,
	CONSTRAINT "business_link_clicks_business_id_day_kind_pk" PRIMARY KEY("business_id","day","kind")
);
--> statement-breakpoint
ALTER TABLE "business_link_clicks" ADD CONSTRAINT "business_link_clicks_business_id_businesses_id_fk" FOREIGN KEY ("business_id") REFERENCES "public"."businesses"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "business_link_clicks_day_idx" ON "business_link_clicks" USING btree ("day");--> statement-breakpoint
ALTER TABLE "business_link_clicks" ENABLE ROW LEVEL SECURITY;