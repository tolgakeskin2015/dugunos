ALTER TABLE "packages" ADD COLUMN "kind" varchar(24);--> statement-breakpoint
ALTER TABLE "packages" ADD COLUMN "details" jsonb DEFAULT '{}'::jsonb NOT NULL;