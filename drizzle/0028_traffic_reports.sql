CREATE TABLE "daily_reports" (
	"day" date PRIMARY KEY NOT NULL,
	"data" jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "tracking_links" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"code" varchar(32) NOT NULL,
	"name" varchar(100) NOT NULL,
	"channel" varchar(16) NOT NULL,
	"medium" varchar(12) NOT NULL,
	"target" varchar(160) DEFAULT '/' NOT NULL,
	"spent" bigint DEFAULT 0 NOT NULL,
	"spent_at" timestamp with time zone,
	"archived_at" timestamp with time zone,
	"created_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "tracking_links_code_unique" UNIQUE("code")
);
--> statement-breakpoint
CREATE TABLE "traffic_daily" (
	"day" date NOT NULL,
	"source" varchar(40) NOT NULL,
	"medium" varchar(12) NOT NULL,
	"campaign" varchar(80) DEFAULT '' NOT NULL,
	"landing" varchar(160) DEFAULT '' NOT NULL,
	"visits" integer DEFAULT 0 NOT NULL,
	"couple_signups" integer DEFAULT 0 NOT NULL,
	"business_signups" integer DEFAULT 0 NOT NULL,
	CONSTRAINT "traffic_daily_day_source_medium_campaign_landing_pk" PRIMARY KEY("day","source","medium","campaign","landing")
);
--> statement-breakpoint
ALTER TABLE "tracking_links" ADD CONSTRAINT "tracking_links_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "traffic_daily_campaign_idx" ON "traffic_daily" USING btree ("campaign");--> statement-breakpoint
ALTER TABLE "traffic_daily" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "tracking_links" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "daily_reports" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
INSERT INTO "permissions" ("key", "description") VALUES ('admin.auto.view', 'Otomatik Yönetici: sabah özeti, ziyaret ve reklam takibi') ON CONFLICT DO NOTHING;--> statement-breakpoint
INSERT INTO "role_permissions" ("role_id", "permission_id") SELECT r."id", p."id" FROM "roles" r, "permissions" p WHERE r."key" = 'super_admin' AND p."key" = 'admin.auto.view' ON CONFLICT DO NOTHING;--> statement-breakpoint
INSERT INTO "tracking_links" ("code", "name", "channel", "medium", "target") VALUES
  ('instagram', 'Instagram profil bağlantısı', 'instagram', 'sosyal', '/'),
  ('tiktok', 'TikTok profil bağlantısı', 'tiktok', 'sosyal', '/'),
  ('youtube', 'YouTube kanal bağlantısı', 'youtube', 'sosyal', '/') ON CONFLICT DO NOTHING;--> statement-breakpoint
UPDATE "content_pages" SET "body" = "body" || E'\n\n## Ziyaret sayımı\nSiteye hangi kaynaktan (arama, sosyal medya, reklam bağlantısı gibi) kaç ziyaret geldiğini günlük toplam olarak sayarız. Bu sayım cihazınıza bir şey kaydetmez ve sizinle eşleştirilmez. Analitik çerezlere izin verirseniz geldiğiniz kaynak tarayıcınızda en fazla 30 gün hatırlanır.' WHERE "slug" = 'cerez-politikasi' AND "body" NOT LIKE '%## Ziyaret sayımı%';
