CREATE TABLE "customer_invites" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"code" varchar(16) NOT NULL,
	"kind" varchar(12) DEFAULT 'personal' NOT NULL,
	"business_id" uuid NOT NULL,
	"invited_by" uuid,
	"customer_id" uuid,
	"full_name" varchar(200) NOT NULL,
	"partner_name" varchar(200),
	"email" varchar(254),
	"phone" varchar(32),
	"email_sent_at" timestamp with time zone,
	"email_error" text,
	"whatsapp_at" timestamp with time zone,
	"opened_at" timestamp with time zone,
	"open_count" integer DEFAULT 0 NOT NULL,
	"user_id" uuid,
	"couple_id" uuid,
	"registered_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "customer_invites_code_unique" UNIQUE("code")
);
--> statement-breakpoint
ALTER TABLE "businesses" ADD COLUMN "featured_until" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "vendor_invites" ADD COLUMN "inviter_business_id" uuid;--> statement-breakpoint
ALTER TABLE "vendor_invites" ADD COLUMN "rewarded_at" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "customer_invites" ADD CONSTRAINT "customer_invites_business_id_businesses_id_fk" FOREIGN KEY ("business_id") REFERENCES "public"."businesses"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "customer_invites" ADD CONSTRAINT "customer_invites_invited_by_users_id_fk" FOREIGN KEY ("invited_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "customer_invites" ADD CONSTRAINT "customer_invites_customer_id_customers_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."customers"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "customer_invites" ADD CONSTRAINT "customer_invites_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "customer_invites" ADD CONSTRAINT "customer_invites_couple_id_couples_id_fk" FOREIGN KEY ("couple_id") REFERENCES "public"."couples"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "customer_invites_business_idx" ON "customer_invites" USING btree ("business_id","created_at");--> statement-breakpoint
CREATE INDEX "customer_invites_customer_idx" ON "customer_invites" USING btree ("customer_id");--> statement-breakpoint
CREATE INDEX "customer_invites_user_idx" ON "customer_invites" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "customer_invites_couple_idx" ON "customer_invites" USING btree ("couple_id");--> statement-breakpoint
CREATE UNIQUE INDEX "customer_invites_general_uq" ON "customer_invites" USING btree ("business_id") WHERE "customer_invites"."kind" = 'general';--> statement-breakpoint
ALTER TABLE "vendor_invites" ADD CONSTRAINT "vendor_invites_inviter_business_id_businesses_id_fk" FOREIGN KEY ("inviter_business_id") REFERENCES "public"."businesses"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "vendor_invites_inviter_idx" ON "vendor_invites" USING btree ("inviter_business_id");--> statement-breakpoint
CREATE INDEX "vendor_invites_business_idx" ON "vendor_invites" USING btree ("business_id");--> statement-breakpoint
-- Yalnızca uygulama erişir (Supabase dış API kapalı)
ALTER TABLE "customer_invites" ENABLE ROW LEVEL SECURITY;
