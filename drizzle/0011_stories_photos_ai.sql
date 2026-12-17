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
ALTER TABLE "businesses" ADD COLUMN "style_tags" jsonb DEFAULT '[]'::jsonb NOT NULL;--> statement-breakpoint
ALTER TABLE "businesses" ADD COLUMN "attributes" jsonb DEFAULT '{}'::jsonb NOT NULL;--> statement-breakpoint
ALTER TABLE "businesses" ADD COLUMN "auto_reply_enabled" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "businesses" ADD COLUMN "auto_reply_body" text;--> statement-breakpoint
ALTER TABLE "businesses" ADD COLUMN "review_summary" text;--> statement-breakpoint
ALTER TABLE "businesses" ADD COLUMN "review_summary_at" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "invitations" ADD COLUMN "photo_upload_enabled" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "invitations" ADD COLUMN "photo_upload_key" varchar(40);--> statement-breakpoint
ALTER TABLE "messages" ADD COLUMN "automated" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "guest_photos" ADD CONSTRAINT "guest_photos_invitation_id_invitations_id_fk" FOREIGN KEY ("invitation_id") REFERENCES "public"."invitations"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "guest_photos" ADD CONSTRAINT "guest_photos_guest_id_guests_id_fk" FOREIGN KEY ("guest_id") REFERENCES "public"."guests"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "real_wedding_photos" ADD CONSTRAINT "real_wedding_photos_real_wedding_id_real_weddings_id_fk" FOREIGN KEY ("real_wedding_id") REFERENCES "public"."real_weddings"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "real_wedding_vendors" ADD CONSTRAINT "real_wedding_vendors_real_wedding_id_real_weddings_id_fk" FOREIGN KEY ("real_wedding_id") REFERENCES "public"."real_weddings"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "real_weddings" ADD CONSTRAINT "real_weddings_couple_id_couples_id_fk" FOREIGN KEY ("couple_id") REFERENCES "public"."couples"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "real_weddings" ADD CONSTRAINT "real_weddings_city_id_cities_id_fk" FOREIGN KEY ("city_id") REFERENCES "public"."cities"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "guest_photos_invitation_idx" ON "guest_photos" USING btree ("invitation_id","status");--> statement-breakpoint
CREATE INDEX "real_wedding_photos_idx" ON "real_wedding_photos" USING btree ("real_wedding_id");--> statement-breakpoint
CREATE INDEX "real_wedding_vendors_business_idx" ON "real_wedding_vendors" USING btree ("business_id");--> statement-breakpoint
CREATE UNIQUE INDEX "real_weddings_slug_uq" ON "real_weddings" USING btree ("slug");--> statement-breakpoint
CREATE UNIQUE INDEX "real_weddings_couple_uq" ON "real_weddings" USING btree ("couple_id");--> statement-breakpoint
CREATE INDEX "real_weddings_status_idx" ON "real_weddings" USING btree ("status","published_at");