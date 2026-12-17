-- Veri bütünlüğü kuralları (Drizzle şemasıyla ifade edilemeyenler)
CREATE EXTENSION IF NOT EXISTS btree_gist;
--> statement-breakpoint
-- Aynı kaynağın aynı zaman aralığında iki kez rezerve edilmesini engeller (kabul kriteri 17)
ALTER TABLE "reservations" ADD CONSTRAINT "reservations_no_overlap"
  EXCLUDE USING gist ("resource_id" WITH =, tstzrange("starts_at", "ends_at", '[)') WITH &&)
  WHERE ("resource_id" IS NOT NULL AND "status" IN ('pending', 'confirmed'));
--> statement-breakpoint
ALTER TABLE "reservations" ADD CONSTRAINT "reservations_time_chk" CHECK ("ends_at" > "starts_at");
--> statement-breakpoint
ALTER TABLE "availability" ADD CONSTRAINT "availability_time_chk" CHECK ("ends_at" > "starts_at");
--> statement-breakpoint
ALTER TABLE "users" ADD CONSTRAINT "users_email_lower_chk" CHECK ("email" = lower("email"));
--> statement-breakpoint
ALTER TABLE "reviews" ADD CONSTRAINT "reviews_rating_chk" CHECK ("rating" BETWEEN 1 AND 5);
--> statement-breakpoint
ALTER TABLE "payments" ADD CONSTRAINT "payments_amount_chk" CHECK ("amount" > 0);
--> statement-breakpoint
ALTER TABLE "expenses" ADD CONSTRAINT "expenses_amounts_chk" CHECK ("planned_amount" >= 0 AND coalesce("contract_amount", 0) >= 0 AND coalesce("deposit_amount", 0) >= 0);
--> statement-breakpoint
ALTER TABLE "budget_items" ADD CONSTRAINT "budget_items_amount_chk" CHECK ("allocated_amount" >= 0);
--> statement-breakpoint
ALTER TABLE "wedding_budgets" ADD CONSTRAINT "wedding_budgets_amount_chk" CHECK ("total_amount" >= 0);
--> statement-breakpoint
ALTER TABLE "businesses" ADD CONSTRAINT "businesses_tax_number_chk" CHECK ("tax_number" ~ '^[0-9]{10,11}$');
--> statement-breakpoint
ALTER TABLE "business_partnerships" ADD CONSTRAINT "business_partnerships_self_chk" CHECK ("requester_business_id" <> "partner_business_id");
--> statement-breakpoint
ALTER TABLE "packages" ADD CONSTRAINT "packages_owner_chk" CHECK (("owner_business_id" IS NOT NULL) <> ("couple_id" IS NOT NULL));
--> statement-breakpoint
-- Bir kullanıcı aynı anda yalnızca bir çiftin "partner"i olabilir
CREATE UNIQUE INDEX "couple_members_one_partnership_uq" ON "couple_members" ("user_id") WHERE "role" = 'partner';
--> statement-breakpoint
-- Bir çiftte en fazla iki partner (tetikleyici ile)
CREATE OR REPLACE FUNCTION couple_partner_limit() RETURNS trigger AS $$
BEGIN
  IF NEW.role = 'partner' AND (SELECT count(*) FROM couple_members WHERE couple_id = NEW.couple_id AND role = 'partner' AND id <> NEW.id) >= 2 THEN
    RAISE EXCEPTION 'Bir çift hesabında en fazla iki eş bulunabilir' USING ERRCODE = 'check_violation';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;
--> statement-breakpoint
CREATE TRIGGER couple_partner_limit_trg BEFORE INSERT OR UPDATE ON couple_members FOR EACH ROW EXECUTE FUNCTION couple_partner_limit();
--> statement-breakpoint
CREATE INDEX "businesses_name_search_idx" ON "businesses" USING gin (to_tsvector('simple', "display_name"));
