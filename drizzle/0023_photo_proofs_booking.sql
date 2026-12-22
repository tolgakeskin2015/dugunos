CREATE TABLE "appointment_requests" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"business_id" uuid NOT NULL,
	"full_name" varchar(160) NOT NULL,
	"phone" varchar(32) NOT NULL,
	"service" varchar(120) NOT NULL,
	"preferred_date" date NOT NULL,
	"preferred_time" varchar(5),
	"people" smallint DEFAULT 1 NOT NULL,
	"note" varchar(500),
	"status" varchar(12) DEFAULT 'new' NOT NULL,
	"reservation_id" uuid,
	"handled_by" uuid,
	"handled_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "photo_proof_items" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"proof_id" uuid NOT NULL,
	"kind" varchar(8) NOT NULL,
	"media_id" uuid NOT NULL,
	"thumb_id" uuid NOT NULL,
	"name" varchar(160) NOT NULL,
	"picked" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "photo_proofs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"business_id" uuid NOT NULL,
	"reservation_id" uuid NOT NULL,
	"token" varchar(64) NOT NULL,
	"max_picks" smallint DEFAULT 50 NOT NULL,
	"message" varchar(500),
	"is_active" boolean DEFAULT true NOT NULL,
	"submitted_at" timestamp with time zone,
	"pick_note" varchar(1000),
	"album_status" varchar(12) DEFAULT 'none' NOT NULL,
	"album_note" varchar(1000),
	"album_decided_at" timestamp with time zone,
	"created_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "business_staff" ADD COLUMN "commission_rate" smallint DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE "appointment_requests" ADD CONSTRAINT "appointment_requests_business_id_businesses_id_fk" FOREIGN KEY ("business_id") REFERENCES "public"."businesses"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "appointment_requests" ADD CONSTRAINT "appointment_requests_reservation_id_reservations_id_fk" FOREIGN KEY ("reservation_id") REFERENCES "public"."reservations"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "appointment_requests" ADD CONSTRAINT "appointment_requests_handled_by_users_id_fk" FOREIGN KEY ("handled_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "photo_proof_items" ADD CONSTRAINT "photo_proof_items_proof_id_photo_proofs_id_fk" FOREIGN KEY ("proof_id") REFERENCES "public"."photo_proofs"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "photo_proofs" ADD CONSTRAINT "photo_proofs_business_id_businesses_id_fk" FOREIGN KEY ("business_id") REFERENCES "public"."businesses"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "photo_proofs" ADD CONSTRAINT "photo_proofs_reservation_id_reservations_id_fk" FOREIGN KEY ("reservation_id") REFERENCES "public"."reservations"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "photo_proofs" ADD CONSTRAINT "photo_proofs_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "appointment_requests_business_idx" ON "appointment_requests" USING btree ("business_id","status","preferred_date");--> statement-breakpoint
CREATE INDEX "photo_proof_items_proof_idx" ON "photo_proof_items" USING btree ("proof_id","kind");--> statement-breakpoint
CREATE UNIQUE INDEX "photo_proofs_reservation_uq" ON "photo_proofs" USING btree ("reservation_id");--> statement-breakpoint
CREATE UNIQUE INDEX "photo_proofs_token_uq" ON "photo_proofs" USING btree ("token");--> statement-breakpoint
CREATE INDEX "photo_proofs_business_idx" ON "photo_proofs" USING btree ("business_id");--> statement-breakpoint
ALTER TABLE "appointment_requests" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "photo_proofs" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "photo_proof_items" ENABLE ROW LEVEL SECURITY;
