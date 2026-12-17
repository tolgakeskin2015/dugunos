ALTER TABLE "requests" ADD COLUMN "date_flex" varchar(16) DEFAULT 'exact' NOT NULL;--> statement-breakpoint
ALTER TABLE "tenders" ADD COLUMN "decline_reason" text;--> statement-breakpoint
ALTER TABLE "messages" ADD COLUMN "masked" boolean DEFAULT false NOT NULL;--> statement-breakpoint
CREATE UNIQUE INDEX "conversations_context_uq" ON "conversations" USING btree ("context_type","context_id","business_id") WHERE context_id is not null;