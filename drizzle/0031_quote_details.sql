ALTER TABLE "bids" ADD COLUMN "details" jsonb DEFAULT '{}'::jsonb NOT NULL;--> statement-breakpoint
ALTER TABLE "customer_quotes" ADD COLUMN "details" jsonb DEFAULT '{}'::jsonb NOT NULL;