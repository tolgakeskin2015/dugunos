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
ALTER TABLE "bids" ADD COLUMN "reject_reason" varchar(24);--> statement-breakpoint
ALTER TABLE "bids" ADD COLUMN "reject_note" varchar(300);--> statement-breakpoint
ALTER TABLE "business_deals" ADD CONSTRAINT "business_deals_business_id_businesses_id_fk" FOREIGN KEY ("business_id") REFERENCES "public"."businesses"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "business_reply_templates" ADD CONSTRAINT "business_reply_templates_business_id_businesses_id_fk" FOREIGN KEY ("business_id") REFERENCES "public"."businesses"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "business_deals_business_idx" ON "business_deals" USING btree ("business_id");--> statement-breakpoint
CREATE INDEX "business_deals_live_idx" ON "business_deals" USING btree ("status","valid_until");--> statement-breakpoint
CREATE INDEX "reply_templates_business_idx" ON "business_reply_templates" USING btree ("business_id");