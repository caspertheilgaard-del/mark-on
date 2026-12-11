import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_sider_blocks_product_variant" AS ENUM('standard', 'klassisk');
  CREATE TYPE "public"."enum__sider_v_blocks_product_variant" AS ENUM('standard', 'klassisk');
  CREATE TYPE "public"."enum_gensek_blocks_product_variant" AS ENUM('standard', 'klassisk');
  CREATE TYPE "public"."enum__gensek_v_blocks_product_variant" AS ENUM('standard', 'klassisk');
  CREATE TYPE "public"."enum_skabeloner_blocks_product_variant" AS ENUM('standard', 'klassisk');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_product_variant" AS ENUM('standard', 'klassisk');
  CREATE TABLE "sider_blocks_product_colors" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"hex" varchar
  );
  
  CREATE TABLE "sider_blocks_product_methods" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "sider_blocks_product_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "sider_blocks_product_specs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "sider_blocks_product_details_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"linje" varchar
  );
  
  CREATE TABLE "sider_blocks_product_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_product_colors" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"hex" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_product_methods" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_product_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_product_specs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_product_details_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"linje" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_product_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "gensek_blocks_product_colors" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"hex" varchar
  );
  
  CREATE TABLE "gensek_blocks_product_methods" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "gensek_blocks_product_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "gensek_blocks_product_specs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "gensek_blocks_product_details_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"linje" varchar
  );
  
  CREATE TABLE "gensek_blocks_product_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_product_colors" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"hex" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_product_methods" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_product_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_product_specs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_product_details_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"linje" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_product_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_product_colors" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"hex" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_product_methods" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_product_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_product_specs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_product_details_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"linje" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_product_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_product_colors" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"hex" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_product_methods" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_product_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_product_specs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_product_details_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"linje" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_product_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar
  );
  
  ALTER TABLE "sider_blocks_product" ADD COLUMN "variant" "enum_sider_blocks_product_variant" DEFAULT 'standard';
  ALTER TABLE "sider_blocks_product" ADD COLUMN "kicker" varchar;
  ALTER TABLE "sider_blocks_product" ADD COLUMN "methods_label" varchar;
  ALTER TABLE "sider_blocks_product" ADD COLUMN "details_heading" varchar;
  ALTER TABLE "_sider_v_blocks_product" ADD COLUMN "variant" "enum__sider_v_blocks_product_variant" DEFAULT 'standard';
  ALTER TABLE "_sider_v_blocks_product" ADD COLUMN "kicker" varchar;
  ALTER TABLE "_sider_v_blocks_product" ADD COLUMN "methods_label" varchar;
  ALTER TABLE "_sider_v_blocks_product" ADD COLUMN "details_heading" varchar;
  ALTER TABLE "gensek_blocks_product" ADD COLUMN "variant" "enum_gensek_blocks_product_variant" DEFAULT 'standard';
  ALTER TABLE "gensek_blocks_product" ADD COLUMN "kicker" varchar;
  ALTER TABLE "gensek_blocks_product" ADD COLUMN "methods_label" varchar;
  ALTER TABLE "gensek_blocks_product" ADD COLUMN "details_heading" varchar;
  ALTER TABLE "_gensek_v_blocks_product" ADD COLUMN "variant" "enum__gensek_v_blocks_product_variant" DEFAULT 'standard';
  ALTER TABLE "_gensek_v_blocks_product" ADD COLUMN "kicker" varchar;
  ALTER TABLE "_gensek_v_blocks_product" ADD COLUMN "methods_label" varchar;
  ALTER TABLE "_gensek_v_blocks_product" ADD COLUMN "details_heading" varchar;
  ALTER TABLE "skabeloner_blocks_product" ADD COLUMN "variant" "enum_skabeloner_blocks_product_variant" DEFAULT 'standard';
  ALTER TABLE "skabeloner_blocks_product" ADD COLUMN "kicker" varchar;
  ALTER TABLE "skabeloner_blocks_product" ADD COLUMN "methods_label" varchar;
  ALTER TABLE "skabeloner_blocks_product" ADD COLUMN "details_heading" varchar;
  ALTER TABLE "_skabeloner_v_blocks_product" ADD COLUMN "variant" "enum__skabeloner_v_blocks_product_variant" DEFAULT 'standard';
  ALTER TABLE "_skabeloner_v_blocks_product" ADD COLUMN "kicker" varchar;
  ALTER TABLE "_skabeloner_v_blocks_product" ADD COLUMN "methods_label" varchar;
  ALTER TABLE "_skabeloner_v_blocks_product" ADD COLUMN "details_heading" varchar;
  ALTER TABLE "sider_blocks_product_colors" ADD CONSTRAINT "sider_blocks_product_colors_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_product_methods" ADD CONSTRAINT "sider_blocks_product_methods_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_product_points" ADD CONSTRAINT "sider_blocks_product_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_product_specs" ADD CONSTRAINT "sider_blocks_product_specs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_product_details_body" ADD CONSTRAINT "sider_blocks_product_details_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_product_details"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_product_details" ADD CONSTRAINT "sider_blocks_product_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_product_colors" ADD CONSTRAINT "_sider_v_blocks_product_colors_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_product_methods" ADD CONSTRAINT "_sider_v_blocks_product_methods_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_product_points" ADD CONSTRAINT "_sider_v_blocks_product_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_product_specs" ADD CONSTRAINT "_sider_v_blocks_product_specs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_product_details_body" ADD CONSTRAINT "_sider_v_blocks_product_details_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_product_details"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_product_details" ADD CONSTRAINT "_sider_v_blocks_product_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_product_colors" ADD CONSTRAINT "gensek_blocks_product_colors_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_product_methods" ADD CONSTRAINT "gensek_blocks_product_methods_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_product_points" ADD CONSTRAINT "gensek_blocks_product_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_product_specs" ADD CONSTRAINT "gensek_blocks_product_specs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_product_details_body" ADD CONSTRAINT "gensek_blocks_product_details_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_product_details"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_product_details" ADD CONSTRAINT "gensek_blocks_product_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_product_colors" ADD CONSTRAINT "_gensek_v_blocks_product_colors_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_product_methods" ADD CONSTRAINT "_gensek_v_blocks_product_methods_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_product_points" ADD CONSTRAINT "_gensek_v_blocks_product_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_product_specs" ADD CONSTRAINT "_gensek_v_blocks_product_specs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_product_details_body" ADD CONSTRAINT "_gensek_v_blocks_product_details_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_product_details"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_product_details" ADD CONSTRAINT "_gensek_v_blocks_product_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_product_colors" ADD CONSTRAINT "skabeloner_blocks_product_colors_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_product_methods" ADD CONSTRAINT "skabeloner_blocks_product_methods_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_product_points" ADD CONSTRAINT "skabeloner_blocks_product_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_product_specs" ADD CONSTRAINT "skabeloner_blocks_product_specs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_product_details_body" ADD CONSTRAINT "skabeloner_blocks_product_details_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_product_details"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_product_details" ADD CONSTRAINT "skabeloner_blocks_product_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_product_colors" ADD CONSTRAINT "_skabeloner_v_blocks_product_colors_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_product_methods" ADD CONSTRAINT "_skabeloner_v_blocks_product_methods_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_product_points" ADD CONSTRAINT "_skabeloner_v_blocks_product_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_product_specs" ADD CONSTRAINT "_skabeloner_v_blocks_product_specs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_product_details_body" ADD CONSTRAINT "_skabeloner_v_blocks_product_details_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_product_details"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_product_details" ADD CONSTRAINT "_skabeloner_v_blocks_product_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "sider_blocks_product_colors_order_idx" ON "sider_blocks_product_colors" USING btree ("_order");
  CREATE INDEX "sider_blocks_product_colors_parent_id_idx" ON "sider_blocks_product_colors" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_product_methods_order_idx" ON "sider_blocks_product_methods" USING btree ("_order");
  CREATE INDEX "sider_blocks_product_methods_parent_id_idx" ON "sider_blocks_product_methods" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_product_points_order_idx" ON "sider_blocks_product_points" USING btree ("_order");
  CREATE INDEX "sider_blocks_product_points_parent_id_idx" ON "sider_blocks_product_points" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_product_specs_order_idx" ON "sider_blocks_product_specs" USING btree ("_order");
  CREATE INDEX "sider_blocks_product_specs_parent_id_idx" ON "sider_blocks_product_specs" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_product_details_body_order_idx" ON "sider_blocks_product_details_body" USING btree ("_order");
  CREATE INDEX "sider_blocks_product_details_body_parent_id_idx" ON "sider_blocks_product_details_body" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_product_details_order_idx" ON "sider_blocks_product_details" USING btree ("_order");
  CREATE INDEX "sider_blocks_product_details_parent_id_idx" ON "sider_blocks_product_details" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_product_colors_order_idx" ON "_sider_v_blocks_product_colors" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_product_colors_parent_id_idx" ON "_sider_v_blocks_product_colors" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_product_methods_order_idx" ON "_sider_v_blocks_product_methods" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_product_methods_parent_id_idx" ON "_sider_v_blocks_product_methods" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_product_points_order_idx" ON "_sider_v_blocks_product_points" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_product_points_parent_id_idx" ON "_sider_v_blocks_product_points" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_product_specs_order_idx" ON "_sider_v_blocks_product_specs" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_product_specs_parent_id_idx" ON "_sider_v_blocks_product_specs" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_product_details_body_order_idx" ON "_sider_v_blocks_product_details_body" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_product_details_body_parent_id_idx" ON "_sider_v_blocks_product_details_body" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_product_details_order_idx" ON "_sider_v_blocks_product_details" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_product_details_parent_id_idx" ON "_sider_v_blocks_product_details" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_product_colors_order_idx" ON "gensek_blocks_product_colors" USING btree ("_order");
  CREATE INDEX "gensek_blocks_product_colors_parent_id_idx" ON "gensek_blocks_product_colors" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_product_methods_order_idx" ON "gensek_blocks_product_methods" USING btree ("_order");
  CREATE INDEX "gensek_blocks_product_methods_parent_id_idx" ON "gensek_blocks_product_methods" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_product_points_order_idx" ON "gensek_blocks_product_points" USING btree ("_order");
  CREATE INDEX "gensek_blocks_product_points_parent_id_idx" ON "gensek_blocks_product_points" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_product_specs_order_idx" ON "gensek_blocks_product_specs" USING btree ("_order");
  CREATE INDEX "gensek_blocks_product_specs_parent_id_idx" ON "gensek_blocks_product_specs" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_product_details_body_order_idx" ON "gensek_blocks_product_details_body" USING btree ("_order");
  CREATE INDEX "gensek_blocks_product_details_body_parent_id_idx" ON "gensek_blocks_product_details_body" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_product_details_order_idx" ON "gensek_blocks_product_details" USING btree ("_order");
  CREATE INDEX "gensek_blocks_product_details_parent_id_idx" ON "gensek_blocks_product_details" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_product_colors_order_idx" ON "_gensek_v_blocks_product_colors" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_product_colors_parent_id_idx" ON "_gensek_v_blocks_product_colors" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_product_methods_order_idx" ON "_gensek_v_blocks_product_methods" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_product_methods_parent_id_idx" ON "_gensek_v_blocks_product_methods" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_product_points_order_idx" ON "_gensek_v_blocks_product_points" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_product_points_parent_id_idx" ON "_gensek_v_blocks_product_points" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_product_specs_order_idx" ON "_gensek_v_blocks_product_specs" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_product_specs_parent_id_idx" ON "_gensek_v_blocks_product_specs" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_product_details_body_order_idx" ON "_gensek_v_blocks_product_details_body" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_product_details_body_parent_id_idx" ON "_gensek_v_blocks_product_details_body" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_product_details_order_idx" ON "_gensek_v_blocks_product_details" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_product_details_parent_id_idx" ON "_gensek_v_blocks_product_details" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_product_colors_order_idx" ON "skabeloner_blocks_product_colors" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_product_colors_parent_id_idx" ON "skabeloner_blocks_product_colors" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_product_methods_order_idx" ON "skabeloner_blocks_product_methods" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_product_methods_parent_id_idx" ON "skabeloner_blocks_product_methods" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_product_points_order_idx" ON "skabeloner_blocks_product_points" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_product_points_parent_id_idx" ON "skabeloner_blocks_product_points" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_product_specs_order_idx" ON "skabeloner_blocks_product_specs" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_product_specs_parent_id_idx" ON "skabeloner_blocks_product_specs" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_product_details_body_order_idx" ON "skabeloner_blocks_product_details_body" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_product_details_body_parent_id_idx" ON "skabeloner_blocks_product_details_body" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_product_details_order_idx" ON "skabeloner_blocks_product_details" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_product_details_parent_id_idx" ON "skabeloner_blocks_product_details" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_product_colors_order_idx" ON "_skabeloner_v_blocks_product_colors" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_product_colors_parent_id_idx" ON "_skabeloner_v_blocks_product_colors" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_product_methods_order_idx" ON "_skabeloner_v_blocks_product_methods" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_product_methods_parent_id_idx" ON "_skabeloner_v_blocks_product_methods" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_product_points_order_idx" ON "_skabeloner_v_blocks_product_points" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_product_points_parent_id_idx" ON "_skabeloner_v_blocks_product_points" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_product_specs_order_idx" ON "_skabeloner_v_blocks_product_specs" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_product_specs_parent_id_idx" ON "_skabeloner_v_blocks_product_specs" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_product_details_body_order_idx" ON "_skabeloner_v_blocks_product_details_body" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_product_details_body_parent_id_idx" ON "_skabeloner_v_blocks_product_details_body" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_product_details_order_idx" ON "_skabeloner_v_blocks_product_details" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_product_details_parent_id_idx" ON "_skabeloner_v_blocks_product_details" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "sider_blocks_product_colors" CASCADE;
  DROP TABLE "sider_blocks_product_methods" CASCADE;
  DROP TABLE "sider_blocks_product_points" CASCADE;
  DROP TABLE "sider_blocks_product_specs" CASCADE;
  DROP TABLE "sider_blocks_product_details_body" CASCADE;
  DROP TABLE "sider_blocks_product_details" CASCADE;
  DROP TABLE "_sider_v_blocks_product_colors" CASCADE;
  DROP TABLE "_sider_v_blocks_product_methods" CASCADE;
  DROP TABLE "_sider_v_blocks_product_points" CASCADE;
  DROP TABLE "_sider_v_blocks_product_specs" CASCADE;
  DROP TABLE "_sider_v_blocks_product_details_body" CASCADE;
  DROP TABLE "_sider_v_blocks_product_details" CASCADE;
  DROP TABLE "gensek_blocks_product_colors" CASCADE;
  DROP TABLE "gensek_blocks_product_methods" CASCADE;
  DROP TABLE "gensek_blocks_product_points" CASCADE;
  DROP TABLE "gensek_blocks_product_specs" CASCADE;
  DROP TABLE "gensek_blocks_product_details_body" CASCADE;
  DROP TABLE "gensek_blocks_product_details" CASCADE;
  DROP TABLE "_gensek_v_blocks_product_colors" CASCADE;
  DROP TABLE "_gensek_v_blocks_product_methods" CASCADE;
  DROP TABLE "_gensek_v_blocks_product_points" CASCADE;
  DROP TABLE "_gensek_v_blocks_product_specs" CASCADE;
  DROP TABLE "_gensek_v_blocks_product_details_body" CASCADE;
  DROP TABLE "_gensek_v_blocks_product_details" CASCADE;
  DROP TABLE "skabeloner_blocks_product_colors" CASCADE;
  DROP TABLE "skabeloner_blocks_product_methods" CASCADE;
  DROP TABLE "skabeloner_blocks_product_points" CASCADE;
  DROP TABLE "skabeloner_blocks_product_specs" CASCADE;
  DROP TABLE "skabeloner_blocks_product_details_body" CASCADE;
  DROP TABLE "skabeloner_blocks_product_details" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_product_colors" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_product_methods" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_product_points" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_product_specs" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_product_details_body" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_product_details" CASCADE;
  ALTER TABLE "sider_blocks_product" DROP COLUMN "variant";
  ALTER TABLE "sider_blocks_product" DROP COLUMN "kicker";
  ALTER TABLE "sider_blocks_product" DROP COLUMN "methods_label";
  ALTER TABLE "sider_blocks_product" DROP COLUMN "details_heading";
  ALTER TABLE "_sider_v_blocks_product" DROP COLUMN "variant";
  ALTER TABLE "_sider_v_blocks_product" DROP COLUMN "kicker";
  ALTER TABLE "_sider_v_blocks_product" DROP COLUMN "methods_label";
  ALTER TABLE "_sider_v_blocks_product" DROP COLUMN "details_heading";
  ALTER TABLE "gensek_blocks_product" DROP COLUMN "variant";
  ALTER TABLE "gensek_blocks_product" DROP COLUMN "kicker";
  ALTER TABLE "gensek_blocks_product" DROP COLUMN "methods_label";
  ALTER TABLE "gensek_blocks_product" DROP COLUMN "details_heading";
  ALTER TABLE "_gensek_v_blocks_product" DROP COLUMN "variant";
  ALTER TABLE "_gensek_v_blocks_product" DROP COLUMN "kicker";
  ALTER TABLE "_gensek_v_blocks_product" DROP COLUMN "methods_label";
  ALTER TABLE "_gensek_v_blocks_product" DROP COLUMN "details_heading";
  ALTER TABLE "skabeloner_blocks_product" DROP COLUMN "variant";
  ALTER TABLE "skabeloner_blocks_product" DROP COLUMN "kicker";
  ALTER TABLE "skabeloner_blocks_product" DROP COLUMN "methods_label";
  ALTER TABLE "skabeloner_blocks_product" DROP COLUMN "details_heading";
  ALTER TABLE "_skabeloner_v_blocks_product" DROP COLUMN "variant";
  ALTER TABLE "_skabeloner_v_blocks_product" DROP COLUMN "kicker";
  ALTER TABLE "_skabeloner_v_blocks_product" DROP COLUMN "methods_label";
  ALTER TABLE "_skabeloner_v_blocks_product" DROP COLUMN "details_heading";
  DROP TYPE "public"."enum_sider_blocks_product_variant";
  DROP TYPE "public"."enum__sider_v_blocks_product_variant";
  DROP TYPE "public"."enum_gensek_blocks_product_variant";
  DROP TYPE "public"."enum__gensek_v_blocks_product_variant";
  DROP TYPE "public"."enum_skabeloner_blocks_product_variant";
  DROP TYPE "public"."enum__skabeloner_v_blocks_product_variant";`)
}
