import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_sider_blocks_hero_video_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_sider_blocks_hero_video_poster_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__sider_v_blocks_hero_video_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__sider_v_blocks_hero_video_poster_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_gensek_blocks_hero_video_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_gensek_blocks_hero_video_poster_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__gensek_v_blocks_hero_video_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__gensek_v_blocks_hero_video_poster_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_skabeloner_blocks_hero_video_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_skabeloner_blocks_hero_video_poster_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_hero_video_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_hero_video_poster_background" AS ENUM('sand', 'white');
  CREATE TABLE "sider_blocks_hero_video_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_sider_blocks_hero_video_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "sider_blocks_hero_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"video_id" integer,
  	"poster_src_id" integer,
  	"poster_alt" varchar,
  	"poster_placeholder" varchar,
  	"poster_background" "enum_sider_blocks_hero_video_poster_background" DEFAULT 'sand',
  	"poster_position" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_hero_video_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__sider_v_blocks_hero_video_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_sider_v_blocks_hero_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"video_id" integer,
  	"poster_src_id" integer,
  	"poster_alt" varchar,
  	"poster_placeholder" varchar,
  	"poster_background" "enum__sider_v_blocks_hero_video_poster_background" DEFAULT 'sand',
  	"poster_position" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "filer" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"titel" varchar NOT NULL,
  	"_objectkey" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric
  );
  
  CREATE TABLE "gensek_blocks_hero_video_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_gensek_blocks_hero_video_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "gensek_blocks_hero_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"video_id" integer,
  	"poster_src_id" integer,
  	"poster_alt" varchar,
  	"poster_placeholder" varchar,
  	"poster_background" "enum_gensek_blocks_hero_video_poster_background" DEFAULT 'sand',
  	"poster_position" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_hero_video_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__gensek_v_blocks_hero_video_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_gensek_v_blocks_hero_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"video_id" integer,
  	"poster_src_id" integer,
  	"poster_alt" varchar,
  	"poster_placeholder" varchar,
  	"poster_background" "enum__gensek_v_blocks_hero_video_poster_background" DEFAULT 'sand',
  	"poster_position" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_hero_video_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_skabeloner_blocks_hero_video_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "skabeloner_blocks_hero_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"video_id" integer,
  	"poster_src_id" integer,
  	"poster_alt" varchar,
  	"poster_placeholder" varchar,
  	"poster_background" "enum_skabeloner_blocks_hero_video_poster_background" DEFAULT 'sand',
  	"poster_position" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_hero_video_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__skabeloner_v_blocks_hero_video_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_skabeloner_v_blocks_hero_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"video_id" integer,
  	"poster_src_id" integer,
  	"poster_alt" varchar,
  	"poster_placeholder" varchar,
  	"poster_background" "enum__skabeloner_v_blocks_hero_video_poster_background" DEFAULT 'sand',
  	"poster_position" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "filer_id" integer;
  ALTER TABLE "sider_blocks_hero_video_hide_on" ADD CONSTRAINT "sider_blocks_hero_video_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."sider_blocks_hero_video"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_hero_video" ADD CONSTRAINT "sider_blocks_hero_video_video_id_filer_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."filer"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "sider_blocks_hero_video" ADD CONSTRAINT "sider_blocks_hero_video_poster_src_id_medier_id_fk" FOREIGN KEY ("poster_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "sider_blocks_hero_video" ADD CONSTRAINT "sider_blocks_hero_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_hero_video_hide_on" ADD CONSTRAINT "_sider_v_blocks_hero_video_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_sider_v_blocks_hero_video"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_hero_video" ADD CONSTRAINT "_sider_v_blocks_hero_video_video_id_filer_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."filer"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_hero_video" ADD CONSTRAINT "_sider_v_blocks_hero_video_poster_src_id_medier_id_fk" FOREIGN KEY ("poster_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_hero_video" ADD CONSTRAINT "_sider_v_blocks_hero_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_hero_video_hide_on" ADD CONSTRAINT "gensek_blocks_hero_video_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."gensek_blocks_hero_video"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_hero_video" ADD CONSTRAINT "gensek_blocks_hero_video_video_id_filer_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."filer"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "gensek_blocks_hero_video" ADD CONSTRAINT "gensek_blocks_hero_video_poster_src_id_medier_id_fk" FOREIGN KEY ("poster_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "gensek_blocks_hero_video" ADD CONSTRAINT "gensek_blocks_hero_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_hero_video_hide_on" ADD CONSTRAINT "_gensek_v_blocks_hero_video_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_gensek_v_blocks_hero_video"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_hero_video" ADD CONSTRAINT "_gensek_v_blocks_hero_video_video_id_filer_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."filer"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_hero_video" ADD CONSTRAINT "_gensek_v_blocks_hero_video_poster_src_id_medier_id_fk" FOREIGN KEY ("poster_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_hero_video" ADD CONSTRAINT "_gensek_v_blocks_hero_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_hero_video_hide_on" ADD CONSTRAINT "skabeloner_blocks_hero_video_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."skabeloner_blocks_hero_video"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_hero_video" ADD CONSTRAINT "skabeloner_blocks_hero_video_video_id_filer_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."filer"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_hero_video" ADD CONSTRAINT "skabeloner_blocks_hero_video_poster_src_id_medier_id_fk" FOREIGN KEY ("poster_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_hero_video" ADD CONSTRAINT "skabeloner_blocks_hero_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_hero_video_hide_on" ADD CONSTRAINT "_skabeloner_v_blocks_hero_video_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_skabeloner_v_blocks_hero_video"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_hero_video" ADD CONSTRAINT "_skabeloner_v_blocks_hero_video_video_id_filer_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."filer"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_hero_video" ADD CONSTRAINT "_skabeloner_v_blocks_hero_video_poster_src_id_medier_id_fk" FOREIGN KEY ("poster_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_hero_video" ADD CONSTRAINT "_skabeloner_v_blocks_hero_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "sider_blocks_hero_video_hide_on_order_idx" ON "sider_blocks_hero_video_hide_on" USING btree ("order");
  CREATE INDEX "sider_blocks_hero_video_hide_on_parent_idx" ON "sider_blocks_hero_video_hide_on" USING btree ("parent_id");
  CREATE INDEX "sider_blocks_hero_video_order_idx" ON "sider_blocks_hero_video" USING btree ("_order");
  CREATE INDEX "sider_blocks_hero_video_parent_id_idx" ON "sider_blocks_hero_video" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_hero_video_path_idx" ON "sider_blocks_hero_video" USING btree ("_path");
  CREATE INDEX "sider_blocks_hero_video_video_idx" ON "sider_blocks_hero_video" USING btree ("video_id");
  CREATE INDEX "sider_blocks_hero_video_poster_poster_src_idx" ON "sider_blocks_hero_video" USING btree ("poster_src_id");
  CREATE INDEX "_sider_v_blocks_hero_video_hide_on_order_idx" ON "_sider_v_blocks_hero_video_hide_on" USING btree ("order");
  CREATE INDEX "_sider_v_blocks_hero_video_hide_on_parent_idx" ON "_sider_v_blocks_hero_video_hide_on" USING btree ("parent_id");
  CREATE INDEX "_sider_v_blocks_hero_video_order_idx" ON "_sider_v_blocks_hero_video" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_hero_video_parent_id_idx" ON "_sider_v_blocks_hero_video" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_hero_video_path_idx" ON "_sider_v_blocks_hero_video" USING btree ("_path");
  CREATE INDEX "_sider_v_blocks_hero_video_video_idx" ON "_sider_v_blocks_hero_video" USING btree ("video_id");
  CREATE INDEX "_sider_v_blocks_hero_video_poster_poster_src_idx" ON "_sider_v_blocks_hero_video" USING btree ("poster_src_id");
  CREATE INDEX "filer_updated_at_idx" ON "filer" USING btree ("updated_at");
  CREATE INDEX "filer_created_at_idx" ON "filer" USING btree ("created_at");
  CREATE UNIQUE INDEX "filer_filename_idx" ON "filer" USING btree ("filename");
  CREATE INDEX "gensek_blocks_hero_video_hide_on_order_idx" ON "gensek_blocks_hero_video_hide_on" USING btree ("order");
  CREATE INDEX "gensek_blocks_hero_video_hide_on_parent_idx" ON "gensek_blocks_hero_video_hide_on" USING btree ("parent_id");
  CREATE INDEX "gensek_blocks_hero_video_order_idx" ON "gensek_blocks_hero_video" USING btree ("_order");
  CREATE INDEX "gensek_blocks_hero_video_parent_id_idx" ON "gensek_blocks_hero_video" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_hero_video_path_idx" ON "gensek_blocks_hero_video" USING btree ("_path");
  CREATE INDEX "gensek_blocks_hero_video_video_idx" ON "gensek_blocks_hero_video" USING btree ("video_id");
  CREATE INDEX "gensek_blocks_hero_video_poster_poster_src_idx" ON "gensek_blocks_hero_video" USING btree ("poster_src_id");
  CREATE INDEX "_gensek_v_blocks_hero_video_hide_on_order_idx" ON "_gensek_v_blocks_hero_video_hide_on" USING btree ("order");
  CREATE INDEX "_gensek_v_blocks_hero_video_hide_on_parent_idx" ON "_gensek_v_blocks_hero_video_hide_on" USING btree ("parent_id");
  CREATE INDEX "_gensek_v_blocks_hero_video_order_idx" ON "_gensek_v_blocks_hero_video" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_hero_video_parent_id_idx" ON "_gensek_v_blocks_hero_video" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_hero_video_path_idx" ON "_gensek_v_blocks_hero_video" USING btree ("_path");
  CREATE INDEX "_gensek_v_blocks_hero_video_video_idx" ON "_gensek_v_blocks_hero_video" USING btree ("video_id");
  CREATE INDEX "_gensek_v_blocks_hero_video_poster_poster_src_idx" ON "_gensek_v_blocks_hero_video" USING btree ("poster_src_id");
  CREATE INDEX "skabeloner_blocks_hero_video_hide_on_order_idx" ON "skabeloner_blocks_hero_video_hide_on" USING btree ("order");
  CREATE INDEX "skabeloner_blocks_hero_video_hide_on_parent_idx" ON "skabeloner_blocks_hero_video_hide_on" USING btree ("parent_id");
  CREATE INDEX "skabeloner_blocks_hero_video_order_idx" ON "skabeloner_blocks_hero_video" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_hero_video_parent_id_idx" ON "skabeloner_blocks_hero_video" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_hero_video_path_idx" ON "skabeloner_blocks_hero_video" USING btree ("_path");
  CREATE INDEX "skabeloner_blocks_hero_video_video_idx" ON "skabeloner_blocks_hero_video" USING btree ("video_id");
  CREATE INDEX "skabeloner_blocks_hero_video_poster_poster_src_idx" ON "skabeloner_blocks_hero_video" USING btree ("poster_src_id");
  CREATE INDEX "_skabeloner_v_blocks_hero_video_hide_on_order_idx" ON "_skabeloner_v_blocks_hero_video_hide_on" USING btree ("order");
  CREATE INDEX "_skabeloner_v_blocks_hero_video_hide_on_parent_idx" ON "_skabeloner_v_blocks_hero_video_hide_on" USING btree ("parent_id");
  CREATE INDEX "_skabeloner_v_blocks_hero_video_order_idx" ON "_skabeloner_v_blocks_hero_video" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_hero_video_parent_id_idx" ON "_skabeloner_v_blocks_hero_video" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_hero_video_path_idx" ON "_skabeloner_v_blocks_hero_video" USING btree ("_path");
  CREATE INDEX "_skabeloner_v_blocks_hero_video_video_idx" ON "_skabeloner_v_blocks_hero_video" USING btree ("video_id");
  CREATE INDEX "_skabeloner_v_blocks_hero_video_poster_poster_src_idx" ON "_skabeloner_v_blocks_hero_video" USING btree ("poster_src_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_filer_fk" FOREIGN KEY ("filer_id") REFERENCES "public"."filer"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_filer_id_idx" ON "payload_locked_documents_rels" USING btree ("filer_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "sider_blocks_hero_video_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sider_blocks_hero_video" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sider_v_blocks_hero_video_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sider_v_blocks_hero_video" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "filer" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_hero_video_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_hero_video" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_hero_video_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_hero_video" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_hero_video_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_hero_video" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_hero_video_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_hero_video" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "sider_blocks_hero_video_hide_on" CASCADE;
  DROP TABLE "sider_blocks_hero_video" CASCADE;
  DROP TABLE "_sider_v_blocks_hero_video_hide_on" CASCADE;
  DROP TABLE "_sider_v_blocks_hero_video" CASCADE;
  DROP TABLE "filer" CASCADE;
  DROP TABLE "gensek_blocks_hero_video_hide_on" CASCADE;
  DROP TABLE "gensek_blocks_hero_video" CASCADE;
  DROP TABLE "_gensek_v_blocks_hero_video_hide_on" CASCADE;
  DROP TABLE "_gensek_v_blocks_hero_video" CASCADE;
  DROP TABLE "skabeloner_blocks_hero_video_hide_on" CASCADE;
  DROP TABLE "skabeloner_blocks_hero_video" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_hero_video_hide_on" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_hero_video" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_filer_fk";
  
  DROP INDEX IF EXISTS "payload_locked_documents_rels_filer_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "filer_id";
  DROP TYPE "public"."enum_sider_blocks_hero_video_hide_on";
  DROP TYPE "public"."enum_sider_blocks_hero_video_poster_background";
  DROP TYPE "public"."enum__sider_v_blocks_hero_video_hide_on";
  DROP TYPE "public"."enum__sider_v_blocks_hero_video_poster_background";
  DROP TYPE "public"."enum_gensek_blocks_hero_video_hide_on";
  DROP TYPE "public"."enum_gensek_blocks_hero_video_poster_background";
  DROP TYPE "public"."enum__gensek_v_blocks_hero_video_hide_on";
  DROP TYPE "public"."enum__gensek_v_blocks_hero_video_poster_background";
  DROP TYPE "public"."enum_skabeloner_blocks_hero_video_hide_on";
  DROP TYPE "public"."enum_skabeloner_blocks_hero_video_poster_background";
  DROP TYPE "public"."enum__skabeloner_v_blocks_hero_video_hide_on";
  DROP TYPE "public"."enum__skabeloner_v_blocks_hero_video_poster_background";`)
}
