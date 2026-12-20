ALTER TYPE "public"."reservation_status" ADD VALUE 'awaiting_deposit';--> statement-breakpoint
ALTER TYPE "public"."reservation_status" ADD VALUE 'disputed';--> statement-breakpoint
CREATE TABLE "reservation_events" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"reservation_id" uuid NOT NULL,
	"actor_user_id" uuid,
	"actor_side" varchar(12) NOT NULL,
	"kind" varchar(16) NOT NULL,
	"from_status" varchar(20),
	"to_status" varchar(20),
	"note" text,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "reservations" ADD COLUMN "code" varchar(16) DEFAULT ('DOS-' || upper(substr(md5(gen_random_uuid()::text), 1, 8))) NOT NULL;--> statement-breakpoint
ALTER TABLE "reservations" ADD COLUMN "deposit_amount" bigint;--> statement-breakpoint
ALTER TABLE "reservations" ADD COLUMN "deposit_received_at" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "reservation_events" ADD CONSTRAINT "reservation_events_reservation_id_reservations_id_fk" FOREIGN KEY ("reservation_id") REFERENCES "public"."reservations"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "reservation_events" ADD CONSTRAINT "reservation_events_actor_user_id_users_id_fk" FOREIGN KEY ("actor_user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "reservation_events_res_idx" ON "reservation_events" USING btree ("reservation_id","created_at");--> statement-breakpoint
CREATE UNIQUE INDEX "reservations_code_uq" ON "reservations" USING btree ("code");
--> statement-breakpoint
-- Çakışma koruması artık iptal ve tamamlanan dışındaki tüm durumları kapsar (kapora bekleniyor, anlaşmazlık dahil).
-- Yeni enum değerleri aynı işlemde kullanılamadığı için koşul yalnızca mevcut değerlerle yazılır.
ALTER TABLE "reservations" DROP CONSTRAINT "reservations_no_overlap";
--> statement-breakpoint
ALTER TABLE "reservations" ADD CONSTRAINT "reservations_no_overlap"
  EXCLUDE USING gist ("resource_id" WITH =, tstzrange("starts_at", "ends_at", '[)') WITH &&)
  WHERE ("resource_id" IS NOT NULL AND "status" NOT IN ('cancelled', 'completed'));
--> statement-breakpoint
-- Mevcut rezervasyonlar için başlangıç geçmiş kaydı (veri silinmez)
INSERT INTO "reservation_events" ("reservation_id", "actor_user_id", "actor_side", "kind", "to_status", "note", "created_at")
SELECT "id", "created_by", 'system', 'created', "status"::text, 'Geçmiş kaydı başlatıldı', "created_at" FROM "reservations";
