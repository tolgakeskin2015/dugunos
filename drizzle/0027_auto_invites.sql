ALTER TABLE "marketing_optouts" ADD COLUMN "iys_reported_at" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "vendor_invites" ADD COLUMN "iys_status" varchar(8);--> statement-breakpoint
ALTER TABLE "vendor_invites" ADD COLUMN "iys_checked_at" timestamp with time zone;