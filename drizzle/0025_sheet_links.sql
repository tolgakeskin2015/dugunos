CREATE TABLE "sheet_links" (
	"reservation_id" uuid PRIMARY KEY NOT NULL,
	"business_id" uuid NOT NULL,
	"token" varchar(64) NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "sheet_links" ADD CONSTRAINT "sheet_links_reservation_id_reservations_id_fk" FOREIGN KEY ("reservation_id") REFERENCES "public"."reservations"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "sheet_links" ADD CONSTRAINT "sheet_links_business_id_businesses_id_fk" FOREIGN KEY ("business_id") REFERENCES "public"."businesses"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "sheet_links_token_uq" ON "sheet_links" USING btree ("token");--> statement-breakpoint
CREATE INDEX "sheet_links_business_idx" ON "sheet_links" USING btree ("business_id");--> statement-breakpoint
ALTER TABLE "sheet_links" ENABLE ROW LEVEL SECURITY;
