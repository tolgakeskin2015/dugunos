CREATE TABLE "directory_requests" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"request_id" uuid NOT NULL,
	"firm_id" uuid NOT NULL,
	"delivered_at" timestamp with time zone,
	"contacted_at" timestamp with time zone,
	"contact_note" varchar(300),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "vendor_invites" ADD COLUMN "directory_firm_id" uuid;--> statement-breakpoint
ALTER TABLE "directory_requests" ADD CONSTRAINT "directory_requests_request_id_requests_id_fk" FOREIGN KEY ("request_id") REFERENCES "public"."requests"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "directory_requests" ADD CONSTRAINT "directory_requests_firm_id_directory_firms_id_fk" FOREIGN KEY ("firm_id") REFERENCES "public"."directory_firms"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "directory_requests_uq" ON "directory_requests" USING btree ("request_id","firm_id");--> statement-breakpoint
CREATE INDEX "directory_requests_firm_idx" ON "directory_requests" USING btree ("firm_id");--> statement-breakpoint
ALTER TABLE "vendor_invites" ADD CONSTRAINT "vendor_invites_directory_firm_id_directory_firms_id_fk" FOREIGN KEY ("directory_firm_id") REFERENCES "public"."directory_firms"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "vendor_invites_directory_idx" ON "vendor_invites" USING btree ("directory_firm_id");--> statement-breakpoint
ALTER TABLE "directory_requests" ENABLE ROW LEVEL SECURITY;