CREATE TABLE "accounting_connections" (
	"provider" varchar(16) PRIMARY KEY NOT NULL,
	"client_id" varchar(200) NOT NULL,
	"secret_enc" text NOT NULL,
	"token_enc" text,
	"token_at" timestamp with time zone,
	"company_id" varchar(32),
	"company_name" varchar(200),
	"status" varchar(12) DEFAULT 'waiting' NOT NULL,
	"last_error" text,
	"updated_by" uuid,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "company_customers" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"business_id" uuid,
	"kind" varchar(8) NOT NULL,
	"name" varchar(255) NOT NULL,
	"tax_number" varchar(11) NOT NULL,
	"tax_office" varchar(120),
	"email" varchar(320),
	"phone" varchar(32),
	"address" text NOT NULL,
	"city" varchar(80) NOT NULL,
	"district" varchar(80) NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "company_invoices" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"customer_id" uuid NOT NULL,
	"buyer" jsonb,
	"status" varchar(12) DEFAULT 'draft' NOT NULL,
	"issue_date" date NOT NULL,
	"due_date" date NOT NULL,
	"lines" jsonb NOT NULL,
	"net" bigint NOT NULL,
	"vat" bigint NOT NULL,
	"total" bigint NOT NULL,
	"note" varchar(500),
	"internet_sale" jsonb,
	"provider" varchar(16),
	"document_type" varchar(12),
	"number" varchar(40),
	"external_id" varchar(64),
	"external_doc_id" varchar(64),
	"job_id" varchar(128),
	"pending_step" varchar(12),
	"error" text,
	"attempts" integer DEFAULT 0 NOT NULL,
	"next_try_at" timestamp with time zone,
	"pdf_asset_id" uuid,
	"issued_at" timestamp with time zone,
	"issued_by" uuid,
	"created_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "company_invoices_total" CHECK ("company_invoices"."total" = "company_invoices"."net" + "company_invoices"."vat" and "company_invoices"."total" > 0)
);
--> statement-breakpoint
CREATE TABLE "company_ledger" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"direction" varchar(3) NOT NULL,
	"occurred_on" date NOT NULL,
	"title" varchar(160) NOT NULL,
	"category" varchar(24) NOT NULL,
	"counterparty" varchar(160),
	"amount" bigint NOT NULL,
	"vat_rate" smallint DEFAULT 0 NOT NULL,
	"vat_amount" bigint DEFAULT 0 NOT NULL,
	"method" varchar(12) NOT NULL,
	"document_no" varchar(40),
	"asset_id" uuid,
	"confirmed" boolean DEFAULT true NOT NULL,
	"invoice_id" uuid,
	"recurring_id" uuid,
	"created_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "company_ledger_amount" CHECK ("company_ledger"."amount" > 0 and "company_ledger"."vat_amount" >= 0 and "company_ledger"."vat_amount" < "company_ledger"."amount")
);
--> statement-breakpoint
CREATE TABLE "company_recurring" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"title" varchar(160) NOT NULL,
	"category" varchar(24) NOT NULL,
	"counterparty" varchar(160),
	"amount" bigint NOT NULL,
	"vat_rate" smallint DEFAULT 0 NOT NULL,
	"method" varchar(12) NOT NULL,
	"every_months" smallint NOT NULL,
	"day" smallint NOT NULL,
	"next_on" date NOT NULL,
	"active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "accounting_connections" ADD CONSTRAINT "accounting_connections_updated_by_users_id_fk" FOREIGN KEY ("updated_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "company_customers" ADD CONSTRAINT "company_customers_business_id_businesses_id_fk" FOREIGN KEY ("business_id") REFERENCES "public"."businesses"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "company_invoices" ADD CONSTRAINT "company_invoices_customer_id_company_customers_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."company_customers"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "company_invoices" ADD CONSTRAINT "company_invoices_pdf_asset_id_media_assets_id_fk" FOREIGN KEY ("pdf_asset_id") REFERENCES "public"."media_assets"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "company_invoices" ADD CONSTRAINT "company_invoices_issued_by_users_id_fk" FOREIGN KEY ("issued_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "company_invoices" ADD CONSTRAINT "company_invoices_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "company_ledger" ADD CONSTRAINT "company_ledger_asset_id_media_assets_id_fk" FOREIGN KEY ("asset_id") REFERENCES "public"."media_assets"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "company_ledger" ADD CONSTRAINT "company_ledger_invoice_id_company_invoices_id_fk" FOREIGN KEY ("invoice_id") REFERENCES "public"."company_invoices"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "company_ledger" ADD CONSTRAINT "company_ledger_recurring_id_company_recurring_id_fk" FOREIGN KEY ("recurring_id") REFERENCES "public"."company_recurring"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "company_ledger" ADD CONSTRAINT "company_ledger_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "company_customers_tax_uq" ON "company_customers" USING btree ("tax_number");--> statement-breakpoint
CREATE INDEX "company_invoices_status_idx" ON "company_invoices" USING btree ("status","next_try_at");--> statement-breakpoint
CREATE INDEX "company_invoices_date_idx" ON "company_invoices" USING btree ("issue_date");--> statement-breakpoint
CREATE INDEX "company_ledger_date_idx" ON "company_ledger" USING btree ("occurred_on");--> statement-breakpoint
CREATE INDEX "company_ledger_invoice_idx" ON "company_ledger" USING btree ("invoice_id");--> statement-breakpoint
CREATE UNIQUE INDEX "company_ledger_recurring_uq" ON "company_ledger" USING btree ("recurring_id","occurred_on");--> statement-breakpoint
ALTER TABLE "company_customers" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "company_invoices" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "company_recurring" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "company_ledger" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "accounting_connections" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
INSERT INTO "permissions" ("key", "description") VALUES ('admin.accounting.manage', 'Muhasebe ve fatura: şirketin gelir, gider ve faturaları') ON CONFLICT DO NOTHING;--> statement-breakpoint
INSERT INTO "role_permissions" ("role_id", "permission_id") SELECT r."id", p."id" FROM "roles" r, "permissions" p WHERE r."key" = 'super_admin' AND p."key" = 'admin.accounting.manage' ON CONFLICT DO NOTHING;
