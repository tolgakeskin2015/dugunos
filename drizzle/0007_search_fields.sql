ALTER TABLE "businesses" ADD COLUMN "price_from" bigint;--> statement-breakpoint
ALTER TABLE "businesses" ADD COLUMN "price_unit" varchar(16);--> statement-breakpoint
ALTER TABLE "businesses" ADD COLUMN "capacity" integer;