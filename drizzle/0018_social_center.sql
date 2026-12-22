CREATE TABLE "social_accounts" (
	"platform" varchar(16) PRIMARY KEY NOT NULL,
	"display_name" varchar(200) NOT NULL,
	"external_id" varchar(128) NOT NULL,
	"profile_url" varchar(500),
	"token_enc" text NOT NULL,
	"status" varchar(16) DEFAULT 'connected' NOT NULL,
	"last_error" text,
	"connected_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "social_apps" (
	"provider" varchar(16) PRIMARY KEY NOT NULL,
	"client_id" varchar(200) NOT NULL,
	"secret_enc" text NOT NULL,
	"pending_enc" text,
	"updated_by" uuid,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "social_posts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"source_key" varchar(96),
	"title" varchar(160) NOT NULL,
	"kind" varchar(12) NOT NULL,
	"captions" jsonb NOT NULL,
	"media" jsonb NOT NULL,
	"platforms" text[] NOT NULL,
	"status" varchar(12) DEFAULT 'draft' NOT NULL,
	"ai_media" boolean DEFAULT true NOT NULL,
	"scheduled_at" timestamp with time zone,
	"approved_by" uuid,
	"approved_at" timestamp with time zone,
	"created_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "social_posts_source_key_unique" UNIQUE("source_key")
);
--> statement-breakpoint
CREATE TABLE "social_publications" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"post_id" uuid NOT NULL,
	"platform" varchar(16) NOT NULL,
	"status" varchar(12) DEFAULT 'planned' NOT NULL,
	"container_id" varchar(200),
	"external_id" varchar(200),
	"permalink" varchar(600),
	"error" text,
	"attempts" integer DEFAULT 0 NOT NULL,
	"next_try_at" timestamp with time zone DEFAULT now() NOT NULL,
	"reminded_at" timestamp with time zone,
	"published_at" timestamp with time zone,
	"metrics" jsonb,
	"metrics_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "social_accounts" ADD CONSTRAINT "social_accounts_connected_by_users_id_fk" FOREIGN KEY ("connected_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "social_apps" ADD CONSTRAINT "social_apps_updated_by_users_id_fk" FOREIGN KEY ("updated_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "social_posts" ADD CONSTRAINT "social_posts_approved_by_users_id_fk" FOREIGN KEY ("approved_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "social_posts" ADD CONSTRAINT "social_posts_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "social_publications" ADD CONSTRAINT "social_publications_post_id_social_posts_id_fk" FOREIGN KEY ("post_id") REFERENCES "public"."social_posts"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "social_posts_status_idx" ON "social_posts" USING btree ("status","scheduled_at");--> statement-breakpoint
CREATE UNIQUE INDEX "social_publications_post_platform" ON "social_publications" USING btree ("post_id","platform");--> statement-breakpoint
CREATE INDEX "social_publications_due_idx" ON "social_publications" USING btree ("status","next_try_at");--> statement-breakpoint
ALTER TABLE "social_accounts" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "social_apps" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "social_posts" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "social_publications" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
INSERT INTO "permissions" ("key", "description") VALUES ('admin.social.manage', 'Sosyal medya merkezi: içerik onayı, paylaşım ve hesap bağlantıları') ON CONFLICT DO NOTHING;--> statement-breakpoint
INSERT INTO "role_permissions" ("role_id", "permission_id") SELECT r."id", p."id" FROM "roles" r, "permissions" p WHERE r."key" IN ('super_admin', 'content_editor') AND p."key" = 'admin.social.manage' ON CONFLICT DO NOTHING;
