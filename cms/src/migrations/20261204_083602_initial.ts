import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_sider_blocks_hero_image_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_sider_blocks_hero_collage_images_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_sider_blocks_hero_pair_items_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_sider_blocks_hero_pair_items_shape" AS ENUM('portrait', 'tall', 'circle');
  CREATE TYPE "public"."enum_sider_blocks_hero_pair_align" AS ENUM('start', 'end');
  CREATE TYPE "public"."enum_sider_blocks_hero_variant" AS ENUM('standard', 'large', 'front');
  CREATE TYPE "public"."enum_sider_blocks_cards_cards_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_sider_blocks_cards_gallery_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_sider_blocks_cards_variant" AS ENUM('boxes', 'images');
  CREATE TYPE "public"."enum_sider_blocks_tiles_tiles_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_sider_blocks_band_variant" AS ENUM('standard', 'large');
  CREATE TYPE "public"."enum_sider_blocks_categories_items_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_sider_blocks_categories_items_ratio" AS ENUM('portrait', 'tall');
  CREATE TYPE "public"."enum_sider_blocks_categories_items_pill" AS ENUM('top', 'bottom');
  CREATE TYPE "public"."enum_sider_blocks_cases_items_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_sider_blocks_cases_items_size" AS ENUM('large', 'small', 'wide');
  CREATE TYPE "public"."enum_sider_blocks_case_variant" AS ENUM('strip', 'banner');
  CREATE TYPE "public"."enum_sider_blocks_case_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_sider_blocks_case_list_items_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_sider_blocks_product_groups_items_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_sider_blocks_products_items_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_sider_blocks_team_members_photo_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_sider_blocks_info_gallery_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_sider_blocks_quote_form_channels_icon" AS ENUM('phone', 'mail');
  CREATE TYPE "public"."enum_sider_blocks_product_gallery_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_sider_blocks_product_gallery_shape" AS ENUM('square', 'circle');
  CREATE TYPE "public"."enum_sider_blocks_faq_variant" AS ENUM('standard', 'split');
  CREATE TYPE "public"."enum_sider_blocks_next_variant" AS ENUM('standard', 'large');
  CREATE TYPE "public"."enum_sider_blocks_carousel_items_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_sider_scale" AS ENUM('standard', 'large');
  CREATE TYPE "public"."enum_sider_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__sider_v_blocks_hero_image_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__sider_v_blocks_hero_collage_images_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__sider_v_blocks_hero_pair_items_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__sider_v_blocks_hero_pair_items_shape" AS ENUM('portrait', 'tall', 'circle');
  CREATE TYPE "public"."enum__sider_v_blocks_hero_pair_align" AS ENUM('start', 'end');
  CREATE TYPE "public"."enum__sider_v_blocks_hero_variant" AS ENUM('standard', 'large', 'front');
  CREATE TYPE "public"."enum__sider_v_blocks_cards_cards_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__sider_v_blocks_cards_gallery_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__sider_v_blocks_cards_variant" AS ENUM('boxes', 'images');
  CREATE TYPE "public"."enum__sider_v_blocks_tiles_tiles_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__sider_v_blocks_band_variant" AS ENUM('standard', 'large');
  CREATE TYPE "public"."enum__sider_v_blocks_categories_items_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__sider_v_blocks_categories_items_ratio" AS ENUM('portrait', 'tall');
  CREATE TYPE "public"."enum__sider_v_blocks_categories_items_pill" AS ENUM('top', 'bottom');
  CREATE TYPE "public"."enum__sider_v_blocks_cases_items_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__sider_v_blocks_cases_items_size" AS ENUM('large', 'small', 'wide');
  CREATE TYPE "public"."enum__sider_v_blocks_case_variant" AS ENUM('strip', 'banner');
  CREATE TYPE "public"."enum__sider_v_blocks_case_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__sider_v_blocks_case_list_items_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__sider_v_blocks_product_groups_items_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__sider_v_blocks_products_items_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__sider_v_blocks_team_members_photo_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__sider_v_blocks_info_gallery_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__sider_v_blocks_quote_form_channels_icon" AS ENUM('phone', 'mail');
  CREATE TYPE "public"."enum__sider_v_blocks_product_gallery_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__sider_v_blocks_product_gallery_shape" AS ENUM('square', 'circle');
  CREATE TYPE "public"."enum__sider_v_blocks_faq_variant" AS ENUM('standard', 'split');
  CREATE TYPE "public"."enum__sider_v_blocks_next_variant" AS ENUM('standard', 'large');
  CREATE TYPE "public"."enum__sider_v_blocks_carousel_items_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__sider_v_version_scale" AS ENUM('standard', 'large');
  CREATE TYPE "public"."enum__sider_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_users_rolle" AS ENUM('admin', 'redaktoer');
  CREATE TYPE "public"."enum_site_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__site_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "sider_breadcrumbs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "sider_blocks_hero_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"linje" varchar
  );
  
  CREATE TABLE "sider_blocks_hero_ctas" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "sider_blocks_hero_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "sider_blocks_hero_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum_sider_blocks_hero_image_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "sider_blocks_hero_swap_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"billede_id" integer
  );
  
  CREATE TABLE "sider_blocks_hero_swap" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"alt" varchar,
  	"background" varchar,
  	"interval" numeric DEFAULT 2,
  	"block_name" varchar
  );
  
  CREATE TABLE "sider_blocks_hero_collage_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"src_id" integer,
  	"alt" varchar,
  	"placeholder" varchar,
  	"background" "enum_sider_blocks_hero_collage_images_background" DEFAULT 'sand',
  	"position" varchar
  );
  
  CREATE TABLE "sider_blocks_hero_collage" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "sider_blocks_hero_pair_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum_sider_blocks_hero_pair_items_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"shape" "enum_sider_blocks_hero_pair_items_shape",
  	"grow" numeric DEFAULT 1,
  	"offset_top" numeric DEFAULT 0,
  	"offset_bottom" numeric DEFAULT 0,
  	"dot" boolean DEFAULT false,
  	"shadow" boolean DEFAULT false
  );
  
  CREATE TABLE "sider_blocks_hero_pair" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"align" "enum_sider_blocks_hero_pair_align" DEFAULT 'start',
  	"max_width" numeric,
  	"block_name" varchar
  );
  
  CREATE TABLE "sider_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "enum_sider_blocks_hero_variant" DEFAULT 'standard',
  	"eyebrow" varchar,
  	"heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "sider_blocks_cards_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"linje" varchar
  );
  
  CREATE TABLE "sider_blocks_cards_cards_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"linje" varchar
  );
  
  CREATE TABLE "sider_blocks_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum_sider_blocks_cards_cards_image_background" DEFAULT 'sand',
  	"image_position" varchar
  );
  
  CREATE TABLE "sider_blocks_cards_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"src_id" integer,
  	"alt" varchar,
  	"placeholder" varchar,
  	"background" "enum_sider_blocks_cards_gallery_background" DEFAULT 'sand',
  	"position" varchar,
  	"title" varchar,
  	"text" varchar,
  	"href" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "sider_blocks_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "enum_sider_blocks_cards_variant" DEFAULT 'boxes',
  	"heading" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "sider_blocks_tiles_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"linje" varchar
  );
  
  CREATE TABLE "sider_blocks_tiles_tiles_swap_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"billede_id" integer
  );
  
  CREATE TABLE "sider_blocks_tiles_tiles" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"href" varchar,
  	"link_label" varchar,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum_sider_blocks_tiles_tiles_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"swap_alt" varchar
  );
  
  CREATE TABLE "sider_blocks_tiles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "sider_blocks_band_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"linje" varchar
  );
  
  CREATE TABLE "sider_blocks_band_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kicker" varchar,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "sider_blocks_band_after" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"linje" varchar
  );
  
  CREATE TABLE "sider_blocks_band_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "sider_blocks_band" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "enum_sider_blocks_band_variant" DEFAULT 'standard',
  	"heading" varchar,
  	"lead" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "sider_blocks_categories_items_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "sider_blocks_categories_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"href" varchar,
  	"text" varchar,
  	"more" varchar,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum_sider_blocks_categories_items_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"ratio" "enum_sider_blocks_categories_items_ratio",
  	"offset" numeric DEFAULT 0,
  	"pill" "enum_sider_blocks_categories_items_pill" DEFAULT 'bottom'
  );
  
  CREATE TABLE "sider_blocks_categories_audiences" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kicker" varchar,
  	"title" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "sider_blocks_categories" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "sider_blocks_logos_names" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"linje" varchar
  );
  
  CREATE TABLE "sider_blocks_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "sider_blocks_cases_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"href" varchar,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum_sider_blocks_cases_items_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"size" "enum_sider_blocks_cases_items_size"
  );
  
  CREATE TABLE "sider_blocks_cases" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "sider_blocks_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"author" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "sider_blocks_case" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "enum_sider_blocks_case_variant" DEFAULT 'strip',
  	"kicker" varchar,
  	"title" varchar,
  	"href" varchar,
  	"link_label" varchar,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum_sider_blocks_case_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "sider_blocks_case_list_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"customer" varchar,
  	"result" varchar,
  	"hover_text" varchar,
  	"href" varchar,
  	"link_label" varchar DEFAULT 'Se casen',
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum_sider_blocks_case_list_items_image_background" DEFAULT 'sand',
  	"image_position" varchar
  );
  
  CREATE TABLE "sider_blocks_case_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "sider_blocks_features_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "sider_blocks_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "sider_blocks_product_groups_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"linje" varchar
  );
  
  CREATE TABLE "sider_blocks_product_groups_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum_sider_blocks_product_groups_items_image_background" DEFAULT 'sand',
  	"image_position" varchar
  );
  
  CREATE TABLE "sider_blocks_product_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "sider_blocks_products_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum_sider_blocks_products_items_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"title" varchar,
  	"text" varchar,
  	"meta" varchar
  );
  
  CREATE TABLE "sider_blocks_products" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "sider_blocks_split_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "sider_blocks_split" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "sider_blocks_values_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "sider_blocks_values" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"story_heading" varchar,
  	"story" varchar,
  	"process_heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "sider_blocks_team_members" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"photo_src_id" integer,
  	"photo_alt" varchar,
  	"photo_placeholder" varchar,
  	"photo_background" "enum_sider_blocks_team_members_photo_background" DEFAULT 'sand',
  	"photo_position" varchar,
  	"name" varchar,
  	"role" varchar,
  	"link_label" varchar,
  	"link_href" varchar
  );
  
  CREATE TABLE "sider_blocks_team" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "sider_blocks_staff" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "sider_blocks_info_cards_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "sider_blocks_info_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"extra" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar
  );
  
  CREATE TABLE "sider_blocks_info_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"src_id" integer,
  	"alt" varchar,
  	"placeholder" varchar,
  	"background" "enum_sider_blocks_info_gallery_background" DEFAULT 'sand',
  	"position" varchar
  );
  
  CREATE TABLE "sider_blocks_info" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "sider_blocks_quote_form_channels" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_sider_blocks_quote_form_channels_icon",
  	"label" varchar,
  	"value" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "sider_blocks_quote_form_needs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"checked" boolean DEFAULT false
  );
  
  CREATE TABLE "sider_blocks_quote_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"note" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "sider_blocks_locations_items_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"linje" varchar
  );
  
  CREATE TABLE "sider_blocks_locations_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"email" varchar
  );
  
  CREATE TABLE "sider_blocks_locations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"card_kicker" varchar,
  	"card_title" varchar,
  	"card_href" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "sider_blocks_product_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"src_id" integer,
  	"alt" varchar,
  	"placeholder" varchar,
  	"background" "enum_sider_blocks_product_gallery_background" DEFAULT 'sand',
  	"position" varchar,
  	"shape" "enum_sider_blocks_product_gallery_shape" DEFAULT 'square'
  );
  
  CREATE TABLE "sider_blocks_product_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "sider_blocks_product" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"form_heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "sider_blocks_faq_items_answer" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"linje" varchar
  );
  
  CREATE TABLE "sider_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar
  );
  
  CREATE TABLE "sider_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "enum_sider_blocks_faq_variant" DEFAULT 'standard',
  	"heading" varchar,
  	"intro" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"space_above" numeric,
  	"block_name" varchar
  );
  
  CREATE TABLE "sider_blocks_next_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"href" varchar,
  	"primary" boolean DEFAULT false
  );
  
  CREATE TABLE "sider_blocks_next" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "enum_sider_blocks_next_variant" DEFAULT 'standard',
  	"kicker" varchar DEFAULT 'Hvor vil du hen nu?',
  	"block_name" varchar
  );
  
  CREATE TABLE "sider_blocks_carousel_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"linje" varchar
  );
  
  CREATE TABLE "sider_blocks_carousel_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum_sider_blocks_carousel_items_image_background" DEFAULT 'sand',
  	"image_position" varchar
  );
  
  CREATE TABLE "sider_blocks_carousel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "sider" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"titel" varchar,
  	"url" varchar,
  	"slug" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"menu" varchar,
  	"scale" "enum_sider_scale" DEFAULT 'standard',
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_sider_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_sider_v_version_breadcrumbs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_hero_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"linje" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_hero_ctas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_hero_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_hero_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum__sider_v_blocks_hero_image_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_hero_swap_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"billede_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_hero_swap" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar,
  	"background" varchar,
  	"interval" numeric DEFAULT 2,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_hero_collage_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"src_id" integer,
  	"alt" varchar,
  	"placeholder" varchar,
  	"background" "enum__sider_v_blocks_hero_collage_images_background" DEFAULT 'sand',
  	"position" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_hero_collage" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_hero_pair_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum__sider_v_blocks_hero_pair_items_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"shape" "enum__sider_v_blocks_hero_pair_items_shape",
  	"grow" numeric DEFAULT 1,
  	"offset_top" numeric DEFAULT 0,
  	"offset_bottom" numeric DEFAULT 0,
  	"dot" boolean DEFAULT false,
  	"shadow" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_hero_pair" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"align" "enum__sider_v_blocks_hero_pair_align" DEFAULT 'start',
  	"max_width" numeric,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"variant" "enum__sider_v_blocks_hero_variant" DEFAULT 'standard',
  	"eyebrow" varchar,
  	"heading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_cards_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"linje" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_cards_cards_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"linje" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum__sider_v_blocks_cards_cards_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_cards_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"src_id" integer,
  	"alt" varchar,
  	"placeholder" varchar,
  	"background" "enum__sider_v_blocks_cards_gallery_background" DEFAULT 'sand',
  	"position" varchar,
  	"title" varchar,
  	"text" varchar,
  	"href" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"variant" "enum__sider_v_blocks_cards_variant" DEFAULT 'boxes',
  	"heading" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_tiles_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"linje" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_tiles_tiles_swap_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"billede_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_tiles_tiles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"href" varchar,
  	"link_label" varchar,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum__sider_v_blocks_tiles_tiles_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"swap_alt" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_tiles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_band_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"linje" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_band_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kicker" varchar,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_band_after" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"linje" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_band_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_band" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"variant" "enum__sider_v_blocks_band_variant" DEFAULT 'standard',
  	"heading" varchar,
  	"lead" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_categories_items_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_categories_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"href" varchar,
  	"text" varchar,
  	"more" varchar,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum__sider_v_blocks_categories_items_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"ratio" "enum__sider_v_blocks_categories_items_ratio",
  	"offset" numeric DEFAULT 0,
  	"pill" "enum__sider_v_blocks_categories_items_pill" DEFAULT 'bottom',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_categories_audiences" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kicker" varchar,
  	"title" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_categories" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_logos_names" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"linje" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_cases_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"href" varchar,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum__sider_v_blocks_cases_items_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"size" "enum__sider_v_blocks_cases_items_size",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_cases" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"author" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_case" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"variant" "enum__sider_v_blocks_case_variant" DEFAULT 'strip',
  	"kicker" varchar,
  	"title" varchar,
  	"href" varchar,
  	"link_label" varchar,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum__sider_v_blocks_case_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_case_list_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"customer" varchar,
  	"result" varchar,
  	"hover_text" varchar,
  	"href" varchar,
  	"link_label" varchar DEFAULT 'Se casen',
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum__sider_v_blocks_case_list_items_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_case_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_features_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_product_groups_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"linje" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_product_groups_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum__sider_v_blocks_product_groups_items_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_product_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_products_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum__sider_v_blocks_products_items_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"title" varchar,
  	"text" varchar,
  	"meta" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_products" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_split_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_split" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_values_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_values" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"story_heading" varchar,
  	"story" varchar,
  	"process_heading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_team_members" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"photo_src_id" integer,
  	"photo_alt" varchar,
  	"photo_placeholder" varchar,
  	"photo_background" "enum__sider_v_blocks_team_members_photo_background" DEFAULT 'sand',
  	"photo_position" varchar,
  	"name" varchar,
  	"role" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_team" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_staff" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_info_cards_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_info_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"extra" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_info_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"src_id" integer,
  	"alt" varchar,
  	"placeholder" varchar,
  	"background" "enum__sider_v_blocks_info_gallery_background" DEFAULT 'sand',
  	"position" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_info" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_quote_form_channels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum__sider_v_blocks_quote_form_channels_icon",
  	"label" varchar,
  	"value" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_quote_form_needs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"checked" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_quote_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"note" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_locations_items_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"linje" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_locations_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"email" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_locations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"card_kicker" varchar,
  	"card_title" varchar,
  	"card_href" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_product_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"src_id" integer,
  	"alt" varchar,
  	"placeholder" varchar,
  	"background" "enum__sider_v_blocks_product_gallery_background" DEFAULT 'sand',
  	"position" varchar,
  	"shape" "enum__sider_v_blocks_product_gallery_shape" DEFAULT 'square',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_product_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_product" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"form_heading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_faq_items_answer" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"linje" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"variant" "enum__sider_v_blocks_faq_variant" DEFAULT 'standard',
  	"heading" varchar,
  	"intro" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"space_above" numeric,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_next_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"href" varchar,
  	"primary" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_next" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"variant" "enum__sider_v_blocks_next_variant" DEFAULT 'standard',
  	"kicker" varchar DEFAULT 'Hvor vil du hen nu?',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_carousel_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"linje" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_carousel_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum__sider_v_blocks_carousel_items_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sider_v_blocks_carousel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_sider_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_titel" varchar,
  	"version_url" varchar,
  	"version_slug" varchar,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_menu" varchar,
  	"version_scale" "enum__sider_v_version_scale" DEFAULT 'standard',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__sider_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "medier" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"rolle" "enum_users_rolle" DEFAULT 'redaktoer' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"sider_id" integer,
  	"medier_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "site_menu_children" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "site_menu_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kicker" varchar,
  	"title" varchar,
  	"href" varchar,
  	"image_src_id" integer,
  	"image_alt" varchar
  );
  
  CREATE TABLE "site_menu" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"all_label" varchar,
  	"intro" varchar
  );
  
  CREATE TABLE "site_mega_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "site_locations_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"linje" varchar
  );
  
  CREATE TABLE "site_locations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"phone" varchar,
  	"email" varchar
  );
  
  CREATE TABLE "site_legal" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "site_staff_people" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"role" varchar,
  	"photo_src_id" integer,
  	"photo_alt" varchar,
  	"phone_label" varchar,
  	"phone_number" varchar,
  	"email" varchar
  );
  
  CREATE TABLE "site_staff" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar
  );
  
  CREATE TABLE "site" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"logo_id" integer,
  	"tagline" varchar,
  	"phone_label" varchar,
  	"phone_href" varchar,
  	"email" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"_status" "enum_site_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_site_v_version_menu_children" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_site_v_version_menu_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kicker" varchar,
  	"title" varchar,
  	"href" varchar,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_site_v_version_menu" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"all_label" varchar,
  	"intro" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_site_v_version_mega_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_site_v_version_locations_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"linje" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_site_v_version_locations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"phone" varchar,
  	"email" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_site_v_version_legal" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_site_v_version_staff_people" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"role" varchar,
  	"photo_src_id" integer,
  	"photo_alt" varchar,
  	"phone_label" varchar,
  	"phone_number" varchar,
  	"email" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_site_v_version_staff" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_site_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_logo_id" integer,
  	"version_tagline" varchar,
  	"version_phone_label" varchar,
  	"version_phone_href" varchar,
  	"version_email" varchar,
  	"version_cta_label" varchar,
  	"version_cta_href" varchar,
  	"version__status" "enum__site_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  ALTER TABLE "sider_breadcrumbs" ADD CONSTRAINT "sider_breadcrumbs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_hero_body" ADD CONSTRAINT "sider_blocks_hero_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_hero_ctas" ADD CONSTRAINT "sider_blocks_hero_ctas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_hero_stats" ADD CONSTRAINT "sider_blocks_hero_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_hero_image" ADD CONSTRAINT "sider_blocks_hero_image_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "sider_blocks_hero_image" ADD CONSTRAINT "sider_blocks_hero_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_hero_swap_images" ADD CONSTRAINT "sider_blocks_hero_swap_images_billede_id_medier_id_fk" FOREIGN KEY ("billede_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "sider_blocks_hero_swap_images" ADD CONSTRAINT "sider_blocks_hero_swap_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_hero_swap"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_hero_swap" ADD CONSTRAINT "sider_blocks_hero_swap_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_hero_collage_images" ADD CONSTRAINT "sider_blocks_hero_collage_images_src_id_medier_id_fk" FOREIGN KEY ("src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "sider_blocks_hero_collage_images" ADD CONSTRAINT "sider_blocks_hero_collage_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_hero_collage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_hero_collage" ADD CONSTRAINT "sider_blocks_hero_collage_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_hero_pair_items" ADD CONSTRAINT "sider_blocks_hero_pair_items_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "sider_blocks_hero_pair_items" ADD CONSTRAINT "sider_blocks_hero_pair_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_hero_pair"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_hero_pair" ADD CONSTRAINT "sider_blocks_hero_pair_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_hero" ADD CONSTRAINT "sider_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_cards_body" ADD CONSTRAINT "sider_blocks_cards_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_cards_cards_body" ADD CONSTRAINT "sider_blocks_cards_cards_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_cards_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_cards_cards" ADD CONSTRAINT "sider_blocks_cards_cards_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "sider_blocks_cards_cards" ADD CONSTRAINT "sider_blocks_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_cards_gallery" ADD CONSTRAINT "sider_blocks_cards_gallery_src_id_medier_id_fk" FOREIGN KEY ("src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "sider_blocks_cards_gallery" ADD CONSTRAINT "sider_blocks_cards_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_cards" ADD CONSTRAINT "sider_blocks_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_tiles_body" ADD CONSTRAINT "sider_blocks_tiles_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_tiles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_tiles_tiles_swap_images" ADD CONSTRAINT "sider_blocks_tiles_tiles_swap_images_billede_id_medier_id_fk" FOREIGN KEY ("billede_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "sider_blocks_tiles_tiles_swap_images" ADD CONSTRAINT "sider_blocks_tiles_tiles_swap_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_tiles_tiles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_tiles_tiles" ADD CONSTRAINT "sider_blocks_tiles_tiles_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "sider_blocks_tiles_tiles" ADD CONSTRAINT "sider_blocks_tiles_tiles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_tiles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_tiles" ADD CONSTRAINT "sider_blocks_tiles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_band_body" ADD CONSTRAINT "sider_blocks_band_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_band_steps" ADD CONSTRAINT "sider_blocks_band_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_band_after" ADD CONSTRAINT "sider_blocks_band_after_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_band_links" ADD CONSTRAINT "sider_blocks_band_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_band" ADD CONSTRAINT "sider_blocks_band_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_categories_items_links" ADD CONSTRAINT "sider_blocks_categories_items_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_categories_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_categories_items" ADD CONSTRAINT "sider_blocks_categories_items_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "sider_blocks_categories_items" ADD CONSTRAINT "sider_blocks_categories_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_categories_audiences" ADD CONSTRAINT "sider_blocks_categories_audiences_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_categories" ADD CONSTRAINT "sider_blocks_categories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_logos_names" ADD CONSTRAINT "sider_blocks_logos_names_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_logos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_logos" ADD CONSTRAINT "sider_blocks_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_cases_items" ADD CONSTRAINT "sider_blocks_cases_items_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "sider_blocks_cases_items" ADD CONSTRAINT "sider_blocks_cases_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_cases" ADD CONSTRAINT "sider_blocks_cases_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_quote" ADD CONSTRAINT "sider_blocks_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_case" ADD CONSTRAINT "sider_blocks_case_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "sider_blocks_case" ADD CONSTRAINT "sider_blocks_case_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_case_list_items" ADD CONSTRAINT "sider_blocks_case_list_items_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "sider_blocks_case_list_items" ADD CONSTRAINT "sider_blocks_case_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_case_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_case_list" ADD CONSTRAINT "sider_blocks_case_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_features_items" ADD CONSTRAINT "sider_blocks_features_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_features" ADD CONSTRAINT "sider_blocks_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_product_groups_body" ADD CONSTRAINT "sider_blocks_product_groups_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_product_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_product_groups_items" ADD CONSTRAINT "sider_blocks_product_groups_items_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "sider_blocks_product_groups_items" ADD CONSTRAINT "sider_blocks_product_groups_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_product_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_product_groups" ADD CONSTRAINT "sider_blocks_product_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_products_items" ADD CONSTRAINT "sider_blocks_products_items_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "sider_blocks_products_items" ADD CONSTRAINT "sider_blocks_products_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_products" ADD CONSTRAINT "sider_blocks_products_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_split_cards" ADD CONSTRAINT "sider_blocks_split_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_split"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_split" ADD CONSTRAINT "sider_blocks_split_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_values_steps" ADD CONSTRAINT "sider_blocks_values_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_values"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_values" ADD CONSTRAINT "sider_blocks_values_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_team_members" ADD CONSTRAINT "sider_blocks_team_members_photo_src_id_medier_id_fk" FOREIGN KEY ("photo_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "sider_blocks_team_members" ADD CONSTRAINT "sider_blocks_team_members_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_team" ADD CONSTRAINT "sider_blocks_team_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_staff" ADD CONSTRAINT "sider_blocks_staff_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_info_cards_links" ADD CONSTRAINT "sider_blocks_info_cards_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_info_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_info_cards" ADD CONSTRAINT "sider_blocks_info_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_info"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_info_gallery" ADD CONSTRAINT "sider_blocks_info_gallery_src_id_medier_id_fk" FOREIGN KEY ("src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "sider_blocks_info_gallery" ADD CONSTRAINT "sider_blocks_info_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_info"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_info" ADD CONSTRAINT "sider_blocks_info_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_quote_form_channels" ADD CONSTRAINT "sider_blocks_quote_form_channels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_quote_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_quote_form_needs" ADD CONSTRAINT "sider_blocks_quote_form_needs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_quote_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_quote_form" ADD CONSTRAINT "sider_blocks_quote_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_locations_items_lines" ADD CONSTRAINT "sider_blocks_locations_items_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_locations_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_locations_items" ADD CONSTRAINT "sider_blocks_locations_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_locations" ADD CONSTRAINT "sider_blocks_locations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_product_gallery" ADD CONSTRAINT "sider_blocks_product_gallery_src_id_medier_id_fk" FOREIGN KEY ("src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "sider_blocks_product_gallery" ADD CONSTRAINT "sider_blocks_product_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_product_facts" ADD CONSTRAINT "sider_blocks_product_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_product" ADD CONSTRAINT "sider_blocks_product_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_faq_items_answer" ADD CONSTRAINT "sider_blocks_faq_items_answer_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_faq_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_faq_items" ADD CONSTRAINT "sider_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_faq" ADD CONSTRAINT "sider_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_next_items" ADD CONSTRAINT "sider_blocks_next_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_next"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_next" ADD CONSTRAINT "sider_blocks_next_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_carousel_body" ADD CONSTRAINT "sider_blocks_carousel_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_carousel_items" ADD CONSTRAINT "sider_blocks_carousel_items_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "sider_blocks_carousel_items" ADD CONSTRAINT "sider_blocks_carousel_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider_blocks_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_carousel" ADD CONSTRAINT "sider_blocks_carousel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_version_breadcrumbs" ADD CONSTRAINT "_sider_v_version_breadcrumbs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_hero_body" ADD CONSTRAINT "_sider_v_blocks_hero_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_hero_ctas" ADD CONSTRAINT "_sider_v_blocks_hero_ctas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_hero_stats" ADD CONSTRAINT "_sider_v_blocks_hero_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_hero_image" ADD CONSTRAINT "_sider_v_blocks_hero_image_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_hero_image" ADD CONSTRAINT "_sider_v_blocks_hero_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_hero_swap_images" ADD CONSTRAINT "_sider_v_blocks_hero_swap_images_billede_id_medier_id_fk" FOREIGN KEY ("billede_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_hero_swap_images" ADD CONSTRAINT "_sider_v_blocks_hero_swap_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_hero_swap"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_hero_swap" ADD CONSTRAINT "_sider_v_blocks_hero_swap_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_hero_collage_images" ADD CONSTRAINT "_sider_v_blocks_hero_collage_images_src_id_medier_id_fk" FOREIGN KEY ("src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_hero_collage_images" ADD CONSTRAINT "_sider_v_blocks_hero_collage_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_hero_collage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_hero_collage" ADD CONSTRAINT "_sider_v_blocks_hero_collage_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_hero_pair_items" ADD CONSTRAINT "_sider_v_blocks_hero_pair_items_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_hero_pair_items" ADD CONSTRAINT "_sider_v_blocks_hero_pair_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_hero_pair"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_hero_pair" ADD CONSTRAINT "_sider_v_blocks_hero_pair_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_hero" ADD CONSTRAINT "_sider_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_cards_body" ADD CONSTRAINT "_sider_v_blocks_cards_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_cards_cards_body" ADD CONSTRAINT "_sider_v_blocks_cards_cards_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_cards_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_cards_cards" ADD CONSTRAINT "_sider_v_blocks_cards_cards_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_cards_cards" ADD CONSTRAINT "_sider_v_blocks_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_cards_gallery" ADD CONSTRAINT "_sider_v_blocks_cards_gallery_src_id_medier_id_fk" FOREIGN KEY ("src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_cards_gallery" ADD CONSTRAINT "_sider_v_blocks_cards_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_cards" ADD CONSTRAINT "_sider_v_blocks_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_tiles_body" ADD CONSTRAINT "_sider_v_blocks_tiles_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_tiles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_tiles_tiles_swap_images" ADD CONSTRAINT "_sider_v_blocks_tiles_tiles_swap_images_billede_id_medier_id_fk" FOREIGN KEY ("billede_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_tiles_tiles_swap_images" ADD CONSTRAINT "_sider_v_blocks_tiles_tiles_swap_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_tiles_tiles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_tiles_tiles" ADD CONSTRAINT "_sider_v_blocks_tiles_tiles_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_tiles_tiles" ADD CONSTRAINT "_sider_v_blocks_tiles_tiles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_tiles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_tiles" ADD CONSTRAINT "_sider_v_blocks_tiles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_band_body" ADD CONSTRAINT "_sider_v_blocks_band_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_band_steps" ADD CONSTRAINT "_sider_v_blocks_band_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_band_after" ADD CONSTRAINT "_sider_v_blocks_band_after_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_band_links" ADD CONSTRAINT "_sider_v_blocks_band_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_band" ADD CONSTRAINT "_sider_v_blocks_band_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_categories_items_links" ADD CONSTRAINT "_sider_v_blocks_categories_items_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_categories_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_categories_items" ADD CONSTRAINT "_sider_v_blocks_categories_items_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_categories_items" ADD CONSTRAINT "_sider_v_blocks_categories_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_categories_audiences" ADD CONSTRAINT "_sider_v_blocks_categories_audiences_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_categories" ADD CONSTRAINT "_sider_v_blocks_categories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_logos_names" ADD CONSTRAINT "_sider_v_blocks_logos_names_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_logos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_logos" ADD CONSTRAINT "_sider_v_blocks_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_cases_items" ADD CONSTRAINT "_sider_v_blocks_cases_items_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_cases_items" ADD CONSTRAINT "_sider_v_blocks_cases_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_cases" ADD CONSTRAINT "_sider_v_blocks_cases_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_quote" ADD CONSTRAINT "_sider_v_blocks_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_case" ADD CONSTRAINT "_sider_v_blocks_case_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_case" ADD CONSTRAINT "_sider_v_blocks_case_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_case_list_items" ADD CONSTRAINT "_sider_v_blocks_case_list_items_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_case_list_items" ADD CONSTRAINT "_sider_v_blocks_case_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_case_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_case_list" ADD CONSTRAINT "_sider_v_blocks_case_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_features_items" ADD CONSTRAINT "_sider_v_blocks_features_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_features" ADD CONSTRAINT "_sider_v_blocks_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_product_groups_body" ADD CONSTRAINT "_sider_v_blocks_product_groups_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_product_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_product_groups_items" ADD CONSTRAINT "_sider_v_blocks_product_groups_items_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_product_groups_items" ADD CONSTRAINT "_sider_v_blocks_product_groups_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_product_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_product_groups" ADD CONSTRAINT "_sider_v_blocks_product_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_products_items" ADD CONSTRAINT "_sider_v_blocks_products_items_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_products_items" ADD CONSTRAINT "_sider_v_blocks_products_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_products" ADD CONSTRAINT "_sider_v_blocks_products_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_split_cards" ADD CONSTRAINT "_sider_v_blocks_split_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_split"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_split" ADD CONSTRAINT "_sider_v_blocks_split_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_values_steps" ADD CONSTRAINT "_sider_v_blocks_values_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_values"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_values" ADD CONSTRAINT "_sider_v_blocks_values_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_team_members" ADD CONSTRAINT "_sider_v_blocks_team_members_photo_src_id_medier_id_fk" FOREIGN KEY ("photo_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_team_members" ADD CONSTRAINT "_sider_v_blocks_team_members_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_team" ADD CONSTRAINT "_sider_v_blocks_team_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_staff" ADD CONSTRAINT "_sider_v_blocks_staff_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_info_cards_links" ADD CONSTRAINT "_sider_v_blocks_info_cards_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_info_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_info_cards" ADD CONSTRAINT "_sider_v_blocks_info_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_info"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_info_gallery" ADD CONSTRAINT "_sider_v_blocks_info_gallery_src_id_medier_id_fk" FOREIGN KEY ("src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_info_gallery" ADD CONSTRAINT "_sider_v_blocks_info_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_info"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_info" ADD CONSTRAINT "_sider_v_blocks_info_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_quote_form_channels" ADD CONSTRAINT "_sider_v_blocks_quote_form_channels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_quote_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_quote_form_needs" ADD CONSTRAINT "_sider_v_blocks_quote_form_needs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_quote_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_quote_form" ADD CONSTRAINT "_sider_v_blocks_quote_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_locations_items_lines" ADD CONSTRAINT "_sider_v_blocks_locations_items_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_locations_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_locations_items" ADD CONSTRAINT "_sider_v_blocks_locations_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_locations" ADD CONSTRAINT "_sider_v_blocks_locations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_product_gallery" ADD CONSTRAINT "_sider_v_blocks_product_gallery_src_id_medier_id_fk" FOREIGN KEY ("src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_product_gallery" ADD CONSTRAINT "_sider_v_blocks_product_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_product_facts" ADD CONSTRAINT "_sider_v_blocks_product_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_product" ADD CONSTRAINT "_sider_v_blocks_product_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_faq_items_answer" ADD CONSTRAINT "_sider_v_blocks_faq_items_answer_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_faq_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_faq_items" ADD CONSTRAINT "_sider_v_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_faq" ADD CONSTRAINT "_sider_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_next_items" ADD CONSTRAINT "_sider_v_blocks_next_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_next"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_next" ADD CONSTRAINT "_sider_v_blocks_next_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_carousel_body" ADD CONSTRAINT "_sider_v_blocks_carousel_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_carousel_items" ADD CONSTRAINT "_sider_v_blocks_carousel_items_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_carousel_items" ADD CONSTRAINT "_sider_v_blocks_carousel_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v_blocks_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_carousel" ADD CONSTRAINT "_sider_v_blocks_carousel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v" ADD CONSTRAINT "_sider_v_parent_id_sider_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."sider"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_sider_fk" FOREIGN KEY ("sider_id") REFERENCES "public"."sider"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_medier_fk" FOREIGN KEY ("medier_id") REFERENCES "public"."medier"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_menu_children" ADD CONSTRAINT "site_menu_children_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_menu"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_menu_cards" ADD CONSTRAINT "site_menu_cards_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_menu_cards" ADD CONSTRAINT "site_menu_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_menu"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_menu" ADD CONSTRAINT "site_menu_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_mega_links" ADD CONSTRAINT "site_mega_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_locations_lines" ADD CONSTRAINT "site_locations_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_locations" ADD CONSTRAINT "site_locations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_legal" ADD CONSTRAINT "site_legal_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_staff_people" ADD CONSTRAINT "site_staff_people_photo_src_id_medier_id_fk" FOREIGN KEY ("photo_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_staff_people" ADD CONSTRAINT "site_staff_people_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_staff"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_staff" ADD CONSTRAINT "site_staff_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site" ADD CONSTRAINT "site_logo_id_medier_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_site_v_version_menu_children" ADD CONSTRAINT "_site_v_version_menu_children_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_v_version_menu"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_v_version_menu_cards" ADD CONSTRAINT "_site_v_version_menu_cards_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_site_v_version_menu_cards" ADD CONSTRAINT "_site_v_version_menu_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_v_version_menu"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_v_version_menu" ADD CONSTRAINT "_site_v_version_menu_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_v_version_mega_links" ADD CONSTRAINT "_site_v_version_mega_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_v_version_locations_lines" ADD CONSTRAINT "_site_v_version_locations_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_v_version_locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_v_version_locations" ADD CONSTRAINT "_site_v_version_locations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_v_version_legal" ADD CONSTRAINT "_site_v_version_legal_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_v_version_staff_people" ADD CONSTRAINT "_site_v_version_staff_people_photo_src_id_medier_id_fk" FOREIGN KEY ("photo_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_site_v_version_staff_people" ADD CONSTRAINT "_site_v_version_staff_people_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_v_version_staff"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_v_version_staff" ADD CONSTRAINT "_site_v_version_staff_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_v" ADD CONSTRAINT "_site_v_version_logo_id_medier_id_fk" FOREIGN KEY ("version_logo_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "sider_breadcrumbs_order_idx" ON "sider_breadcrumbs" USING btree ("_order");
  CREATE INDEX "sider_breadcrumbs_parent_id_idx" ON "sider_breadcrumbs" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_hero_body_order_idx" ON "sider_blocks_hero_body" USING btree ("_order");
  CREATE INDEX "sider_blocks_hero_body_parent_id_idx" ON "sider_blocks_hero_body" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_hero_ctas_order_idx" ON "sider_blocks_hero_ctas" USING btree ("_order");
  CREATE INDEX "sider_blocks_hero_ctas_parent_id_idx" ON "sider_blocks_hero_ctas" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_hero_stats_order_idx" ON "sider_blocks_hero_stats" USING btree ("_order");
  CREATE INDEX "sider_blocks_hero_stats_parent_id_idx" ON "sider_blocks_hero_stats" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_hero_image_order_idx" ON "sider_blocks_hero_image" USING btree ("_order");
  CREATE INDEX "sider_blocks_hero_image_parent_id_idx" ON "sider_blocks_hero_image" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_hero_image_path_idx" ON "sider_blocks_hero_image" USING btree ("_path");
  CREATE INDEX "sider_blocks_hero_image_image_image_src_idx" ON "sider_blocks_hero_image" USING btree ("image_src_id");
  CREATE INDEX "sider_blocks_hero_swap_images_order_idx" ON "sider_blocks_hero_swap_images" USING btree ("_order");
  CREATE INDEX "sider_blocks_hero_swap_images_parent_id_idx" ON "sider_blocks_hero_swap_images" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_hero_swap_images_billede_idx" ON "sider_blocks_hero_swap_images" USING btree ("billede_id");
  CREATE INDEX "sider_blocks_hero_swap_order_idx" ON "sider_blocks_hero_swap" USING btree ("_order");
  CREATE INDEX "sider_blocks_hero_swap_parent_id_idx" ON "sider_blocks_hero_swap" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_hero_swap_path_idx" ON "sider_blocks_hero_swap" USING btree ("_path");
  CREATE INDEX "sider_blocks_hero_collage_images_order_idx" ON "sider_blocks_hero_collage_images" USING btree ("_order");
  CREATE INDEX "sider_blocks_hero_collage_images_parent_id_idx" ON "sider_blocks_hero_collage_images" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_hero_collage_images_src_idx" ON "sider_blocks_hero_collage_images" USING btree ("src_id");
  CREATE INDEX "sider_blocks_hero_collage_order_idx" ON "sider_blocks_hero_collage" USING btree ("_order");
  CREATE INDEX "sider_blocks_hero_collage_parent_id_idx" ON "sider_blocks_hero_collage" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_hero_collage_path_idx" ON "sider_blocks_hero_collage" USING btree ("_path");
  CREATE INDEX "sider_blocks_hero_pair_items_order_idx" ON "sider_blocks_hero_pair_items" USING btree ("_order");
  CREATE INDEX "sider_blocks_hero_pair_items_parent_id_idx" ON "sider_blocks_hero_pair_items" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_hero_pair_items_image_image_src_idx" ON "sider_blocks_hero_pair_items" USING btree ("image_src_id");
  CREATE INDEX "sider_blocks_hero_pair_order_idx" ON "sider_blocks_hero_pair" USING btree ("_order");
  CREATE INDEX "sider_blocks_hero_pair_parent_id_idx" ON "sider_blocks_hero_pair" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_hero_pair_path_idx" ON "sider_blocks_hero_pair" USING btree ("_path");
  CREATE INDEX "sider_blocks_hero_order_idx" ON "sider_blocks_hero" USING btree ("_order");
  CREATE INDEX "sider_blocks_hero_parent_id_idx" ON "sider_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_hero_path_idx" ON "sider_blocks_hero" USING btree ("_path");
  CREATE INDEX "sider_blocks_cards_body_order_idx" ON "sider_blocks_cards_body" USING btree ("_order");
  CREATE INDEX "sider_blocks_cards_body_parent_id_idx" ON "sider_blocks_cards_body" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_cards_cards_body_order_idx" ON "sider_blocks_cards_cards_body" USING btree ("_order");
  CREATE INDEX "sider_blocks_cards_cards_body_parent_id_idx" ON "sider_blocks_cards_cards_body" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_cards_cards_order_idx" ON "sider_blocks_cards_cards" USING btree ("_order");
  CREATE INDEX "sider_blocks_cards_cards_parent_id_idx" ON "sider_blocks_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_cards_cards_image_image_src_idx" ON "sider_blocks_cards_cards" USING btree ("image_src_id");
  CREATE INDEX "sider_blocks_cards_gallery_order_idx" ON "sider_blocks_cards_gallery" USING btree ("_order");
  CREATE INDEX "sider_blocks_cards_gallery_parent_id_idx" ON "sider_blocks_cards_gallery" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_cards_gallery_src_idx" ON "sider_blocks_cards_gallery" USING btree ("src_id");
  CREATE INDEX "sider_blocks_cards_order_idx" ON "sider_blocks_cards" USING btree ("_order");
  CREATE INDEX "sider_blocks_cards_parent_id_idx" ON "sider_blocks_cards" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_cards_path_idx" ON "sider_blocks_cards" USING btree ("_path");
  CREATE INDEX "sider_blocks_tiles_body_order_idx" ON "sider_blocks_tiles_body" USING btree ("_order");
  CREATE INDEX "sider_blocks_tiles_body_parent_id_idx" ON "sider_blocks_tiles_body" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_tiles_tiles_swap_images_order_idx" ON "sider_blocks_tiles_tiles_swap_images" USING btree ("_order");
  CREATE INDEX "sider_blocks_tiles_tiles_swap_images_parent_id_idx" ON "sider_blocks_tiles_tiles_swap_images" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_tiles_tiles_swap_images_billede_idx" ON "sider_blocks_tiles_tiles_swap_images" USING btree ("billede_id");
  CREATE INDEX "sider_blocks_tiles_tiles_order_idx" ON "sider_blocks_tiles_tiles" USING btree ("_order");
  CREATE INDEX "sider_blocks_tiles_tiles_parent_id_idx" ON "sider_blocks_tiles_tiles" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_tiles_tiles_image_image_src_idx" ON "sider_blocks_tiles_tiles" USING btree ("image_src_id");
  CREATE INDEX "sider_blocks_tiles_order_idx" ON "sider_blocks_tiles" USING btree ("_order");
  CREATE INDEX "sider_blocks_tiles_parent_id_idx" ON "sider_blocks_tiles" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_tiles_path_idx" ON "sider_blocks_tiles" USING btree ("_path");
  CREATE INDEX "sider_blocks_band_body_order_idx" ON "sider_blocks_band_body" USING btree ("_order");
  CREATE INDEX "sider_blocks_band_body_parent_id_idx" ON "sider_blocks_band_body" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_band_steps_order_idx" ON "sider_blocks_band_steps" USING btree ("_order");
  CREATE INDEX "sider_blocks_band_steps_parent_id_idx" ON "sider_blocks_band_steps" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_band_after_order_idx" ON "sider_blocks_band_after" USING btree ("_order");
  CREATE INDEX "sider_blocks_band_after_parent_id_idx" ON "sider_blocks_band_after" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_band_links_order_idx" ON "sider_blocks_band_links" USING btree ("_order");
  CREATE INDEX "sider_blocks_band_links_parent_id_idx" ON "sider_blocks_band_links" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_band_order_idx" ON "sider_blocks_band" USING btree ("_order");
  CREATE INDEX "sider_blocks_band_parent_id_idx" ON "sider_blocks_band" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_band_path_idx" ON "sider_blocks_band" USING btree ("_path");
  CREATE INDEX "sider_blocks_categories_items_links_order_idx" ON "sider_blocks_categories_items_links" USING btree ("_order");
  CREATE INDEX "sider_blocks_categories_items_links_parent_id_idx" ON "sider_blocks_categories_items_links" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_categories_items_order_idx" ON "sider_blocks_categories_items" USING btree ("_order");
  CREATE INDEX "sider_blocks_categories_items_parent_id_idx" ON "sider_blocks_categories_items" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_categories_items_image_image_src_idx" ON "sider_blocks_categories_items" USING btree ("image_src_id");
  CREATE INDEX "sider_blocks_categories_audiences_order_idx" ON "sider_blocks_categories_audiences" USING btree ("_order");
  CREATE INDEX "sider_blocks_categories_audiences_parent_id_idx" ON "sider_blocks_categories_audiences" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_categories_order_idx" ON "sider_blocks_categories" USING btree ("_order");
  CREATE INDEX "sider_blocks_categories_parent_id_idx" ON "sider_blocks_categories" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_categories_path_idx" ON "sider_blocks_categories" USING btree ("_path");
  CREATE INDEX "sider_blocks_logos_names_order_idx" ON "sider_blocks_logos_names" USING btree ("_order");
  CREATE INDEX "sider_blocks_logos_names_parent_id_idx" ON "sider_blocks_logos_names" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_logos_order_idx" ON "sider_blocks_logos" USING btree ("_order");
  CREATE INDEX "sider_blocks_logos_parent_id_idx" ON "sider_blocks_logos" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_logos_path_idx" ON "sider_blocks_logos" USING btree ("_path");
  CREATE INDEX "sider_blocks_cases_items_order_idx" ON "sider_blocks_cases_items" USING btree ("_order");
  CREATE INDEX "sider_blocks_cases_items_parent_id_idx" ON "sider_blocks_cases_items" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_cases_items_image_image_src_idx" ON "sider_blocks_cases_items" USING btree ("image_src_id");
  CREATE INDEX "sider_blocks_cases_order_idx" ON "sider_blocks_cases" USING btree ("_order");
  CREATE INDEX "sider_blocks_cases_parent_id_idx" ON "sider_blocks_cases" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_cases_path_idx" ON "sider_blocks_cases" USING btree ("_path");
  CREATE INDEX "sider_blocks_quote_order_idx" ON "sider_blocks_quote" USING btree ("_order");
  CREATE INDEX "sider_blocks_quote_parent_id_idx" ON "sider_blocks_quote" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_quote_path_idx" ON "sider_blocks_quote" USING btree ("_path");
  CREATE INDEX "sider_blocks_case_order_idx" ON "sider_blocks_case" USING btree ("_order");
  CREATE INDEX "sider_blocks_case_parent_id_idx" ON "sider_blocks_case" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_case_path_idx" ON "sider_blocks_case" USING btree ("_path");
  CREATE INDEX "sider_blocks_case_image_image_src_idx" ON "sider_blocks_case" USING btree ("image_src_id");
  CREATE INDEX "sider_blocks_case_list_items_order_idx" ON "sider_blocks_case_list_items" USING btree ("_order");
  CREATE INDEX "sider_blocks_case_list_items_parent_id_idx" ON "sider_blocks_case_list_items" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_case_list_items_image_image_src_idx" ON "sider_blocks_case_list_items" USING btree ("image_src_id");
  CREATE INDEX "sider_blocks_case_list_order_idx" ON "sider_blocks_case_list" USING btree ("_order");
  CREATE INDEX "sider_blocks_case_list_parent_id_idx" ON "sider_blocks_case_list" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_case_list_path_idx" ON "sider_blocks_case_list" USING btree ("_path");
  CREATE INDEX "sider_blocks_features_items_order_idx" ON "sider_blocks_features_items" USING btree ("_order");
  CREATE INDEX "sider_blocks_features_items_parent_id_idx" ON "sider_blocks_features_items" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_features_order_idx" ON "sider_blocks_features" USING btree ("_order");
  CREATE INDEX "sider_blocks_features_parent_id_idx" ON "sider_blocks_features" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_features_path_idx" ON "sider_blocks_features" USING btree ("_path");
  CREATE INDEX "sider_blocks_product_groups_body_order_idx" ON "sider_blocks_product_groups_body" USING btree ("_order");
  CREATE INDEX "sider_blocks_product_groups_body_parent_id_idx" ON "sider_blocks_product_groups_body" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_product_groups_items_order_idx" ON "sider_blocks_product_groups_items" USING btree ("_order");
  CREATE INDEX "sider_blocks_product_groups_items_parent_id_idx" ON "sider_blocks_product_groups_items" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_product_groups_items_image_image_src_idx" ON "sider_blocks_product_groups_items" USING btree ("image_src_id");
  CREATE INDEX "sider_blocks_product_groups_order_idx" ON "sider_blocks_product_groups" USING btree ("_order");
  CREATE INDEX "sider_blocks_product_groups_parent_id_idx" ON "sider_blocks_product_groups" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_product_groups_path_idx" ON "sider_blocks_product_groups" USING btree ("_path");
  CREATE INDEX "sider_blocks_products_items_order_idx" ON "sider_blocks_products_items" USING btree ("_order");
  CREATE INDEX "sider_blocks_products_items_parent_id_idx" ON "sider_blocks_products_items" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_products_items_image_image_src_idx" ON "sider_blocks_products_items" USING btree ("image_src_id");
  CREATE INDEX "sider_blocks_products_order_idx" ON "sider_blocks_products" USING btree ("_order");
  CREATE INDEX "sider_blocks_products_parent_id_idx" ON "sider_blocks_products" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_products_path_idx" ON "sider_blocks_products" USING btree ("_path");
  CREATE INDEX "sider_blocks_split_cards_order_idx" ON "sider_blocks_split_cards" USING btree ("_order");
  CREATE INDEX "sider_blocks_split_cards_parent_id_idx" ON "sider_blocks_split_cards" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_split_order_idx" ON "sider_blocks_split" USING btree ("_order");
  CREATE INDEX "sider_blocks_split_parent_id_idx" ON "sider_blocks_split" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_split_path_idx" ON "sider_blocks_split" USING btree ("_path");
  CREATE INDEX "sider_blocks_values_steps_order_idx" ON "sider_blocks_values_steps" USING btree ("_order");
  CREATE INDEX "sider_blocks_values_steps_parent_id_idx" ON "sider_blocks_values_steps" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_values_order_idx" ON "sider_blocks_values" USING btree ("_order");
  CREATE INDEX "sider_blocks_values_parent_id_idx" ON "sider_blocks_values" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_values_path_idx" ON "sider_blocks_values" USING btree ("_path");
  CREATE INDEX "sider_blocks_team_members_order_idx" ON "sider_blocks_team_members" USING btree ("_order");
  CREATE INDEX "sider_blocks_team_members_parent_id_idx" ON "sider_blocks_team_members" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_team_members_photo_photo_src_idx" ON "sider_blocks_team_members" USING btree ("photo_src_id");
  CREATE INDEX "sider_blocks_team_order_idx" ON "sider_blocks_team" USING btree ("_order");
  CREATE INDEX "sider_blocks_team_parent_id_idx" ON "sider_blocks_team" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_team_path_idx" ON "sider_blocks_team" USING btree ("_path");
  CREATE INDEX "sider_blocks_staff_order_idx" ON "sider_blocks_staff" USING btree ("_order");
  CREATE INDEX "sider_blocks_staff_parent_id_idx" ON "sider_blocks_staff" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_staff_path_idx" ON "sider_blocks_staff" USING btree ("_path");
  CREATE INDEX "sider_blocks_info_cards_links_order_idx" ON "sider_blocks_info_cards_links" USING btree ("_order");
  CREATE INDEX "sider_blocks_info_cards_links_parent_id_idx" ON "sider_blocks_info_cards_links" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_info_cards_order_idx" ON "sider_blocks_info_cards" USING btree ("_order");
  CREATE INDEX "sider_blocks_info_cards_parent_id_idx" ON "sider_blocks_info_cards" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_info_gallery_order_idx" ON "sider_blocks_info_gallery" USING btree ("_order");
  CREATE INDEX "sider_blocks_info_gallery_parent_id_idx" ON "sider_blocks_info_gallery" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_info_gallery_src_idx" ON "sider_blocks_info_gallery" USING btree ("src_id");
  CREATE INDEX "sider_blocks_info_order_idx" ON "sider_blocks_info" USING btree ("_order");
  CREATE INDEX "sider_blocks_info_parent_id_idx" ON "sider_blocks_info" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_info_path_idx" ON "sider_blocks_info" USING btree ("_path");
  CREATE INDEX "sider_blocks_quote_form_channels_order_idx" ON "sider_blocks_quote_form_channels" USING btree ("_order");
  CREATE INDEX "sider_blocks_quote_form_channels_parent_id_idx" ON "sider_blocks_quote_form_channels" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_quote_form_needs_order_idx" ON "sider_blocks_quote_form_needs" USING btree ("_order");
  CREATE INDEX "sider_blocks_quote_form_needs_parent_id_idx" ON "sider_blocks_quote_form_needs" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_quote_form_order_idx" ON "sider_blocks_quote_form" USING btree ("_order");
  CREATE INDEX "sider_blocks_quote_form_parent_id_idx" ON "sider_blocks_quote_form" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_quote_form_path_idx" ON "sider_blocks_quote_form" USING btree ("_path");
  CREATE INDEX "sider_blocks_locations_items_lines_order_idx" ON "sider_blocks_locations_items_lines" USING btree ("_order");
  CREATE INDEX "sider_blocks_locations_items_lines_parent_id_idx" ON "sider_blocks_locations_items_lines" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_locations_items_order_idx" ON "sider_blocks_locations_items" USING btree ("_order");
  CREATE INDEX "sider_blocks_locations_items_parent_id_idx" ON "sider_blocks_locations_items" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_locations_order_idx" ON "sider_blocks_locations" USING btree ("_order");
  CREATE INDEX "sider_blocks_locations_parent_id_idx" ON "sider_blocks_locations" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_locations_path_idx" ON "sider_blocks_locations" USING btree ("_path");
  CREATE INDEX "sider_blocks_product_gallery_order_idx" ON "sider_blocks_product_gallery" USING btree ("_order");
  CREATE INDEX "sider_blocks_product_gallery_parent_id_idx" ON "sider_blocks_product_gallery" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_product_gallery_src_idx" ON "sider_blocks_product_gallery" USING btree ("src_id");
  CREATE INDEX "sider_blocks_product_facts_order_idx" ON "sider_blocks_product_facts" USING btree ("_order");
  CREATE INDEX "sider_blocks_product_facts_parent_id_idx" ON "sider_blocks_product_facts" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_product_order_idx" ON "sider_blocks_product" USING btree ("_order");
  CREATE INDEX "sider_blocks_product_parent_id_idx" ON "sider_blocks_product" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_product_path_idx" ON "sider_blocks_product" USING btree ("_path");
  CREATE INDEX "sider_blocks_faq_items_answer_order_idx" ON "sider_blocks_faq_items_answer" USING btree ("_order");
  CREATE INDEX "sider_blocks_faq_items_answer_parent_id_idx" ON "sider_blocks_faq_items_answer" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_faq_items_order_idx" ON "sider_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "sider_blocks_faq_items_parent_id_idx" ON "sider_blocks_faq_items" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_faq_order_idx" ON "sider_blocks_faq" USING btree ("_order");
  CREATE INDEX "sider_blocks_faq_parent_id_idx" ON "sider_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_faq_path_idx" ON "sider_blocks_faq" USING btree ("_path");
  CREATE INDEX "sider_blocks_next_items_order_idx" ON "sider_blocks_next_items" USING btree ("_order");
  CREATE INDEX "sider_blocks_next_items_parent_id_idx" ON "sider_blocks_next_items" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_next_order_idx" ON "sider_blocks_next" USING btree ("_order");
  CREATE INDEX "sider_blocks_next_parent_id_idx" ON "sider_blocks_next" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_next_path_idx" ON "sider_blocks_next" USING btree ("_path");
  CREATE INDEX "sider_blocks_carousel_body_order_idx" ON "sider_blocks_carousel_body" USING btree ("_order");
  CREATE INDEX "sider_blocks_carousel_body_parent_id_idx" ON "sider_blocks_carousel_body" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_carousel_items_order_idx" ON "sider_blocks_carousel_items" USING btree ("_order");
  CREATE INDEX "sider_blocks_carousel_items_parent_id_idx" ON "sider_blocks_carousel_items" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_carousel_items_image_image_src_idx" ON "sider_blocks_carousel_items" USING btree ("image_src_id");
  CREATE INDEX "sider_blocks_carousel_order_idx" ON "sider_blocks_carousel" USING btree ("_order");
  CREATE INDEX "sider_blocks_carousel_parent_id_idx" ON "sider_blocks_carousel" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_carousel_path_idx" ON "sider_blocks_carousel" USING btree ("_path");
  CREATE UNIQUE INDEX "sider_url_idx" ON "sider" USING btree ("url");
  CREATE UNIQUE INDEX "sider_slug_idx" ON "sider" USING btree ("slug");
  CREATE INDEX "sider_updated_at_idx" ON "sider" USING btree ("updated_at");
  CREATE INDEX "sider_created_at_idx" ON "sider" USING btree ("created_at");
  CREATE INDEX "sider__status_idx" ON "sider" USING btree ("_status");
  CREATE INDEX "_sider_v_version_breadcrumbs_order_idx" ON "_sider_v_version_breadcrumbs" USING btree ("_order");
  CREATE INDEX "_sider_v_version_breadcrumbs_parent_id_idx" ON "_sider_v_version_breadcrumbs" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_hero_body_order_idx" ON "_sider_v_blocks_hero_body" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_hero_body_parent_id_idx" ON "_sider_v_blocks_hero_body" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_hero_ctas_order_idx" ON "_sider_v_blocks_hero_ctas" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_hero_ctas_parent_id_idx" ON "_sider_v_blocks_hero_ctas" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_hero_stats_order_idx" ON "_sider_v_blocks_hero_stats" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_hero_stats_parent_id_idx" ON "_sider_v_blocks_hero_stats" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_hero_image_order_idx" ON "_sider_v_blocks_hero_image" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_hero_image_parent_id_idx" ON "_sider_v_blocks_hero_image" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_hero_image_path_idx" ON "_sider_v_blocks_hero_image" USING btree ("_path");
  CREATE INDEX "_sider_v_blocks_hero_image_image_image_src_idx" ON "_sider_v_blocks_hero_image" USING btree ("image_src_id");
  CREATE INDEX "_sider_v_blocks_hero_swap_images_order_idx" ON "_sider_v_blocks_hero_swap_images" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_hero_swap_images_parent_id_idx" ON "_sider_v_blocks_hero_swap_images" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_hero_swap_images_billede_idx" ON "_sider_v_blocks_hero_swap_images" USING btree ("billede_id");
  CREATE INDEX "_sider_v_blocks_hero_swap_order_idx" ON "_sider_v_blocks_hero_swap" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_hero_swap_parent_id_idx" ON "_sider_v_blocks_hero_swap" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_hero_swap_path_idx" ON "_sider_v_blocks_hero_swap" USING btree ("_path");
  CREATE INDEX "_sider_v_blocks_hero_collage_images_order_idx" ON "_sider_v_blocks_hero_collage_images" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_hero_collage_images_parent_id_idx" ON "_sider_v_blocks_hero_collage_images" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_hero_collage_images_src_idx" ON "_sider_v_blocks_hero_collage_images" USING btree ("src_id");
  CREATE INDEX "_sider_v_blocks_hero_collage_order_idx" ON "_sider_v_blocks_hero_collage" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_hero_collage_parent_id_idx" ON "_sider_v_blocks_hero_collage" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_hero_collage_path_idx" ON "_sider_v_blocks_hero_collage" USING btree ("_path");
  CREATE INDEX "_sider_v_blocks_hero_pair_items_order_idx" ON "_sider_v_blocks_hero_pair_items" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_hero_pair_items_parent_id_idx" ON "_sider_v_blocks_hero_pair_items" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_hero_pair_items_image_image_src_idx" ON "_sider_v_blocks_hero_pair_items" USING btree ("image_src_id");
  CREATE INDEX "_sider_v_blocks_hero_pair_order_idx" ON "_sider_v_blocks_hero_pair" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_hero_pair_parent_id_idx" ON "_sider_v_blocks_hero_pair" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_hero_pair_path_idx" ON "_sider_v_blocks_hero_pair" USING btree ("_path");
  CREATE INDEX "_sider_v_blocks_hero_order_idx" ON "_sider_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_hero_parent_id_idx" ON "_sider_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_hero_path_idx" ON "_sider_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_sider_v_blocks_cards_body_order_idx" ON "_sider_v_blocks_cards_body" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_cards_body_parent_id_idx" ON "_sider_v_blocks_cards_body" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_cards_cards_body_order_idx" ON "_sider_v_blocks_cards_cards_body" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_cards_cards_body_parent_id_idx" ON "_sider_v_blocks_cards_cards_body" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_cards_cards_order_idx" ON "_sider_v_blocks_cards_cards" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_cards_cards_parent_id_idx" ON "_sider_v_blocks_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_cards_cards_image_image_src_idx" ON "_sider_v_blocks_cards_cards" USING btree ("image_src_id");
  CREATE INDEX "_sider_v_blocks_cards_gallery_order_idx" ON "_sider_v_blocks_cards_gallery" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_cards_gallery_parent_id_idx" ON "_sider_v_blocks_cards_gallery" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_cards_gallery_src_idx" ON "_sider_v_blocks_cards_gallery" USING btree ("src_id");
  CREATE INDEX "_sider_v_blocks_cards_order_idx" ON "_sider_v_blocks_cards" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_cards_parent_id_idx" ON "_sider_v_blocks_cards" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_cards_path_idx" ON "_sider_v_blocks_cards" USING btree ("_path");
  CREATE INDEX "_sider_v_blocks_tiles_body_order_idx" ON "_sider_v_blocks_tiles_body" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_tiles_body_parent_id_idx" ON "_sider_v_blocks_tiles_body" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_tiles_tiles_swap_images_order_idx" ON "_sider_v_blocks_tiles_tiles_swap_images" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_tiles_tiles_swap_images_parent_id_idx" ON "_sider_v_blocks_tiles_tiles_swap_images" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_tiles_tiles_swap_images_billede_idx" ON "_sider_v_blocks_tiles_tiles_swap_images" USING btree ("billede_id");
  CREATE INDEX "_sider_v_blocks_tiles_tiles_order_idx" ON "_sider_v_blocks_tiles_tiles" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_tiles_tiles_parent_id_idx" ON "_sider_v_blocks_tiles_tiles" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_tiles_tiles_image_image_src_idx" ON "_sider_v_blocks_tiles_tiles" USING btree ("image_src_id");
  CREATE INDEX "_sider_v_blocks_tiles_order_idx" ON "_sider_v_blocks_tiles" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_tiles_parent_id_idx" ON "_sider_v_blocks_tiles" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_tiles_path_idx" ON "_sider_v_blocks_tiles" USING btree ("_path");
  CREATE INDEX "_sider_v_blocks_band_body_order_idx" ON "_sider_v_blocks_band_body" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_band_body_parent_id_idx" ON "_sider_v_blocks_band_body" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_band_steps_order_idx" ON "_sider_v_blocks_band_steps" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_band_steps_parent_id_idx" ON "_sider_v_blocks_band_steps" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_band_after_order_idx" ON "_sider_v_blocks_band_after" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_band_after_parent_id_idx" ON "_sider_v_blocks_band_after" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_band_links_order_idx" ON "_sider_v_blocks_band_links" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_band_links_parent_id_idx" ON "_sider_v_blocks_band_links" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_band_order_idx" ON "_sider_v_blocks_band" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_band_parent_id_idx" ON "_sider_v_blocks_band" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_band_path_idx" ON "_sider_v_blocks_band" USING btree ("_path");
  CREATE INDEX "_sider_v_blocks_categories_items_links_order_idx" ON "_sider_v_blocks_categories_items_links" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_categories_items_links_parent_id_idx" ON "_sider_v_blocks_categories_items_links" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_categories_items_order_idx" ON "_sider_v_blocks_categories_items" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_categories_items_parent_id_idx" ON "_sider_v_blocks_categories_items" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_categories_items_image_image_src_idx" ON "_sider_v_blocks_categories_items" USING btree ("image_src_id");
  CREATE INDEX "_sider_v_blocks_categories_audiences_order_idx" ON "_sider_v_blocks_categories_audiences" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_categories_audiences_parent_id_idx" ON "_sider_v_blocks_categories_audiences" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_categories_order_idx" ON "_sider_v_blocks_categories" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_categories_parent_id_idx" ON "_sider_v_blocks_categories" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_categories_path_idx" ON "_sider_v_blocks_categories" USING btree ("_path");
  CREATE INDEX "_sider_v_blocks_logos_names_order_idx" ON "_sider_v_blocks_logos_names" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_logos_names_parent_id_idx" ON "_sider_v_blocks_logos_names" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_logos_order_idx" ON "_sider_v_blocks_logos" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_logos_parent_id_idx" ON "_sider_v_blocks_logos" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_logos_path_idx" ON "_sider_v_blocks_logos" USING btree ("_path");
  CREATE INDEX "_sider_v_blocks_cases_items_order_idx" ON "_sider_v_blocks_cases_items" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_cases_items_parent_id_idx" ON "_sider_v_blocks_cases_items" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_cases_items_image_image_src_idx" ON "_sider_v_blocks_cases_items" USING btree ("image_src_id");
  CREATE INDEX "_sider_v_blocks_cases_order_idx" ON "_sider_v_blocks_cases" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_cases_parent_id_idx" ON "_sider_v_blocks_cases" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_cases_path_idx" ON "_sider_v_blocks_cases" USING btree ("_path");
  CREATE INDEX "_sider_v_blocks_quote_order_idx" ON "_sider_v_blocks_quote" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_quote_parent_id_idx" ON "_sider_v_blocks_quote" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_quote_path_idx" ON "_sider_v_blocks_quote" USING btree ("_path");
  CREATE INDEX "_sider_v_blocks_case_order_idx" ON "_sider_v_blocks_case" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_case_parent_id_idx" ON "_sider_v_blocks_case" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_case_path_idx" ON "_sider_v_blocks_case" USING btree ("_path");
  CREATE INDEX "_sider_v_blocks_case_image_image_src_idx" ON "_sider_v_blocks_case" USING btree ("image_src_id");
  CREATE INDEX "_sider_v_blocks_case_list_items_order_idx" ON "_sider_v_blocks_case_list_items" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_case_list_items_parent_id_idx" ON "_sider_v_blocks_case_list_items" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_case_list_items_image_image_src_idx" ON "_sider_v_blocks_case_list_items" USING btree ("image_src_id");
  CREATE INDEX "_sider_v_blocks_case_list_order_idx" ON "_sider_v_blocks_case_list" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_case_list_parent_id_idx" ON "_sider_v_blocks_case_list" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_case_list_path_idx" ON "_sider_v_blocks_case_list" USING btree ("_path");
  CREATE INDEX "_sider_v_blocks_features_items_order_idx" ON "_sider_v_blocks_features_items" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_features_items_parent_id_idx" ON "_sider_v_blocks_features_items" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_features_order_idx" ON "_sider_v_blocks_features" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_features_parent_id_idx" ON "_sider_v_blocks_features" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_features_path_idx" ON "_sider_v_blocks_features" USING btree ("_path");
  CREATE INDEX "_sider_v_blocks_product_groups_body_order_idx" ON "_sider_v_blocks_product_groups_body" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_product_groups_body_parent_id_idx" ON "_sider_v_blocks_product_groups_body" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_product_groups_items_order_idx" ON "_sider_v_blocks_product_groups_items" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_product_groups_items_parent_id_idx" ON "_sider_v_blocks_product_groups_items" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_product_groups_items_image_image_src_idx" ON "_sider_v_blocks_product_groups_items" USING btree ("image_src_id");
  CREATE INDEX "_sider_v_blocks_product_groups_order_idx" ON "_sider_v_blocks_product_groups" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_product_groups_parent_id_idx" ON "_sider_v_blocks_product_groups" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_product_groups_path_idx" ON "_sider_v_blocks_product_groups" USING btree ("_path");
  CREATE INDEX "_sider_v_blocks_products_items_order_idx" ON "_sider_v_blocks_products_items" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_products_items_parent_id_idx" ON "_sider_v_blocks_products_items" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_products_items_image_image_src_idx" ON "_sider_v_blocks_products_items" USING btree ("image_src_id");
  CREATE INDEX "_sider_v_blocks_products_order_idx" ON "_sider_v_blocks_products" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_products_parent_id_idx" ON "_sider_v_blocks_products" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_products_path_idx" ON "_sider_v_blocks_products" USING btree ("_path");
  CREATE INDEX "_sider_v_blocks_split_cards_order_idx" ON "_sider_v_blocks_split_cards" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_split_cards_parent_id_idx" ON "_sider_v_blocks_split_cards" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_split_order_idx" ON "_sider_v_blocks_split" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_split_parent_id_idx" ON "_sider_v_blocks_split" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_split_path_idx" ON "_sider_v_blocks_split" USING btree ("_path");
  CREATE INDEX "_sider_v_blocks_values_steps_order_idx" ON "_sider_v_blocks_values_steps" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_values_steps_parent_id_idx" ON "_sider_v_blocks_values_steps" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_values_order_idx" ON "_sider_v_blocks_values" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_values_parent_id_idx" ON "_sider_v_blocks_values" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_values_path_idx" ON "_sider_v_blocks_values" USING btree ("_path");
  CREATE INDEX "_sider_v_blocks_team_members_order_idx" ON "_sider_v_blocks_team_members" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_team_members_parent_id_idx" ON "_sider_v_blocks_team_members" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_team_members_photo_photo_src_idx" ON "_sider_v_blocks_team_members" USING btree ("photo_src_id");
  CREATE INDEX "_sider_v_blocks_team_order_idx" ON "_sider_v_blocks_team" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_team_parent_id_idx" ON "_sider_v_blocks_team" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_team_path_idx" ON "_sider_v_blocks_team" USING btree ("_path");
  CREATE INDEX "_sider_v_blocks_staff_order_idx" ON "_sider_v_blocks_staff" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_staff_parent_id_idx" ON "_sider_v_blocks_staff" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_staff_path_idx" ON "_sider_v_blocks_staff" USING btree ("_path");
  CREATE INDEX "_sider_v_blocks_info_cards_links_order_idx" ON "_sider_v_blocks_info_cards_links" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_info_cards_links_parent_id_idx" ON "_sider_v_blocks_info_cards_links" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_info_cards_order_idx" ON "_sider_v_blocks_info_cards" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_info_cards_parent_id_idx" ON "_sider_v_blocks_info_cards" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_info_gallery_order_idx" ON "_sider_v_blocks_info_gallery" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_info_gallery_parent_id_idx" ON "_sider_v_blocks_info_gallery" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_info_gallery_src_idx" ON "_sider_v_blocks_info_gallery" USING btree ("src_id");
  CREATE INDEX "_sider_v_blocks_info_order_idx" ON "_sider_v_blocks_info" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_info_parent_id_idx" ON "_sider_v_blocks_info" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_info_path_idx" ON "_sider_v_blocks_info" USING btree ("_path");
  CREATE INDEX "_sider_v_blocks_quote_form_channels_order_idx" ON "_sider_v_blocks_quote_form_channels" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_quote_form_channels_parent_id_idx" ON "_sider_v_blocks_quote_form_channels" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_quote_form_needs_order_idx" ON "_sider_v_blocks_quote_form_needs" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_quote_form_needs_parent_id_idx" ON "_sider_v_blocks_quote_form_needs" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_quote_form_order_idx" ON "_sider_v_blocks_quote_form" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_quote_form_parent_id_idx" ON "_sider_v_blocks_quote_form" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_quote_form_path_idx" ON "_sider_v_blocks_quote_form" USING btree ("_path");
  CREATE INDEX "_sider_v_blocks_locations_items_lines_order_idx" ON "_sider_v_blocks_locations_items_lines" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_locations_items_lines_parent_id_idx" ON "_sider_v_blocks_locations_items_lines" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_locations_items_order_idx" ON "_sider_v_blocks_locations_items" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_locations_items_parent_id_idx" ON "_sider_v_blocks_locations_items" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_locations_order_idx" ON "_sider_v_blocks_locations" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_locations_parent_id_idx" ON "_sider_v_blocks_locations" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_locations_path_idx" ON "_sider_v_blocks_locations" USING btree ("_path");
  CREATE INDEX "_sider_v_blocks_product_gallery_order_idx" ON "_sider_v_blocks_product_gallery" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_product_gallery_parent_id_idx" ON "_sider_v_blocks_product_gallery" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_product_gallery_src_idx" ON "_sider_v_blocks_product_gallery" USING btree ("src_id");
  CREATE INDEX "_sider_v_blocks_product_facts_order_idx" ON "_sider_v_blocks_product_facts" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_product_facts_parent_id_idx" ON "_sider_v_blocks_product_facts" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_product_order_idx" ON "_sider_v_blocks_product" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_product_parent_id_idx" ON "_sider_v_blocks_product" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_product_path_idx" ON "_sider_v_blocks_product" USING btree ("_path");
  CREATE INDEX "_sider_v_blocks_faq_items_answer_order_idx" ON "_sider_v_blocks_faq_items_answer" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_faq_items_answer_parent_id_idx" ON "_sider_v_blocks_faq_items_answer" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_faq_items_order_idx" ON "_sider_v_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_faq_items_parent_id_idx" ON "_sider_v_blocks_faq_items" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_faq_order_idx" ON "_sider_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_faq_parent_id_idx" ON "_sider_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_faq_path_idx" ON "_sider_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_sider_v_blocks_next_items_order_idx" ON "_sider_v_blocks_next_items" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_next_items_parent_id_idx" ON "_sider_v_blocks_next_items" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_next_order_idx" ON "_sider_v_blocks_next" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_next_parent_id_idx" ON "_sider_v_blocks_next" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_next_path_idx" ON "_sider_v_blocks_next" USING btree ("_path");
  CREATE INDEX "_sider_v_blocks_carousel_body_order_idx" ON "_sider_v_blocks_carousel_body" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_carousel_body_parent_id_idx" ON "_sider_v_blocks_carousel_body" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_carousel_items_order_idx" ON "_sider_v_blocks_carousel_items" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_carousel_items_parent_id_idx" ON "_sider_v_blocks_carousel_items" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_carousel_items_image_image_src_idx" ON "_sider_v_blocks_carousel_items" USING btree ("image_src_id");
  CREATE INDEX "_sider_v_blocks_carousel_order_idx" ON "_sider_v_blocks_carousel" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_carousel_parent_id_idx" ON "_sider_v_blocks_carousel" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_carousel_path_idx" ON "_sider_v_blocks_carousel" USING btree ("_path");
  CREATE INDEX "_sider_v_parent_idx" ON "_sider_v" USING btree ("parent_id");
  CREATE INDEX "_sider_v_version_version_url_idx" ON "_sider_v" USING btree ("version_url");
  CREATE INDEX "_sider_v_version_version_slug_idx" ON "_sider_v" USING btree ("version_slug");
  CREATE INDEX "_sider_v_version_version_updated_at_idx" ON "_sider_v" USING btree ("version_updated_at");
  CREATE INDEX "_sider_v_version_version_created_at_idx" ON "_sider_v" USING btree ("version_created_at");
  CREATE INDEX "_sider_v_version_version__status_idx" ON "_sider_v" USING btree ("version__status");
  CREATE INDEX "_sider_v_created_at_idx" ON "_sider_v" USING btree ("created_at");
  CREATE INDEX "_sider_v_updated_at_idx" ON "_sider_v" USING btree ("updated_at");
  CREATE INDEX "_sider_v_latest_idx" ON "_sider_v" USING btree ("latest");
  CREATE INDEX "medier_updated_at_idx" ON "medier" USING btree ("updated_at");
  CREATE INDEX "medier_created_at_idx" ON "medier" USING btree ("created_at");
  CREATE UNIQUE INDEX "medier_filename_idx" ON "medier" USING btree ("filename");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_sider_id_idx" ON "payload_locked_documents_rels" USING btree ("sider_id");
  CREATE INDEX "payload_locked_documents_rels_medier_id_idx" ON "payload_locked_documents_rels" USING btree ("medier_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "site_menu_children_order_idx" ON "site_menu_children" USING btree ("_order");
  CREATE INDEX "site_menu_children_parent_id_idx" ON "site_menu_children" USING btree ("_parent_id");
  CREATE INDEX "site_menu_cards_order_idx" ON "site_menu_cards" USING btree ("_order");
  CREATE INDEX "site_menu_cards_parent_id_idx" ON "site_menu_cards" USING btree ("_parent_id");
  CREATE INDEX "site_menu_cards_image_image_src_idx" ON "site_menu_cards" USING btree ("image_src_id");
  CREATE INDEX "site_menu_order_idx" ON "site_menu" USING btree ("_order");
  CREATE INDEX "site_menu_parent_id_idx" ON "site_menu" USING btree ("_parent_id");
  CREATE INDEX "site_mega_links_order_idx" ON "site_mega_links" USING btree ("_order");
  CREATE INDEX "site_mega_links_parent_id_idx" ON "site_mega_links" USING btree ("_parent_id");
  CREATE INDEX "site_locations_lines_order_idx" ON "site_locations_lines" USING btree ("_order");
  CREATE INDEX "site_locations_lines_parent_id_idx" ON "site_locations_lines" USING btree ("_parent_id");
  CREATE INDEX "site_locations_order_idx" ON "site_locations" USING btree ("_order");
  CREATE INDEX "site_locations_parent_id_idx" ON "site_locations" USING btree ("_parent_id");
  CREATE INDEX "site_legal_order_idx" ON "site_legal" USING btree ("_order");
  CREATE INDEX "site_legal_parent_id_idx" ON "site_legal" USING btree ("_parent_id");
  CREATE INDEX "site_staff_people_order_idx" ON "site_staff_people" USING btree ("_order");
  CREATE INDEX "site_staff_people_parent_id_idx" ON "site_staff_people" USING btree ("_parent_id");
  CREATE INDEX "site_staff_people_photo_photo_src_idx" ON "site_staff_people" USING btree ("photo_src_id");
  CREATE INDEX "site_staff_order_idx" ON "site_staff" USING btree ("_order");
  CREATE INDEX "site_staff_parent_id_idx" ON "site_staff" USING btree ("_parent_id");
  CREATE INDEX "site_logo_idx" ON "site" USING btree ("logo_id");
  CREATE INDEX "site__status_idx" ON "site" USING btree ("_status");
  CREATE INDEX "_site_v_version_menu_children_order_idx" ON "_site_v_version_menu_children" USING btree ("_order");
  CREATE INDEX "_site_v_version_menu_children_parent_id_idx" ON "_site_v_version_menu_children" USING btree ("_parent_id");
  CREATE INDEX "_site_v_version_menu_cards_order_idx" ON "_site_v_version_menu_cards" USING btree ("_order");
  CREATE INDEX "_site_v_version_menu_cards_parent_id_idx" ON "_site_v_version_menu_cards" USING btree ("_parent_id");
  CREATE INDEX "_site_v_version_menu_cards_image_image_src_idx" ON "_site_v_version_menu_cards" USING btree ("image_src_id");
  CREATE INDEX "_site_v_version_menu_order_idx" ON "_site_v_version_menu" USING btree ("_order");
  CREATE INDEX "_site_v_version_menu_parent_id_idx" ON "_site_v_version_menu" USING btree ("_parent_id");
  CREATE INDEX "_site_v_version_mega_links_order_idx" ON "_site_v_version_mega_links" USING btree ("_order");
  CREATE INDEX "_site_v_version_mega_links_parent_id_idx" ON "_site_v_version_mega_links" USING btree ("_parent_id");
  CREATE INDEX "_site_v_version_locations_lines_order_idx" ON "_site_v_version_locations_lines" USING btree ("_order");
  CREATE INDEX "_site_v_version_locations_lines_parent_id_idx" ON "_site_v_version_locations_lines" USING btree ("_parent_id");
  CREATE INDEX "_site_v_version_locations_order_idx" ON "_site_v_version_locations" USING btree ("_order");
  CREATE INDEX "_site_v_version_locations_parent_id_idx" ON "_site_v_version_locations" USING btree ("_parent_id");
  CREATE INDEX "_site_v_version_legal_order_idx" ON "_site_v_version_legal" USING btree ("_order");
  CREATE INDEX "_site_v_version_legal_parent_id_idx" ON "_site_v_version_legal" USING btree ("_parent_id");
  CREATE INDEX "_site_v_version_staff_people_order_idx" ON "_site_v_version_staff_people" USING btree ("_order");
  CREATE INDEX "_site_v_version_staff_people_parent_id_idx" ON "_site_v_version_staff_people" USING btree ("_parent_id");
  CREATE INDEX "_site_v_version_staff_people_photo_photo_src_idx" ON "_site_v_version_staff_people" USING btree ("photo_src_id");
  CREATE INDEX "_site_v_version_staff_order_idx" ON "_site_v_version_staff" USING btree ("_order");
  CREATE INDEX "_site_v_version_staff_parent_id_idx" ON "_site_v_version_staff" USING btree ("_parent_id");
  CREATE INDEX "_site_v_version_version_logo_idx" ON "_site_v" USING btree ("version_logo_id");
  CREATE INDEX "_site_v_version_version__status_idx" ON "_site_v" USING btree ("version__status");
  CREATE INDEX "_site_v_created_at_idx" ON "_site_v" USING btree ("created_at");
  CREATE INDEX "_site_v_updated_at_idx" ON "_site_v" USING btree ("updated_at");
  CREATE INDEX "_site_v_latest_idx" ON "_site_v" USING btree ("latest");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "sider_breadcrumbs" CASCADE;
  DROP TABLE "sider_blocks_hero_body" CASCADE;
  DROP TABLE "sider_blocks_hero_ctas" CASCADE;
  DROP TABLE "sider_blocks_hero_stats" CASCADE;
  DROP TABLE "sider_blocks_hero_image" CASCADE;
  DROP TABLE "sider_blocks_hero_swap_images" CASCADE;
  DROP TABLE "sider_blocks_hero_swap" CASCADE;
  DROP TABLE "sider_blocks_hero_collage_images" CASCADE;
  DROP TABLE "sider_blocks_hero_collage" CASCADE;
  DROP TABLE "sider_blocks_hero_pair_items" CASCADE;
  DROP TABLE "sider_blocks_hero_pair" CASCADE;
  DROP TABLE "sider_blocks_hero" CASCADE;
  DROP TABLE "sider_blocks_cards_body" CASCADE;
  DROP TABLE "sider_blocks_cards_cards_body" CASCADE;
  DROP TABLE "sider_blocks_cards_cards" CASCADE;
  DROP TABLE "sider_blocks_cards_gallery" CASCADE;
  DROP TABLE "sider_blocks_cards" CASCADE;
  DROP TABLE "sider_blocks_tiles_body" CASCADE;
  DROP TABLE "sider_blocks_tiles_tiles_swap_images" CASCADE;
  DROP TABLE "sider_blocks_tiles_tiles" CASCADE;
  DROP TABLE "sider_blocks_tiles" CASCADE;
  DROP TABLE "sider_blocks_band_body" CASCADE;
  DROP TABLE "sider_blocks_band_steps" CASCADE;
  DROP TABLE "sider_blocks_band_after" CASCADE;
  DROP TABLE "sider_blocks_band_links" CASCADE;
  DROP TABLE "sider_blocks_band" CASCADE;
  DROP TABLE "sider_blocks_categories_items_links" CASCADE;
  DROP TABLE "sider_blocks_categories_items" CASCADE;
  DROP TABLE "sider_blocks_categories_audiences" CASCADE;
  DROP TABLE "sider_blocks_categories" CASCADE;
  DROP TABLE "sider_blocks_logos_names" CASCADE;
  DROP TABLE "sider_blocks_logos" CASCADE;
  DROP TABLE "sider_blocks_cases_items" CASCADE;
  DROP TABLE "sider_blocks_cases" CASCADE;
  DROP TABLE "sider_blocks_quote" CASCADE;
  DROP TABLE "sider_blocks_case" CASCADE;
  DROP TABLE "sider_blocks_case_list_items" CASCADE;
  DROP TABLE "sider_blocks_case_list" CASCADE;
  DROP TABLE "sider_blocks_features_items" CASCADE;
  DROP TABLE "sider_blocks_features" CASCADE;
  DROP TABLE "sider_blocks_product_groups_body" CASCADE;
  DROP TABLE "sider_blocks_product_groups_items" CASCADE;
  DROP TABLE "sider_blocks_product_groups" CASCADE;
  DROP TABLE "sider_blocks_products_items" CASCADE;
  DROP TABLE "sider_blocks_products" CASCADE;
  DROP TABLE "sider_blocks_split_cards" CASCADE;
  DROP TABLE "sider_blocks_split" CASCADE;
  DROP TABLE "sider_blocks_values_steps" CASCADE;
  DROP TABLE "sider_blocks_values" CASCADE;
  DROP TABLE "sider_blocks_team_members" CASCADE;
  DROP TABLE "sider_blocks_team" CASCADE;
  DROP TABLE "sider_blocks_staff" CASCADE;
  DROP TABLE "sider_blocks_info_cards_links" CASCADE;
  DROP TABLE "sider_blocks_info_cards" CASCADE;
  DROP TABLE "sider_blocks_info_gallery" CASCADE;
  DROP TABLE "sider_blocks_info" CASCADE;
  DROP TABLE "sider_blocks_quote_form_channels" CASCADE;
  DROP TABLE "sider_blocks_quote_form_needs" CASCADE;
  DROP TABLE "sider_blocks_quote_form" CASCADE;
  DROP TABLE "sider_blocks_locations_items_lines" CASCADE;
  DROP TABLE "sider_blocks_locations_items" CASCADE;
  DROP TABLE "sider_blocks_locations" CASCADE;
  DROP TABLE "sider_blocks_product_gallery" CASCADE;
  DROP TABLE "sider_blocks_product_facts" CASCADE;
  DROP TABLE "sider_blocks_product" CASCADE;
  DROP TABLE "sider_blocks_faq_items_answer" CASCADE;
  DROP TABLE "sider_blocks_faq_items" CASCADE;
  DROP TABLE "sider_blocks_faq" CASCADE;
  DROP TABLE "sider_blocks_next_items" CASCADE;
  DROP TABLE "sider_blocks_next" CASCADE;
  DROP TABLE "sider_blocks_carousel_body" CASCADE;
  DROP TABLE "sider_blocks_carousel_items" CASCADE;
  DROP TABLE "sider_blocks_carousel" CASCADE;
  DROP TABLE "sider" CASCADE;
  DROP TABLE "_sider_v_version_breadcrumbs" CASCADE;
  DROP TABLE "_sider_v_blocks_hero_body" CASCADE;
  DROP TABLE "_sider_v_blocks_hero_ctas" CASCADE;
  DROP TABLE "_sider_v_blocks_hero_stats" CASCADE;
  DROP TABLE "_sider_v_blocks_hero_image" CASCADE;
  DROP TABLE "_sider_v_blocks_hero_swap_images" CASCADE;
  DROP TABLE "_sider_v_blocks_hero_swap" CASCADE;
  DROP TABLE "_sider_v_blocks_hero_collage_images" CASCADE;
  DROP TABLE "_sider_v_blocks_hero_collage" CASCADE;
  DROP TABLE "_sider_v_blocks_hero_pair_items" CASCADE;
  DROP TABLE "_sider_v_blocks_hero_pair" CASCADE;
  DROP TABLE "_sider_v_blocks_hero" CASCADE;
  DROP TABLE "_sider_v_blocks_cards_body" CASCADE;
  DROP TABLE "_sider_v_blocks_cards_cards_body" CASCADE;
  DROP TABLE "_sider_v_blocks_cards_cards" CASCADE;
  DROP TABLE "_sider_v_blocks_cards_gallery" CASCADE;
  DROP TABLE "_sider_v_blocks_cards" CASCADE;
  DROP TABLE "_sider_v_blocks_tiles_body" CASCADE;
  DROP TABLE "_sider_v_blocks_tiles_tiles_swap_images" CASCADE;
  DROP TABLE "_sider_v_blocks_tiles_tiles" CASCADE;
  DROP TABLE "_sider_v_blocks_tiles" CASCADE;
  DROP TABLE "_sider_v_blocks_band_body" CASCADE;
  DROP TABLE "_sider_v_blocks_band_steps" CASCADE;
  DROP TABLE "_sider_v_blocks_band_after" CASCADE;
  DROP TABLE "_sider_v_blocks_band_links" CASCADE;
  DROP TABLE "_sider_v_blocks_band" CASCADE;
  DROP TABLE "_sider_v_blocks_categories_items_links" CASCADE;
  DROP TABLE "_sider_v_blocks_categories_items" CASCADE;
  DROP TABLE "_sider_v_blocks_categories_audiences" CASCADE;
  DROP TABLE "_sider_v_blocks_categories" CASCADE;
  DROP TABLE "_sider_v_blocks_logos_names" CASCADE;
  DROP TABLE "_sider_v_blocks_logos" CASCADE;
  DROP TABLE "_sider_v_blocks_cases_items" CASCADE;
  DROP TABLE "_sider_v_blocks_cases" CASCADE;
  DROP TABLE "_sider_v_blocks_quote" CASCADE;
  DROP TABLE "_sider_v_blocks_case" CASCADE;
  DROP TABLE "_sider_v_blocks_case_list_items" CASCADE;
  DROP TABLE "_sider_v_blocks_case_list" CASCADE;
  DROP TABLE "_sider_v_blocks_features_items" CASCADE;
  DROP TABLE "_sider_v_blocks_features" CASCADE;
  DROP TABLE "_sider_v_blocks_product_groups_body" CASCADE;
  DROP TABLE "_sider_v_blocks_product_groups_items" CASCADE;
  DROP TABLE "_sider_v_blocks_product_groups" CASCADE;
  DROP TABLE "_sider_v_blocks_products_items" CASCADE;
  DROP TABLE "_sider_v_blocks_products" CASCADE;
  DROP TABLE "_sider_v_blocks_split_cards" CASCADE;
  DROP TABLE "_sider_v_blocks_split" CASCADE;
  DROP TABLE "_sider_v_blocks_values_steps" CASCADE;
  DROP TABLE "_sider_v_blocks_values" CASCADE;
  DROP TABLE "_sider_v_blocks_team_members" CASCADE;
  DROP TABLE "_sider_v_blocks_team" CASCADE;
  DROP TABLE "_sider_v_blocks_staff" CASCADE;
  DROP TABLE "_sider_v_blocks_info_cards_links" CASCADE;
  DROP TABLE "_sider_v_blocks_info_cards" CASCADE;
  DROP TABLE "_sider_v_blocks_info_gallery" CASCADE;
  DROP TABLE "_sider_v_blocks_info" CASCADE;
  DROP TABLE "_sider_v_blocks_quote_form_channels" CASCADE;
  DROP TABLE "_sider_v_blocks_quote_form_needs" CASCADE;
  DROP TABLE "_sider_v_blocks_quote_form" CASCADE;
  DROP TABLE "_sider_v_blocks_locations_items_lines" CASCADE;
  DROP TABLE "_sider_v_blocks_locations_items" CASCADE;
  DROP TABLE "_sider_v_blocks_locations" CASCADE;
  DROP TABLE "_sider_v_blocks_product_gallery" CASCADE;
  DROP TABLE "_sider_v_blocks_product_facts" CASCADE;
  DROP TABLE "_sider_v_blocks_product" CASCADE;
  DROP TABLE "_sider_v_blocks_faq_items_answer" CASCADE;
  DROP TABLE "_sider_v_blocks_faq_items" CASCADE;
  DROP TABLE "_sider_v_blocks_faq" CASCADE;
  DROP TABLE "_sider_v_blocks_next_items" CASCADE;
  DROP TABLE "_sider_v_blocks_next" CASCADE;
  DROP TABLE "_sider_v_blocks_carousel_body" CASCADE;
  DROP TABLE "_sider_v_blocks_carousel_items" CASCADE;
  DROP TABLE "_sider_v_blocks_carousel" CASCADE;
  DROP TABLE "_sider_v" CASCADE;
  DROP TABLE "medier" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "site_menu_children" CASCADE;
  DROP TABLE "site_menu_cards" CASCADE;
  DROP TABLE "site_menu" CASCADE;
  DROP TABLE "site_mega_links" CASCADE;
  DROP TABLE "site_locations_lines" CASCADE;
  DROP TABLE "site_locations" CASCADE;
  DROP TABLE "site_legal" CASCADE;
  DROP TABLE "site_staff_people" CASCADE;
  DROP TABLE "site_staff" CASCADE;
  DROP TABLE "site" CASCADE;
  DROP TABLE "_site_v_version_menu_children" CASCADE;
  DROP TABLE "_site_v_version_menu_cards" CASCADE;
  DROP TABLE "_site_v_version_menu" CASCADE;
  DROP TABLE "_site_v_version_mega_links" CASCADE;
  DROP TABLE "_site_v_version_locations_lines" CASCADE;
  DROP TABLE "_site_v_version_locations" CASCADE;
  DROP TABLE "_site_v_version_legal" CASCADE;
  DROP TABLE "_site_v_version_staff_people" CASCADE;
  DROP TABLE "_site_v_version_staff" CASCADE;
  DROP TABLE "_site_v" CASCADE;
  DROP TYPE "public"."enum_sider_blocks_hero_image_image_background";
  DROP TYPE "public"."enum_sider_blocks_hero_collage_images_background";
  DROP TYPE "public"."enum_sider_blocks_hero_pair_items_image_background";
  DROP TYPE "public"."enum_sider_blocks_hero_pair_items_shape";
  DROP TYPE "public"."enum_sider_blocks_hero_pair_align";
  DROP TYPE "public"."enum_sider_blocks_hero_variant";
  DROP TYPE "public"."enum_sider_blocks_cards_cards_image_background";
  DROP TYPE "public"."enum_sider_blocks_cards_gallery_background";
  DROP TYPE "public"."enum_sider_blocks_cards_variant";
  DROP TYPE "public"."enum_sider_blocks_tiles_tiles_image_background";
  DROP TYPE "public"."enum_sider_blocks_band_variant";
  DROP TYPE "public"."enum_sider_blocks_categories_items_image_background";
  DROP TYPE "public"."enum_sider_blocks_categories_items_ratio";
  DROP TYPE "public"."enum_sider_blocks_categories_items_pill";
  DROP TYPE "public"."enum_sider_blocks_cases_items_image_background";
  DROP TYPE "public"."enum_sider_blocks_cases_items_size";
  DROP TYPE "public"."enum_sider_blocks_case_variant";
  DROP TYPE "public"."enum_sider_blocks_case_image_background";
  DROP TYPE "public"."enum_sider_blocks_case_list_items_image_background";
  DROP TYPE "public"."enum_sider_blocks_product_groups_items_image_background";
  DROP TYPE "public"."enum_sider_blocks_products_items_image_background";
  DROP TYPE "public"."enum_sider_blocks_team_members_photo_background";
  DROP TYPE "public"."enum_sider_blocks_info_gallery_background";
  DROP TYPE "public"."enum_sider_blocks_quote_form_channels_icon";
  DROP TYPE "public"."enum_sider_blocks_product_gallery_background";
  DROP TYPE "public"."enum_sider_blocks_product_gallery_shape";
  DROP TYPE "public"."enum_sider_blocks_faq_variant";
  DROP TYPE "public"."enum_sider_blocks_next_variant";
  DROP TYPE "public"."enum_sider_blocks_carousel_items_image_background";
  DROP TYPE "public"."enum_sider_scale";
  DROP TYPE "public"."enum_sider_status";
  DROP TYPE "public"."enum__sider_v_blocks_hero_image_image_background";
  DROP TYPE "public"."enum__sider_v_blocks_hero_collage_images_background";
  DROP TYPE "public"."enum__sider_v_blocks_hero_pair_items_image_background";
  DROP TYPE "public"."enum__sider_v_blocks_hero_pair_items_shape";
  DROP TYPE "public"."enum__sider_v_blocks_hero_pair_align";
  DROP TYPE "public"."enum__sider_v_blocks_hero_variant";
  DROP TYPE "public"."enum__sider_v_blocks_cards_cards_image_background";
  DROP TYPE "public"."enum__sider_v_blocks_cards_gallery_background";
  DROP TYPE "public"."enum__sider_v_blocks_cards_variant";
  DROP TYPE "public"."enum__sider_v_blocks_tiles_tiles_image_background";
  DROP TYPE "public"."enum__sider_v_blocks_band_variant";
  DROP TYPE "public"."enum__sider_v_blocks_categories_items_image_background";
  DROP TYPE "public"."enum__sider_v_blocks_categories_items_ratio";
  DROP TYPE "public"."enum__sider_v_blocks_categories_items_pill";
  DROP TYPE "public"."enum__sider_v_blocks_cases_items_image_background";
  DROP TYPE "public"."enum__sider_v_blocks_cases_items_size";
  DROP TYPE "public"."enum__sider_v_blocks_case_variant";
  DROP TYPE "public"."enum__sider_v_blocks_case_image_background";
  DROP TYPE "public"."enum__sider_v_blocks_case_list_items_image_background";
  DROP TYPE "public"."enum__sider_v_blocks_product_groups_items_image_background";
  DROP TYPE "public"."enum__sider_v_blocks_products_items_image_background";
  DROP TYPE "public"."enum__sider_v_blocks_team_members_photo_background";
  DROP TYPE "public"."enum__sider_v_blocks_info_gallery_background";
  DROP TYPE "public"."enum__sider_v_blocks_quote_form_channels_icon";
  DROP TYPE "public"."enum__sider_v_blocks_product_gallery_background";
  DROP TYPE "public"."enum__sider_v_blocks_product_gallery_shape";
  DROP TYPE "public"."enum__sider_v_blocks_faq_variant";
  DROP TYPE "public"."enum__sider_v_blocks_next_variant";
  DROP TYPE "public"."enum__sider_v_blocks_carousel_items_image_background";
  DROP TYPE "public"."enum__sider_v_version_scale";
  DROP TYPE "public"."enum__sider_v_version_status";
  DROP TYPE "public"."enum_users_rolle";
  DROP TYPE "public"."enum_site_status";
  DROP TYPE "public"."enum__site_v_version_status";`)
}
