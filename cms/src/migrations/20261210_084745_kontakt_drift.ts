import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_henvendelser_status" AS ENUM('ny', 'besvaret', 'afsluttet');
  CREATE TYPE "public"."enum_aktivitet_handling" AS ENUM('oprettet', 'aendret', 'kladde', 'udgivet', 'afpubliceret', 'flyttet', 'links', 'slettet', 'login');
  CREATE TYPE "public"."enum_payload_jobs_log_task_slug" AS ENUM('inline', 'flytning', 'schedulePublish');
  CREATE TYPE "public"."enum_payload_jobs_log_state" AS ENUM('failed', 'succeeded');
  CREATE TYPE "public"."enum_payload_jobs_task_slug" AS ENUM('inline', 'flytning', 'schedulePublish');
  CREATE TYPE "public"."enum_site_tracking_cmp" AS ENUM('ingen', 'cookiebot', 'cookieinformation');
  CREATE TYPE "public"."enum__site_v_version_tracking_cmp" AS ENUM('ingen', 'cookiebot', 'cookieinformation');
  CREATE TABLE "henvendelser" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"titel" varchar,
  	"status" "enum_henvendelser_status" DEFAULT 'ny' NOT NULL,
  	"modtaget" timestamp(3) with time zone,
  	"note" varchar,
  	"formular" varchar,
  	"navn" varchar,
  	"firma" varchar,
  	"mail" varchar,
  	"telefon" varchar,
  	"besked" varchar,
  	"oevrige" jsonb,
  	"side" varchar,
  	"netlify_id" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "aktivitet" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"beskrivelse" varchar,
  	"hvem" varchar,
  	"bruger_id" integer,
  	"handling" "enum_aktivitet_handling",
  	"samling" varchar,
  	"dokument" varchar,
  	"dokument_id" varchar,
  	"link" varchar,
  	"felter" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "totp_attempts" (
  	"id" varchar PRIMARY KEY NOT NULL,
  	"attempts" numeric DEFAULT 0 NOT NULL,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload_jobs_log" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"executed_at" timestamp(3) with time zone NOT NULL,
  	"completed_at" timestamp(3) with time zone NOT NULL,
  	"task_slug" "enum_payload_jobs_log_task_slug" NOT NULL,
  	"task_i_d" varchar NOT NULL,
  	"input" jsonb,
  	"output" jsonb,
  	"state" "enum_payload_jobs_log_state" NOT NULL,
  	"error" jsonb
  );
  
  CREATE TABLE "payload_jobs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"input" jsonb,
  	"completed_at" timestamp(3) with time zone,
  	"total_tried" numeric DEFAULT 0,
  	"has_error" boolean DEFAULT false,
  	"error" jsonb,
  	"task_slug" "enum_payload_jobs_task_slug",
  	"queue" varchar DEFAULT 'default',
  	"wait_until" timestamp(3) with time zone,
  	"processing" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "users" ADD COLUMN "totp_secret" varchar;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "henvendelser_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "aktivitet_id" integer;
  ALTER TABLE "site" ADD COLUMN "banner_aktiv" boolean DEFAULT false;
  ALTER TABLE "site" ADD COLUMN "banner_tekst" varchar;
  ALTER TABLE "site" ADD COLUMN "banner_link_label" varchar;
  ALTER TABLE "site" ADD COLUMN "banner_link_href" varchar;
  ALTER TABLE "site" ADD COLUMN "banner_start" timestamp(3) with time zone;
  ALTER TABLE "site" ADD COLUMN "banner_slut" timestamp(3) with time zone;
  ALTER TABLE "site" ADD COLUMN "tracking_gtm_id" varchar;
  ALTER TABLE "site" ADD COLUMN "tracking_cmp" "enum_site_tracking_cmp" DEFAULT 'ingen';
  ALTER TABLE "site" ADD COLUMN "tracking_cmp_id" varchar;
  ALTER TABLE "_site_v" ADD COLUMN "version_banner_aktiv" boolean DEFAULT false;
  ALTER TABLE "_site_v" ADD COLUMN "version_banner_tekst" varchar;
  ALTER TABLE "_site_v" ADD COLUMN "version_banner_link_label" varchar;
  ALTER TABLE "_site_v" ADD COLUMN "version_banner_link_href" varchar;
  ALTER TABLE "_site_v" ADD COLUMN "version_banner_start" timestamp(3) with time zone;
  ALTER TABLE "_site_v" ADD COLUMN "version_banner_slut" timestamp(3) with time zone;
  ALTER TABLE "_site_v" ADD COLUMN "version_tracking_gtm_id" varchar;
  ALTER TABLE "_site_v" ADD COLUMN "version_tracking_cmp" "enum__site_v_version_tracking_cmp" DEFAULT 'ingen';
  ALTER TABLE "_site_v" ADD COLUMN "version_tracking_cmp_id" varchar;
  ALTER TABLE "aktivitet" ADD CONSTRAINT "aktivitet_bruger_id_users_id_fk" FOREIGN KEY ("bruger_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_jobs_log" ADD CONSTRAINT "payload_jobs_log_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."payload_jobs"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "henvendelser_modtaget_idx" ON "henvendelser" USING btree ("modtaget");
  CREATE INDEX "henvendelser_netlify_id_idx" ON "henvendelser" USING btree ("netlify_id");
  CREATE INDEX "henvendelser_updated_at_idx" ON "henvendelser" USING btree ("updated_at");
  CREATE INDEX "henvendelser_created_at_idx" ON "henvendelser" USING btree ("created_at");
  CREATE INDEX "aktivitet_bruger_idx" ON "aktivitet" USING btree ("bruger_id");
  CREATE INDEX "aktivitet_handling_idx" ON "aktivitet" USING btree ("handling");
  CREATE INDEX "aktivitet_samling_idx" ON "aktivitet" USING btree ("samling");
  CREATE INDEX "aktivitet_updated_at_idx" ON "aktivitet" USING btree ("updated_at");
  CREATE INDEX "aktivitet_created_at_idx" ON "aktivitet" USING btree ("created_at");
  CREATE INDEX "payload_jobs_log_order_idx" ON "payload_jobs_log" USING btree ("_order");
  CREATE INDEX "payload_jobs_log_parent_id_idx" ON "payload_jobs_log" USING btree ("_parent_id");
  CREATE INDEX "payload_jobs_completed_at_idx" ON "payload_jobs" USING btree ("completed_at");
  CREATE INDEX "payload_jobs_total_tried_idx" ON "payload_jobs" USING btree ("total_tried");
  CREATE INDEX "payload_jobs_has_error_idx" ON "payload_jobs" USING btree ("has_error");
  CREATE INDEX "payload_jobs_task_slug_idx" ON "payload_jobs" USING btree ("task_slug");
  CREATE INDEX "payload_jobs_queue_idx" ON "payload_jobs" USING btree ("queue");
  CREATE INDEX "payload_jobs_wait_until_idx" ON "payload_jobs" USING btree ("wait_until");
  CREATE INDEX "payload_jobs_processing_idx" ON "payload_jobs" USING btree ("processing");
  CREATE INDEX "payload_jobs_updated_at_idx" ON "payload_jobs" USING btree ("updated_at");
  CREATE INDEX "payload_jobs_created_at_idx" ON "payload_jobs" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_henvendelser_fk" FOREIGN KEY ("henvendelser_id") REFERENCES "public"."henvendelser"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_aktivitet_fk" FOREIGN KEY ("aktivitet_id") REFERENCES "public"."aktivitet"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_henvendelser_id_idx" ON "payload_locked_documents_rels" USING btree ("henvendelser_id");
  CREATE INDEX "payload_locked_documents_rels_aktivitet_id_idx" ON "payload_locked_documents_rels" USING btree ("aktivitet_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "henvendelser" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "aktivitet" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "totp_attempts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload_jobs_log" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload_jobs" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "henvendelser" CASCADE;
  DROP TABLE "aktivitet" CASCADE;
  DROP TABLE "totp_attempts" CASCADE;
  DROP TABLE "payload_jobs_log" CASCADE;
  DROP TABLE "payload_jobs" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_henvendelser_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_aktivitet_fk";
  
  DROP INDEX IF EXISTS "payload_locked_documents_rels_henvendelser_id_idx";
  DROP INDEX IF EXISTS "payload_locked_documents_rels_aktivitet_id_idx";
  ALTER TABLE "users" DROP COLUMN "totp_secret";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "henvendelser_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "aktivitet_id";
  ALTER TABLE "site" DROP COLUMN "banner_aktiv";
  ALTER TABLE "site" DROP COLUMN "banner_tekst";
  ALTER TABLE "site" DROP COLUMN "banner_link_label";
  ALTER TABLE "site" DROP COLUMN "banner_link_href";
  ALTER TABLE "site" DROP COLUMN "banner_start";
  ALTER TABLE "site" DROP COLUMN "banner_slut";
  ALTER TABLE "site" DROP COLUMN "tracking_gtm_id";
  ALTER TABLE "site" DROP COLUMN "tracking_cmp";
  ALTER TABLE "site" DROP COLUMN "tracking_cmp_id";
  ALTER TABLE "_site_v" DROP COLUMN "version_banner_aktiv";
  ALTER TABLE "_site_v" DROP COLUMN "version_banner_tekst";
  ALTER TABLE "_site_v" DROP COLUMN "version_banner_link_label";
  ALTER TABLE "_site_v" DROP COLUMN "version_banner_link_href";
  ALTER TABLE "_site_v" DROP COLUMN "version_banner_start";
  ALTER TABLE "_site_v" DROP COLUMN "version_banner_slut";
  ALTER TABLE "_site_v" DROP COLUMN "version_tracking_gtm_id";
  ALTER TABLE "_site_v" DROP COLUMN "version_tracking_cmp";
  ALTER TABLE "_site_v" DROP COLUMN "version_tracking_cmp_id";
  DROP TYPE "public"."enum_henvendelser_status";
  DROP TYPE "public"."enum_aktivitet_handling";
  DROP TYPE "public"."enum_payload_jobs_log_task_slug";
  DROP TYPE "public"."enum_payload_jobs_log_state";
  DROP TYPE "public"."enum_payload_jobs_task_slug";
  DROP TYPE "public"."enum_site_tracking_cmp";
  DROP TYPE "public"."enum__site_v_version_tracking_cmp";`)
}
