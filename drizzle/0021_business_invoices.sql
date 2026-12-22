CREATE TABLE "business_invoices" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"business_id" uuid NOT NULL,
	"reservation_id" uuid,
	"payment_id" uuid,
	"kind" varchar(16) DEFAULT 'invoice' NOT NULL,
	"number" varchar(40),
	"issued_on" date NOT NULL,
	"amount" bigint NOT NULL,
	"recorded_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "business_invoices" ADD CONSTRAINT "business_invoices_business_id_businesses_id_fk" FOREIGN KEY ("business_id") REFERENCES "public"."businesses"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "business_invoices" ADD CONSTRAINT "business_invoices_reservation_id_reservations_id_fk" FOREIGN KEY ("reservation_id") REFERENCES "public"."reservations"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "business_invoices" ADD CONSTRAINT "business_invoices_payment_id_payments_id_fk" FOREIGN KEY ("payment_id") REFERENCES "public"."payments"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "business_invoices" ADD CONSTRAINT "business_invoices_recorded_by_users_id_fk" FOREIGN KEY ("recorded_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "business_invoices_business_idx" ON "business_invoices" USING btree ("business_id","issued_on");--> statement-breakpoint
CREATE INDEX "business_invoices_reservation_idx" ON "business_invoices" USING btree ("reservation_id");--> statement-breakpoint
CREATE UNIQUE INDEX "business_invoices_payment_uq" ON "business_invoices" USING btree ("payment_id");--> statement-breakpoint
ALTER TABLE "business_invoices" ENABLE ROW LEVEL SECURITY;