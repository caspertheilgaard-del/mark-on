import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_sider_blocks_text_items_kind" AS ENUM('text', 'subheading', 'list');
  CREATE TYPE "public"."enum_sider_blocks_text_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_sider_blocks_text_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_sider_blocks_text_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__sider_v_blocks_text_items_kind" AS ENUM('text', 'subheading', 'list');
  CREATE TYPE "public"."enum__sider_v_blocks_text_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__sider_v_blocks_text_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__sider_v_blocks_text_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_gensek_blocks_text_items_kind" AS ENUM('text', 'subheading', 'list');
  CREATE TYPE "public"."enum_gensek_blocks_text_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_gensek_blocks_text_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_gensek_blocks_text_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__gensek_v_blocks_text_items_kind" AS ENUM('text', 'subheading', 'list');
  CREATE TYPE "public"."enum__gensek_v_blocks_text_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__gensek_v_blocks_text_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__gensek_v_blocks_text_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_skabeloner_blocks_text_items_kind" AS ENUM('text', 'subheading', 'list');
  CREATE TYPE "public"."enum_skabeloner_blocks_text_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_skabeloner_blocks_text_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_skabeloner_blocks_text_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_text_items_kind" AS ENUM('text', 'subheading', 'list');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_text_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_text_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_text_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TABLE "sider_blocks_text_items_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"linje" varchar
  );
  
  CREATE TABLE "sider_blocks_text_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kind" "enum_sider_blocks_text_items_kind" DEFAULT 'text',
  	"text" varchar
  );
  
  CREATE TABLE "sider_blocks_text_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_sider_blocks_text_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "sider_blocks_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_level" "enum_sider_blocks_text_heading_level",
  	"subheading_level" "enum_sider_blocks_text_subheading_level",
  	"block_name" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_text_items_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"linje" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_text_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kind" "enum__sider_v_blocks_text_items_kind" DEFAULT 'text',
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_text_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__sider_v_blocks_text_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_sider_v_blocks_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_level" "enum__sider_v_blocks_text_heading_level",
  	"subheading_level" "enum__sider_v_blocks_text_subheading_level",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "gensek_blocks_text_items_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"linje" varchar
  );
  
  CREATE TABLE "gensek_blocks_text_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kind" "enum_gensek_blocks_text_items_kind" DEFAULT 'text',
  	"text" varchar
  );
  
  CREATE TABLE "gensek_blocks_text_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_gensek_blocks_text_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "gensek_blocks_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_level" "enum_gensek_blocks_text_heading_level",
  	"subheading_level" "enum_gensek_blocks_text_subheading_level",
  	"block_name" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_text_items_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"linje" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_text_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kind" "enum__gensek_v_blocks_text_items_kind" DEFAULT 'text',
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_text_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__gensek_v_blocks_text_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_gensek_v_blocks_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_level" "enum__gensek_v_blocks_text_heading_level",
  	"subheading_level" "enum__gensek_v_blocks_text_subheading_level",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_text_items_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"linje" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_text_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kind" "enum_skabeloner_blocks_text_items_kind" DEFAULT 'text',
  	"text" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_text_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_skabeloner_blocks_text_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "skabeloner_blocks_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_level" "enum_skabeloner_blocks_text_heading_level",
  	"subheading_level" "enum_skabeloner_blocks_text_subheading_level",
  	"block_name" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_text_items_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"linje" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_text_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kind" "enum__skabeloner_v_blocks_text_items_kind" DEFAULT 'text',
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_text_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__skabeloner_v_blocks_text_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_skabeloner_v_blocks_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_level" "enum__skabeloner_v_blocks_text_heading_level",
  	"subheading_level" "enum__skabeloner_v_blocks_text_subheading_level",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "sider" ADD COLUMN "overside_id" integer;
  ALTER TABLE "sider" ADD COLUMN "auto_brodkrummer" boolean DEFAULT true;
  ALTER TABLE "sider" ADD COLUMN "flytte_log" varchar;
  ALTER TABLE "_sider_v" ADD COLUMN "version_overside_id" integer;
  ALTER TABLE "_sider_v" ADD COLUMN "version_auto_brodkrummer" boolean DEFAULT true;
  ALTER TABLE "_sider_v" ADD COLUMN "version_flytte_log" varchar;
  -- Eksisterende sider beholder deres brødkrummer: automatik kun for nye sider (og dem, importen sætter).
  UPDATE "sider" SET "auto_brodkrummer" = false;
  UPDATE "_sider_v" SET "version_auto_brodkrummer" = false;
  ALTER TABLE "sider_blocks_text_items_points" ADD CONSTRAINT "sider_blocks_text_items_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_text_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_text_items" ADD CONSTRAINT "sider_blocks_text_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_text_hide_on" ADD CONSTRAINT "sider_blocks_text_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."sider_blocks_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_text" ADD CONSTRAINT "sider_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_text_items_points" ADD CONSTRAINT "_sider_v_blocks_text_items_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_text_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_text_items" ADD CONSTRAINT "_sider_v_blocks_text_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_text_hide_on" ADD CONSTRAINT "_sider_v_blocks_text_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_sider_v_blocks_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_text" ADD CONSTRAINT "_sider_v_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_text_items_points" ADD CONSTRAINT "gensek_blocks_text_items_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_text_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_text_items" ADD CONSTRAINT "gensek_blocks_text_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_text_hide_on" ADD CONSTRAINT "gensek_blocks_text_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."gensek_blocks_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_text" ADD CONSTRAINT "gensek_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_text_items_points" ADD CONSTRAINT "_gensek_v_blocks_text_items_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_text_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_text_items" ADD CONSTRAINT "_gensek_v_blocks_text_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_text_hide_on" ADD CONSTRAINT "_gensek_v_blocks_text_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_gensek_v_blocks_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_text" ADD CONSTRAINT "_gensek_v_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_text_items_points" ADD CONSTRAINT "skabeloner_blocks_text_items_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_text_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_text_items" ADD CONSTRAINT "skabeloner_blocks_text_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_text_hide_on" ADD CONSTRAINT "skabeloner_blocks_text_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."skabeloner_blocks_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_text" ADD CONSTRAINT "skabeloner_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_text_items_points" ADD CONSTRAINT "_skabeloner_v_blocks_text_items_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_text_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_text_items" ADD CONSTRAINT "_skabeloner_v_blocks_text_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_text_hide_on" ADD CONSTRAINT "_skabeloner_v_blocks_text_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_skabeloner_v_blocks_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_text" ADD CONSTRAINT "_skabeloner_v_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "sider_blocks_text_items_points_order_idx" ON "sider_blocks_text_items_points" USING btree ("_order");
  CREATE INDEX "sider_blocks_text_items_points_parent_id_idx" ON "sider_blocks_text_items_points" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_text_items_order_idx" ON "sider_blocks_text_items" USING btree ("_order");
  CREATE INDEX "sider_blocks_text_items_parent_id_idx" ON "sider_blocks_text_items" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_text_hide_on_order_idx" ON "sider_blocks_text_hide_on" USING btree ("order");
  CREATE INDEX "sider_blocks_text_hide_on_parent_idx" ON "sider_blocks_text_hide_on" USING btree ("parent_id");
  CREATE INDEX "sider_blocks_text_order_idx" ON "sider_blocks_text" USING btree ("_order");
  CREATE INDEX "sider_blocks_text_parent_id_idx" ON "sider_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_text_path_idx" ON "sider_blocks_text" USING btree ("_path");
  CREATE INDEX "_sider_v_blocks_text_items_points_order_idx" ON "_sider_v_blocks_text_items_points" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_text_items_points_parent_id_idx" ON "_sider_v_blocks_text_items_points" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_text_items_order_idx" ON "_sider_v_blocks_text_items" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_text_items_parent_id_idx" ON "_sider_v_blocks_text_items" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_text_hide_on_order_idx" ON "_sider_v_blocks_text_hide_on" USING btree ("order");
  CREATE INDEX "_sider_v_blocks_text_hide_on_parent_idx" ON "_sider_v_blocks_text_hide_on" USING btree ("parent_id");
  CREATE INDEX "_sider_v_blocks_text_order_idx" ON "_sider_v_blocks_text" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_text_parent_id_idx" ON "_sider_v_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_text_path_idx" ON "_sider_v_blocks_text" USING btree ("_path");
  CREATE INDEX "gensek_blocks_text_items_points_order_idx" ON "gensek_blocks_text_items_points" USING btree ("_order");
  CREATE INDEX "gensek_blocks_text_items_points_parent_id_idx" ON "gensek_blocks_text_items_points" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_text_items_order_idx" ON "gensek_blocks_text_items" USING btree ("_order");
  CREATE INDEX "gensek_blocks_text_items_parent_id_idx" ON "gensek_blocks_text_items" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_text_hide_on_order_idx" ON "gensek_blocks_text_hide_on" USING btree ("order");
  CREATE INDEX "gensek_blocks_text_hide_on_parent_idx" ON "gensek_blocks_text_hide_on" USING btree ("parent_id");
  CREATE INDEX "gensek_blocks_text_order_idx" ON "gensek_blocks_text" USING btree ("_order");
  CREATE INDEX "gensek_blocks_text_parent_id_idx" ON "gensek_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_text_path_idx" ON "gensek_blocks_text" USING btree ("_path");
  CREATE INDEX "_gensek_v_blocks_text_items_points_order_idx" ON "_gensek_v_blocks_text_items_points" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_text_items_points_parent_id_idx" ON "_gensek_v_blocks_text_items_points" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_text_items_order_idx" ON "_gensek_v_blocks_text_items" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_text_items_parent_id_idx" ON "_gensek_v_blocks_text_items" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_text_hide_on_order_idx" ON "_gensek_v_blocks_text_hide_on" USING btree ("order");
  CREATE INDEX "_gensek_v_blocks_text_hide_on_parent_idx" ON "_gensek_v_blocks_text_hide_on" USING btree ("parent_id");
  CREATE INDEX "_gensek_v_blocks_text_order_idx" ON "_gensek_v_blocks_text" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_text_parent_id_idx" ON "_gensek_v_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_text_path_idx" ON "_gensek_v_blocks_text" USING btree ("_path");
  CREATE INDEX "skabeloner_blocks_text_items_points_order_idx" ON "skabeloner_blocks_text_items_points" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_text_items_points_parent_id_idx" ON "skabeloner_blocks_text_items_points" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_text_items_order_idx" ON "skabeloner_blocks_text_items" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_text_items_parent_id_idx" ON "skabeloner_blocks_text_items" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_text_hide_on_order_idx" ON "skabeloner_blocks_text_hide_on" USING btree ("order");
  CREATE INDEX "skabeloner_blocks_text_hide_on_parent_idx" ON "skabeloner_blocks_text_hide_on" USING btree ("parent_id");
  CREATE INDEX "skabeloner_blocks_text_order_idx" ON "skabeloner_blocks_text" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_text_parent_id_idx" ON "skabeloner_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_text_path_idx" ON "skabeloner_blocks_text" USING btree ("_path");
  CREATE INDEX "_skabeloner_v_blocks_text_items_points_order_idx" ON "_skabeloner_v_blocks_text_items_points" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_text_items_points_parent_id_idx" ON "_skabeloner_v_blocks_text_items_points" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_text_items_order_idx" ON "_skabeloner_v_blocks_text_items" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_text_items_parent_id_idx" ON "_skabeloner_v_blocks_text_items" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_text_hide_on_order_idx" ON "_skabeloner_v_blocks_text_hide_on" USING btree ("order");
  CREATE INDEX "_skabeloner_v_blocks_text_hide_on_parent_idx" ON "_skabeloner_v_blocks_text_hide_on" USING btree ("parent_id");
  CREATE INDEX "_skabeloner_v_blocks_text_order_idx" ON "_skabeloner_v_blocks_text" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_text_parent_id_idx" ON "_skabeloner_v_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_text_path_idx" ON "_skabeloner_v_blocks_text" USING btree ("_path");
  ALTER TABLE "sider" ADD CONSTRAINT "sider_overside_id_sider_id_fk" FOREIGN KEY ("overside_id") REFERENCES "public"."sider"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_sider_v" ADD CONSTRAINT "_sider_v_version_overside_id_sider_id_fk" FOREIGN KEY ("version_overside_id") REFERENCES "public"."sider"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "sider_overside_idx" ON "sider" USING btree ("overside_id");
  CREATE INDEX "_sider_v_version_version_overside_idx" ON "_sider_v" USING btree ("version_overside_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "sider_blocks_text_items_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sider_blocks_text_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sider_blocks_text_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sider_blocks_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sider_v_blocks_text_items_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sider_v_blocks_text_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sider_v_blocks_text_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sider_v_blocks_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_text_items_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_text_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_text_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_text_items_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_text_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_text_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_text_items_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_text_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_text_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_text_items_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_text_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_text_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_text" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "sider_blocks_text_items_points" CASCADE;
  DROP TABLE "sider_blocks_text_items" CASCADE;
  DROP TABLE "sider_blocks_text_hide_on" CASCADE;
  DROP TABLE "sider_blocks_text" CASCADE;
  DROP TABLE "_sider_v_blocks_text_items_points" CASCADE;
  DROP TABLE "_sider_v_blocks_text_items" CASCADE;
  DROP TABLE "_sider_v_blocks_text_hide_on" CASCADE;
  DROP TABLE "_sider_v_blocks_text" CASCADE;
  DROP TABLE "gensek_blocks_text_items_points" CASCADE;
  DROP TABLE "gensek_blocks_text_items" CASCADE;
  DROP TABLE "gensek_blocks_text_hide_on" CASCADE;
  DROP TABLE "gensek_blocks_text" CASCADE;
  DROP TABLE "_gensek_v_blocks_text_items_points" CASCADE;
  DROP TABLE "_gensek_v_blocks_text_items" CASCADE;
  DROP TABLE "_gensek_v_blocks_text_hide_on" CASCADE;
  DROP TABLE "_gensek_v_blocks_text" CASCADE;
  DROP TABLE "skabeloner_blocks_text_items_points" CASCADE;
  DROP TABLE "skabeloner_blocks_text_items" CASCADE;
  DROP TABLE "skabeloner_blocks_text_hide_on" CASCADE;
  DROP TABLE "skabeloner_blocks_text" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_text_items_points" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_text_items" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_text_hide_on" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_text" CASCADE;
  ALTER TABLE "sider" DROP CONSTRAINT IF EXISTS "sider_overside_id_sider_id_fk";
  
  ALTER TABLE "_sider_v" DROP CONSTRAINT IF EXISTS "_sider_v_version_overside_id_sider_id_fk";
  
  DROP INDEX IF EXISTS "sider_overside_idx";
  DROP INDEX IF EXISTS "_sider_v_version_version_overside_idx";
  ALTER TABLE "sider" DROP COLUMN "overside_id";
  ALTER TABLE "sider" DROP COLUMN "auto_brodkrummer";
  ALTER TABLE "sider" DROP COLUMN "flytte_log";
  ALTER TABLE "_sider_v" DROP COLUMN "version_overside_id";
  ALTER TABLE "_sider_v" DROP COLUMN "version_auto_brodkrummer";
  ALTER TABLE "_sider_v" DROP COLUMN "version_flytte_log";
  DROP TYPE "public"."enum_sider_blocks_text_items_kind";
  DROP TYPE "public"."enum_sider_blocks_text_hide_on";
  DROP TYPE "public"."enum_sider_blocks_text_heading_level";
  DROP TYPE "public"."enum_sider_blocks_text_subheading_level";
  DROP TYPE "public"."enum__sider_v_blocks_text_items_kind";
  DROP TYPE "public"."enum__sider_v_blocks_text_hide_on";
  DROP TYPE "public"."enum__sider_v_blocks_text_heading_level";
  DROP TYPE "public"."enum__sider_v_blocks_text_subheading_level";
  DROP TYPE "public"."enum_gensek_blocks_text_items_kind";
  DROP TYPE "public"."enum_gensek_blocks_text_hide_on";
  DROP TYPE "public"."enum_gensek_blocks_text_heading_level";
  DROP TYPE "public"."enum_gensek_blocks_text_subheading_level";
  DROP TYPE "public"."enum__gensek_v_blocks_text_items_kind";
  DROP TYPE "public"."enum__gensek_v_blocks_text_hide_on";
  DROP TYPE "public"."enum__gensek_v_blocks_text_heading_level";
  DROP TYPE "public"."enum__gensek_v_blocks_text_subheading_level";
  DROP TYPE "public"."enum_skabeloner_blocks_text_items_kind";
  DROP TYPE "public"."enum_skabeloner_blocks_text_hide_on";
  DROP TYPE "public"."enum_skabeloner_blocks_text_heading_level";
  DROP TYPE "public"."enum_skabeloner_blocks_text_subheading_level";
  DROP TYPE "public"."enum__skabeloner_v_blocks_text_items_kind";
  DROP TYPE "public"."enum__skabeloner_v_blocks_text_hide_on";
  DROP TYPE "public"."enum__skabeloner_v_blocks_text_heading_level";
  DROP TYPE "public"."enum__skabeloner_v_blocks_text_subheading_level";`)
}
