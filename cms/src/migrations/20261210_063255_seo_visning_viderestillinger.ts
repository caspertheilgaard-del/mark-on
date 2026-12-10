import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_sider_blocks_hero_image_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_sider_blocks_hero_swap_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_sider_blocks_hero_collage_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_sider_blocks_hero_pair_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_sider_blocks_hero_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_sider_blocks_hero_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_sider_blocks_cards_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_sider_blocks_cards_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_sider_blocks_cards_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_sider_blocks_tiles_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_sider_blocks_tiles_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_sider_blocks_tiles_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_sider_blocks_band_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_sider_blocks_band_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_sider_blocks_categories_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_sider_blocks_categories_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_sider_blocks_categories_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_sider_blocks_logos_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_sider_blocks_cases_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_sider_blocks_cases_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_sider_blocks_quote_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_sider_blocks_case_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_sider_blocks_case_list_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_sider_blocks_case_list_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_sider_blocks_features_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_sider_blocks_features_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_sider_blocks_features_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_sider_blocks_product_groups_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_sider_blocks_product_groups_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_sider_blocks_product_groups_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_sider_blocks_products_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_sider_blocks_products_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_sider_blocks_products_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_sider_blocks_split_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_sider_blocks_split_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_sider_blocks_values_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_sider_blocks_values_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_sider_blocks_values_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_sider_blocks_team_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_sider_blocks_team_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_sider_blocks_team_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_sider_blocks_staff_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_sider_blocks_staff_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_sider_blocks_staff_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_sider_blocks_info_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_sider_blocks_info_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_sider_blocks_quote_form_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_sider_blocks_quote_form_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_sider_blocks_locations_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_sider_blocks_locations_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_sider_blocks_product_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_sider_blocks_product_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_sider_blocks_faq_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_sider_blocks_faq_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_sider_blocks_faq_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_sider_blocks_next_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_sider_blocks_next_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_sider_blocks_carousel_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_sider_blocks_carousel_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_sider_blocks_carousel_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__sider_v_blocks_hero_image_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__sider_v_blocks_hero_swap_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__sider_v_blocks_hero_collage_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__sider_v_blocks_hero_pair_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__sider_v_blocks_hero_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__sider_v_blocks_hero_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__sider_v_blocks_cards_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__sider_v_blocks_cards_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__sider_v_blocks_cards_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__sider_v_blocks_tiles_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__sider_v_blocks_tiles_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__sider_v_blocks_tiles_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__sider_v_blocks_band_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__sider_v_blocks_band_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__sider_v_blocks_categories_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__sider_v_blocks_categories_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__sider_v_blocks_categories_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__sider_v_blocks_logos_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__sider_v_blocks_cases_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__sider_v_blocks_cases_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__sider_v_blocks_quote_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__sider_v_blocks_case_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__sider_v_blocks_case_list_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__sider_v_blocks_case_list_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__sider_v_blocks_features_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__sider_v_blocks_features_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__sider_v_blocks_features_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__sider_v_blocks_product_groups_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__sider_v_blocks_product_groups_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__sider_v_blocks_product_groups_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__sider_v_blocks_products_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__sider_v_blocks_products_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__sider_v_blocks_products_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__sider_v_blocks_split_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__sider_v_blocks_split_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__sider_v_blocks_values_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__sider_v_blocks_values_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__sider_v_blocks_values_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__sider_v_blocks_team_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__sider_v_blocks_team_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__sider_v_blocks_team_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__sider_v_blocks_staff_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__sider_v_blocks_staff_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__sider_v_blocks_staff_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__sider_v_blocks_info_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__sider_v_blocks_info_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__sider_v_blocks_quote_form_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__sider_v_blocks_quote_form_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__sider_v_blocks_locations_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__sider_v_blocks_locations_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__sider_v_blocks_product_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__sider_v_blocks_product_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__sider_v_blocks_faq_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__sider_v_blocks_faq_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__sider_v_blocks_faq_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__sider_v_blocks_next_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__sider_v_blocks_next_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__sider_v_blocks_carousel_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__sider_v_blocks_carousel_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__sider_v_blocks_carousel_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_viderestillinger_type" AS ENUM('301', '302');
  CREATE TABLE "sider_blocks_hero_image_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_sider_blocks_hero_image_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "sider_blocks_hero_swap_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_sider_blocks_hero_swap_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "sider_blocks_hero_collage_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_sider_blocks_hero_collage_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "sider_blocks_hero_pair_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_sider_blocks_hero_pair_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "sider_blocks_hero_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_sider_blocks_hero_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "sider_blocks_cards_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_sider_blocks_cards_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "sider_blocks_tiles_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_sider_blocks_tiles_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "sider_blocks_band_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_sider_blocks_band_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "sider_blocks_categories_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_sider_blocks_categories_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "sider_blocks_logos_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_sider_blocks_logos_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "sider_blocks_cases_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_sider_blocks_cases_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "sider_blocks_quote_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_sider_blocks_quote_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "sider_blocks_case_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_sider_blocks_case_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "sider_blocks_case_list_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_sider_blocks_case_list_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "sider_blocks_features_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_sider_blocks_features_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "sider_blocks_product_groups_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_sider_blocks_product_groups_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "sider_blocks_products_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_sider_blocks_products_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "sider_blocks_split_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_sider_blocks_split_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "sider_blocks_values_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_sider_blocks_values_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "sider_blocks_team_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_sider_blocks_team_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "sider_blocks_staff_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_sider_blocks_staff_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "sider_blocks_info_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_sider_blocks_info_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "sider_blocks_quote_form_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_sider_blocks_quote_form_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "sider_blocks_locations_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_sider_blocks_locations_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "sider_blocks_product_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_sider_blocks_product_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "sider_blocks_faq_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_sider_blocks_faq_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "sider_blocks_next_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_sider_blocks_next_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "sider_blocks_carousel_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_sider_blocks_carousel_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_sider_v_blocks_hero_image_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__sider_v_blocks_hero_image_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_sider_v_blocks_hero_swap_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__sider_v_blocks_hero_swap_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_sider_v_blocks_hero_collage_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__sider_v_blocks_hero_collage_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_sider_v_blocks_hero_pair_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__sider_v_blocks_hero_pair_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_sider_v_blocks_hero_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__sider_v_blocks_hero_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_sider_v_blocks_cards_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__sider_v_blocks_cards_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_sider_v_blocks_tiles_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__sider_v_blocks_tiles_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_sider_v_blocks_band_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__sider_v_blocks_band_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_sider_v_blocks_categories_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__sider_v_blocks_categories_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_sider_v_blocks_logos_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__sider_v_blocks_logos_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_sider_v_blocks_cases_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__sider_v_blocks_cases_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_sider_v_blocks_quote_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__sider_v_blocks_quote_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_sider_v_blocks_case_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__sider_v_blocks_case_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_sider_v_blocks_case_list_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__sider_v_blocks_case_list_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_sider_v_blocks_features_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__sider_v_blocks_features_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_sider_v_blocks_product_groups_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__sider_v_blocks_product_groups_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_sider_v_blocks_products_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__sider_v_blocks_products_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_sider_v_blocks_split_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__sider_v_blocks_split_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_sider_v_blocks_values_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__sider_v_blocks_values_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_sider_v_blocks_team_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__sider_v_blocks_team_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_sider_v_blocks_staff_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__sider_v_blocks_staff_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_sider_v_blocks_info_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__sider_v_blocks_info_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_sider_v_blocks_quote_form_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__sider_v_blocks_quote_form_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_sider_v_blocks_locations_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__sider_v_blocks_locations_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_sider_v_blocks_product_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__sider_v_blocks_product_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_sider_v_blocks_faq_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__sider_v_blocks_faq_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_sider_v_blocks_next_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__sider_v_blocks_next_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_sider_v_blocks_carousel_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__sider_v_blocks_carousel_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "viderestillinger" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"fra" varchar NOT NULL,
  	"til" varchar NOT NULL,
  	"type" "enum_viderestillinger_type" DEFAULT '301' NOT NULL,
  	"aktiv" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "site_seo_same_as" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"linje" varchar
  );
  
  CREATE TABLE "_site_v_version_seo_same_as" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"linje" varchar,
  	"_uuid" varchar
  );
  
  ALTER TABLE "sider_blocks_hero" ADD COLUMN "heading_level" "enum_sider_blocks_hero_heading_level";
  ALTER TABLE "sider_blocks_cards" ADD COLUMN "heading_level" "enum_sider_blocks_cards_heading_level";
  ALTER TABLE "sider_blocks_cards" ADD COLUMN "subheading_level" "enum_sider_blocks_cards_subheading_level";
  ALTER TABLE "sider_blocks_tiles" ADD COLUMN "heading_level" "enum_sider_blocks_tiles_heading_level";
  ALTER TABLE "sider_blocks_tiles" ADD COLUMN "subheading_level" "enum_sider_blocks_tiles_subheading_level";
  ALTER TABLE "sider_blocks_band" ADD COLUMN "heading_level" "enum_sider_blocks_band_heading_level";
  ALTER TABLE "sider_blocks_categories" ADD COLUMN "heading_level" "enum_sider_blocks_categories_heading_level";
  ALTER TABLE "sider_blocks_categories" ADD COLUMN "subheading_level" "enum_sider_blocks_categories_subheading_level";
  ALTER TABLE "sider_blocks_cases" ADD COLUMN "heading_level" "enum_sider_blocks_cases_heading_level";
  ALTER TABLE "sider_blocks_case_list" ADD COLUMN "heading_level" "enum_sider_blocks_case_list_heading_level";
  ALTER TABLE "sider_blocks_features" ADD COLUMN "heading_level" "enum_sider_blocks_features_heading_level";
  ALTER TABLE "sider_blocks_features" ADD COLUMN "subheading_level" "enum_sider_blocks_features_subheading_level";
  ALTER TABLE "sider_blocks_product_groups" ADD COLUMN "heading_level" "enum_sider_blocks_product_groups_heading_level";
  ALTER TABLE "sider_blocks_product_groups" ADD COLUMN "subheading_level" "enum_sider_blocks_product_groups_subheading_level";
  ALTER TABLE "sider_blocks_products" ADD COLUMN "heading_level" "enum_sider_blocks_products_heading_level";
  ALTER TABLE "sider_blocks_products" ADD COLUMN "subheading_level" "enum_sider_blocks_products_subheading_level";
  ALTER TABLE "sider_blocks_split" ADD COLUMN "heading_level" "enum_sider_blocks_split_heading_level";
  ALTER TABLE "sider_blocks_values" ADD COLUMN "heading_level" "enum_sider_blocks_values_heading_level";
  ALTER TABLE "sider_blocks_values" ADD COLUMN "subheading_level" "enum_sider_blocks_values_subheading_level";
  ALTER TABLE "sider_blocks_team" ADD COLUMN "heading_level" "enum_sider_blocks_team_heading_level";
  ALTER TABLE "sider_blocks_team" ADD COLUMN "subheading_level" "enum_sider_blocks_team_subheading_level";
  ALTER TABLE "sider_blocks_staff" ADD COLUMN "heading_level" "enum_sider_blocks_staff_heading_level";
  ALTER TABLE "sider_blocks_staff" ADD COLUMN "subheading_level" "enum_sider_blocks_staff_subheading_level";
  ALTER TABLE "sider_blocks_info" ADD COLUMN "subheading_level" "enum_sider_blocks_info_subheading_level";
  ALTER TABLE "sider_blocks_quote_form" ADD COLUMN "heading_level" "enum_sider_blocks_quote_form_heading_level";
  ALTER TABLE "sider_blocks_locations" ADD COLUMN "subheading_level" "enum_sider_blocks_locations_subheading_level";
  ALTER TABLE "sider_blocks_product" ADD COLUMN "heading_level" "enum_sider_blocks_product_heading_level";
  ALTER TABLE "sider_blocks_faq" ADD COLUMN "heading_level" "enum_sider_blocks_faq_heading_level";
  ALTER TABLE "sider_blocks_faq" ADD COLUMN "subheading_level" "enum_sider_blocks_faq_subheading_level";
  ALTER TABLE "sider_blocks_next" ADD COLUMN "heading_level" "enum_sider_blocks_next_heading_level";
  ALTER TABLE "sider_blocks_carousel" ADD COLUMN "heading_level" "enum_sider_blocks_carousel_heading_level";
  ALTER TABLE "sider_blocks_carousel" ADD COLUMN "subheading_level" "enum_sider_blocks_carousel_subheading_level";
  ALTER TABLE "sider" ADD COLUMN "seo_summary" varchar;
  ALTER TABLE "sider" ADD COLUMN "seo_og_image_id" integer;
  ALTER TABLE "sider" ADD COLUMN "seo_og_title" varchar;
  ALTER TABLE "sider" ADD COLUMN "seo_og_description" varchar;
  ALTER TABLE "sider" ADD COLUMN "seo_canonical" varchar;
  ALTER TABLE "sider" ADD COLUMN "seo_noindex" boolean DEFAULT false;
  ALTER TABLE "sider" ADD COLUMN "kampagne" boolean DEFAULT false;
  ALTER TABLE "_sider_v_blocks_hero" ADD COLUMN "heading_level" "enum__sider_v_blocks_hero_heading_level";
  ALTER TABLE "_sider_v_blocks_cards" ADD COLUMN "heading_level" "enum__sider_v_blocks_cards_heading_level";
  ALTER TABLE "_sider_v_blocks_cards" ADD COLUMN "subheading_level" "enum__sider_v_blocks_cards_subheading_level";
  ALTER TABLE "_sider_v_blocks_tiles" ADD COLUMN "heading_level" "enum__sider_v_blocks_tiles_heading_level";
  ALTER TABLE "_sider_v_blocks_tiles" ADD COLUMN "subheading_level" "enum__sider_v_blocks_tiles_subheading_level";
  ALTER TABLE "_sider_v_blocks_band" ADD COLUMN "heading_level" "enum__sider_v_blocks_band_heading_level";
  ALTER TABLE "_sider_v_blocks_categories" ADD COLUMN "heading_level" "enum__sider_v_blocks_categories_heading_level";
  ALTER TABLE "_sider_v_blocks_categories" ADD COLUMN "subheading_level" "enum__sider_v_blocks_categories_subheading_level";
  ALTER TABLE "_sider_v_blocks_cases" ADD COLUMN "heading_level" "enum__sider_v_blocks_cases_heading_level";
  ALTER TABLE "_sider_v_blocks_case_list" ADD COLUMN "heading_level" "enum__sider_v_blocks_case_list_heading_level";
  ALTER TABLE "_sider_v_blocks_features" ADD COLUMN "heading_level" "enum__sider_v_blocks_features_heading_level";
  ALTER TABLE "_sider_v_blocks_features" ADD COLUMN "subheading_level" "enum__sider_v_blocks_features_subheading_level";
  ALTER TABLE "_sider_v_blocks_product_groups" ADD COLUMN "heading_level" "enum__sider_v_blocks_product_groups_heading_level";
  ALTER TABLE "_sider_v_blocks_product_groups" ADD COLUMN "subheading_level" "enum__sider_v_blocks_product_groups_subheading_level";
  ALTER TABLE "_sider_v_blocks_products" ADD COLUMN "heading_level" "enum__sider_v_blocks_products_heading_level";
  ALTER TABLE "_sider_v_blocks_products" ADD COLUMN "subheading_level" "enum__sider_v_blocks_products_subheading_level";
  ALTER TABLE "_sider_v_blocks_split" ADD COLUMN "heading_level" "enum__sider_v_blocks_split_heading_level";
  ALTER TABLE "_sider_v_blocks_values" ADD COLUMN "heading_level" "enum__sider_v_blocks_values_heading_level";
  ALTER TABLE "_sider_v_blocks_values" ADD COLUMN "subheading_level" "enum__sider_v_blocks_values_subheading_level";
  ALTER TABLE "_sider_v_blocks_team" ADD COLUMN "heading_level" "enum__sider_v_blocks_team_heading_level";
  ALTER TABLE "_sider_v_blocks_team" ADD COLUMN "subheading_level" "enum__sider_v_blocks_team_subheading_level";
  ALTER TABLE "_sider_v_blocks_staff" ADD COLUMN "heading_level" "enum__sider_v_blocks_staff_heading_level";
  ALTER TABLE "_sider_v_blocks_staff" ADD COLUMN "subheading_level" "enum__sider_v_blocks_staff_subheading_level";
  ALTER TABLE "_sider_v_blocks_info" ADD COLUMN "subheading_level" "enum__sider_v_blocks_info_subheading_level";
  ALTER TABLE "_sider_v_blocks_quote_form" ADD COLUMN "heading_level" "enum__sider_v_blocks_quote_form_heading_level";
  ALTER TABLE "_sider_v_blocks_locations" ADD COLUMN "subheading_level" "enum__sider_v_blocks_locations_subheading_level";
  ALTER TABLE "_sider_v_blocks_product" ADD COLUMN "heading_level" "enum__sider_v_blocks_product_heading_level";
  ALTER TABLE "_sider_v_blocks_faq" ADD COLUMN "heading_level" "enum__sider_v_blocks_faq_heading_level";
  ALTER TABLE "_sider_v_blocks_faq" ADD COLUMN "subheading_level" "enum__sider_v_blocks_faq_subheading_level";
  ALTER TABLE "_sider_v_blocks_next" ADD COLUMN "heading_level" "enum__sider_v_blocks_next_heading_level";
  ALTER TABLE "_sider_v_blocks_carousel" ADD COLUMN "heading_level" "enum__sider_v_blocks_carousel_heading_level";
  ALTER TABLE "_sider_v_blocks_carousel" ADD COLUMN "subheading_level" "enum__sider_v_blocks_carousel_subheading_level";
  ALTER TABLE "_sider_v" ADD COLUMN "version_seo_summary" varchar;
  ALTER TABLE "_sider_v" ADD COLUMN "version_seo_og_image_id" integer;
  ALTER TABLE "_sider_v" ADD COLUMN "version_seo_og_title" varchar;
  ALTER TABLE "_sider_v" ADD COLUMN "version_seo_og_description" varchar;
  ALTER TABLE "_sider_v" ADD COLUMN "version_seo_canonical" varchar;
  ALTER TABLE "_sider_v" ADD COLUMN "version_seo_noindex" boolean DEFAULT false;
  ALTER TABLE "_sider_v" ADD COLUMN "version_kampagne" boolean DEFAULT false;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "viderestillinger_id" integer;
  ALTER TABLE "site" ADD COLUMN "seo_site_name" varchar;
  ALTER TABLE "site" ADD COLUMN "seo_site_url" varchar;
  ALTER TABLE "site" ADD COLUMN "seo_default_og_image_id" integer;
  ALTER TABLE "site" ADD COLUMN "seo_legal_name" varchar;
  ALTER TABLE "site" ADD COLUMN "seo_vat_id" varchar;
  ALTER TABLE "site" ADD COLUMN "seo_description" varchar;
  ALTER TABLE "_site_v" ADD COLUMN "version_seo_site_name" varchar;
  ALTER TABLE "_site_v" ADD COLUMN "version_seo_site_url" varchar;
  ALTER TABLE "_site_v" ADD COLUMN "version_seo_default_og_image_id" integer;
  ALTER TABLE "_site_v" ADD COLUMN "version_seo_legal_name" varchar;
  ALTER TABLE "_site_v" ADD COLUMN "version_seo_vat_id" varchar;
  ALTER TABLE "_site_v" ADD COLUMN "version_seo_description" varchar;
  ALTER TABLE "sider_blocks_hero_image_hide_on" ADD CONSTRAINT "sider_blocks_hero_image_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."sider_blocks_hero_image"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_hero_swap_hide_on" ADD CONSTRAINT "sider_blocks_hero_swap_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."sider_blocks_hero_swap"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_hero_collage_hide_on" ADD CONSTRAINT "sider_blocks_hero_collage_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."sider_blocks_hero_collage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_hero_pair_hide_on" ADD CONSTRAINT "sider_blocks_hero_pair_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."sider_blocks_hero_pair"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_hero_hide_on" ADD CONSTRAINT "sider_blocks_hero_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."sider_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_cards_hide_on" ADD CONSTRAINT "sider_blocks_cards_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."sider_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_tiles_hide_on" ADD CONSTRAINT "sider_blocks_tiles_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."sider_blocks_tiles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_band_hide_on" ADD CONSTRAINT "sider_blocks_band_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."sider_blocks_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_categories_hide_on" ADD CONSTRAINT "sider_blocks_categories_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."sider_blocks_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_logos_hide_on" ADD CONSTRAINT "sider_blocks_logos_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."sider_blocks_logos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_cases_hide_on" ADD CONSTRAINT "sider_blocks_cases_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."sider_blocks_cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_quote_hide_on" ADD CONSTRAINT "sider_blocks_quote_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."sider_blocks_quote"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_case_hide_on" ADD CONSTRAINT "sider_blocks_case_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."sider_blocks_case"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_case_list_hide_on" ADD CONSTRAINT "sider_blocks_case_list_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."sider_blocks_case_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_features_hide_on" ADD CONSTRAINT "sider_blocks_features_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."sider_blocks_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_product_groups_hide_on" ADD CONSTRAINT "sider_blocks_product_groups_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."sider_blocks_product_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_products_hide_on" ADD CONSTRAINT "sider_blocks_products_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."sider_blocks_products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_split_hide_on" ADD CONSTRAINT "sider_blocks_split_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."sider_blocks_split"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_values_hide_on" ADD CONSTRAINT "sider_blocks_values_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."sider_blocks_values"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_team_hide_on" ADD CONSTRAINT "sider_blocks_team_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."sider_blocks_team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_staff_hide_on" ADD CONSTRAINT "sider_blocks_staff_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."sider_blocks_staff"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_info_hide_on" ADD CONSTRAINT "sider_blocks_info_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."sider_blocks_info"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_quote_form_hide_on" ADD CONSTRAINT "sider_blocks_quote_form_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."sider_blocks_quote_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_locations_hide_on" ADD CONSTRAINT "sider_blocks_locations_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."sider_blocks_locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_product_hide_on" ADD CONSTRAINT "sider_blocks_product_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."sider_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_faq_hide_on" ADD CONSTRAINT "sider_blocks_faq_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."sider_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_next_hide_on" ADD CONSTRAINT "sider_blocks_next_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."sider_blocks_next"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_blocks_carousel_hide_on" ADD CONSTRAINT "sider_blocks_carousel_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."sider_blocks_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_hero_image_hide_on" ADD CONSTRAINT "_sider_v_blocks_hero_image_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_sider_v_blocks_hero_image"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_hero_swap_hide_on" ADD CONSTRAINT "_sider_v_blocks_hero_swap_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_sider_v_blocks_hero_swap"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_hero_collage_hide_on" ADD CONSTRAINT "_sider_v_blocks_hero_collage_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_sider_v_blocks_hero_collage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_hero_pair_hide_on" ADD CONSTRAINT "_sider_v_blocks_hero_pair_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_sider_v_blocks_hero_pair"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_hero_hide_on" ADD CONSTRAINT "_sider_v_blocks_hero_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_sider_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_cards_hide_on" ADD CONSTRAINT "_sider_v_blocks_cards_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_sider_v_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_tiles_hide_on" ADD CONSTRAINT "_sider_v_blocks_tiles_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_sider_v_blocks_tiles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_band_hide_on" ADD CONSTRAINT "_sider_v_blocks_band_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_sider_v_blocks_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_categories_hide_on" ADD CONSTRAINT "_sider_v_blocks_categories_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_sider_v_blocks_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_logos_hide_on" ADD CONSTRAINT "_sider_v_blocks_logos_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_sider_v_blocks_logos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_cases_hide_on" ADD CONSTRAINT "_sider_v_blocks_cases_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_sider_v_blocks_cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_quote_hide_on" ADD CONSTRAINT "_sider_v_blocks_quote_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_sider_v_blocks_quote"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_case_hide_on" ADD CONSTRAINT "_sider_v_blocks_case_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_sider_v_blocks_case"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_case_list_hide_on" ADD CONSTRAINT "_sider_v_blocks_case_list_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_sider_v_blocks_case_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_features_hide_on" ADD CONSTRAINT "_sider_v_blocks_features_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_sider_v_blocks_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_product_groups_hide_on" ADD CONSTRAINT "_sider_v_blocks_product_groups_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_sider_v_blocks_product_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_products_hide_on" ADD CONSTRAINT "_sider_v_blocks_products_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_sider_v_blocks_products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_split_hide_on" ADD CONSTRAINT "_sider_v_blocks_split_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_sider_v_blocks_split"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_values_hide_on" ADD CONSTRAINT "_sider_v_blocks_values_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_sider_v_blocks_values"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_team_hide_on" ADD CONSTRAINT "_sider_v_blocks_team_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_sider_v_blocks_team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_staff_hide_on" ADD CONSTRAINT "_sider_v_blocks_staff_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_sider_v_blocks_staff"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_info_hide_on" ADD CONSTRAINT "_sider_v_blocks_info_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_sider_v_blocks_info"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_quote_form_hide_on" ADD CONSTRAINT "_sider_v_blocks_quote_form_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_sider_v_blocks_quote_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_locations_hide_on" ADD CONSTRAINT "_sider_v_blocks_locations_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_sider_v_blocks_locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_product_hide_on" ADD CONSTRAINT "_sider_v_blocks_product_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_sider_v_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_faq_hide_on" ADD CONSTRAINT "_sider_v_blocks_faq_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_sider_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_next_hide_on" ADD CONSTRAINT "_sider_v_blocks_next_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_sider_v_blocks_next"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_carousel_hide_on" ADD CONSTRAINT "_sider_v_blocks_carousel_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_sider_v_blocks_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_seo_same_as" ADD CONSTRAINT "site_seo_same_as_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_v_version_seo_same_as" ADD CONSTRAINT "_site_v_version_seo_same_as_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "sider_blocks_hero_image_hide_on_order_idx" ON "sider_blocks_hero_image_hide_on" USING btree ("order");
  CREATE INDEX "sider_blocks_hero_image_hide_on_parent_idx" ON "sider_blocks_hero_image_hide_on" USING btree ("parent_id");
  CREATE INDEX "sider_blocks_hero_swap_hide_on_order_idx" ON "sider_blocks_hero_swap_hide_on" USING btree ("order");
  CREATE INDEX "sider_blocks_hero_swap_hide_on_parent_idx" ON "sider_blocks_hero_swap_hide_on" USING btree ("parent_id");
  CREATE INDEX "sider_blocks_hero_collage_hide_on_order_idx" ON "sider_blocks_hero_collage_hide_on" USING btree ("order");
  CREATE INDEX "sider_blocks_hero_collage_hide_on_parent_idx" ON "sider_blocks_hero_collage_hide_on" USING btree ("parent_id");
  CREATE INDEX "sider_blocks_hero_pair_hide_on_order_idx" ON "sider_blocks_hero_pair_hide_on" USING btree ("order");
  CREATE INDEX "sider_blocks_hero_pair_hide_on_parent_idx" ON "sider_blocks_hero_pair_hide_on" USING btree ("parent_id");
  CREATE INDEX "sider_blocks_hero_hide_on_order_idx" ON "sider_blocks_hero_hide_on" USING btree ("order");
  CREATE INDEX "sider_blocks_hero_hide_on_parent_idx" ON "sider_blocks_hero_hide_on" USING btree ("parent_id");
  CREATE INDEX "sider_blocks_cards_hide_on_order_idx" ON "sider_blocks_cards_hide_on" USING btree ("order");
  CREATE INDEX "sider_blocks_cards_hide_on_parent_idx" ON "sider_blocks_cards_hide_on" USING btree ("parent_id");
  CREATE INDEX "sider_blocks_tiles_hide_on_order_idx" ON "sider_blocks_tiles_hide_on" USING btree ("order");
  CREATE INDEX "sider_blocks_tiles_hide_on_parent_idx" ON "sider_blocks_tiles_hide_on" USING btree ("parent_id");
  CREATE INDEX "sider_blocks_band_hide_on_order_idx" ON "sider_blocks_band_hide_on" USING btree ("order");
  CREATE INDEX "sider_blocks_band_hide_on_parent_idx" ON "sider_blocks_band_hide_on" USING btree ("parent_id");
  CREATE INDEX "sider_blocks_categories_hide_on_order_idx" ON "sider_blocks_categories_hide_on" USING btree ("order");
  CREATE INDEX "sider_blocks_categories_hide_on_parent_idx" ON "sider_blocks_categories_hide_on" USING btree ("parent_id");
  CREATE INDEX "sider_blocks_logos_hide_on_order_idx" ON "sider_blocks_logos_hide_on" USING btree ("order");
  CREATE INDEX "sider_blocks_logos_hide_on_parent_idx" ON "sider_blocks_logos_hide_on" USING btree ("parent_id");
  CREATE INDEX "sider_blocks_cases_hide_on_order_idx" ON "sider_blocks_cases_hide_on" USING btree ("order");
  CREATE INDEX "sider_blocks_cases_hide_on_parent_idx" ON "sider_blocks_cases_hide_on" USING btree ("parent_id");
  CREATE INDEX "sider_blocks_quote_hide_on_order_idx" ON "sider_blocks_quote_hide_on" USING btree ("order");
  CREATE INDEX "sider_blocks_quote_hide_on_parent_idx" ON "sider_blocks_quote_hide_on" USING btree ("parent_id");
  CREATE INDEX "sider_blocks_case_hide_on_order_idx" ON "sider_blocks_case_hide_on" USING btree ("order");
  CREATE INDEX "sider_blocks_case_hide_on_parent_idx" ON "sider_blocks_case_hide_on" USING btree ("parent_id");
  CREATE INDEX "sider_blocks_case_list_hide_on_order_idx" ON "sider_blocks_case_list_hide_on" USING btree ("order");
  CREATE INDEX "sider_blocks_case_list_hide_on_parent_idx" ON "sider_blocks_case_list_hide_on" USING btree ("parent_id");
  CREATE INDEX "sider_blocks_features_hide_on_order_idx" ON "sider_blocks_features_hide_on" USING btree ("order");
  CREATE INDEX "sider_blocks_features_hide_on_parent_idx" ON "sider_blocks_features_hide_on" USING btree ("parent_id");
  CREATE INDEX "sider_blocks_product_groups_hide_on_order_idx" ON "sider_blocks_product_groups_hide_on" USING btree ("order");
  CREATE INDEX "sider_blocks_product_groups_hide_on_parent_idx" ON "sider_blocks_product_groups_hide_on" USING btree ("parent_id");
  CREATE INDEX "sider_blocks_products_hide_on_order_idx" ON "sider_blocks_products_hide_on" USING btree ("order");
  CREATE INDEX "sider_blocks_products_hide_on_parent_idx" ON "sider_blocks_products_hide_on" USING btree ("parent_id");
  CREATE INDEX "sider_blocks_split_hide_on_order_idx" ON "sider_blocks_split_hide_on" USING btree ("order");
  CREATE INDEX "sider_blocks_split_hide_on_parent_idx" ON "sider_blocks_split_hide_on" USING btree ("parent_id");
  CREATE INDEX "sider_blocks_values_hide_on_order_idx" ON "sider_blocks_values_hide_on" USING btree ("order");
  CREATE INDEX "sider_blocks_values_hide_on_parent_idx" ON "sider_blocks_values_hide_on" USING btree ("parent_id");
  CREATE INDEX "sider_blocks_team_hide_on_order_idx" ON "sider_blocks_team_hide_on" USING btree ("order");
  CREATE INDEX "sider_blocks_team_hide_on_parent_idx" ON "sider_blocks_team_hide_on" USING btree ("parent_id");
  CREATE INDEX "sider_blocks_staff_hide_on_order_idx" ON "sider_blocks_staff_hide_on" USING btree ("order");
  CREATE INDEX "sider_blocks_staff_hide_on_parent_idx" ON "sider_blocks_staff_hide_on" USING btree ("parent_id");
  CREATE INDEX "sider_blocks_info_hide_on_order_idx" ON "sider_blocks_info_hide_on" USING btree ("order");
  CREATE INDEX "sider_blocks_info_hide_on_parent_idx" ON "sider_blocks_info_hide_on" USING btree ("parent_id");
  CREATE INDEX "sider_blocks_quote_form_hide_on_order_idx" ON "sider_blocks_quote_form_hide_on" USING btree ("order");
  CREATE INDEX "sider_blocks_quote_form_hide_on_parent_idx" ON "sider_blocks_quote_form_hide_on" USING btree ("parent_id");
  CREATE INDEX "sider_blocks_locations_hide_on_order_idx" ON "sider_blocks_locations_hide_on" USING btree ("order");
  CREATE INDEX "sider_blocks_locations_hide_on_parent_idx" ON "sider_blocks_locations_hide_on" USING btree ("parent_id");
  CREATE INDEX "sider_blocks_product_hide_on_order_idx" ON "sider_blocks_product_hide_on" USING btree ("order");
  CREATE INDEX "sider_blocks_product_hide_on_parent_idx" ON "sider_blocks_product_hide_on" USING btree ("parent_id");
  CREATE INDEX "sider_blocks_faq_hide_on_order_idx" ON "sider_blocks_faq_hide_on" USING btree ("order");
  CREATE INDEX "sider_blocks_faq_hide_on_parent_idx" ON "sider_blocks_faq_hide_on" USING btree ("parent_id");
  CREATE INDEX "sider_blocks_next_hide_on_order_idx" ON "sider_blocks_next_hide_on" USING btree ("order");
  CREATE INDEX "sider_blocks_next_hide_on_parent_idx" ON "sider_blocks_next_hide_on" USING btree ("parent_id");
  CREATE INDEX "sider_blocks_carousel_hide_on_order_idx" ON "sider_blocks_carousel_hide_on" USING btree ("order");
  CREATE INDEX "sider_blocks_carousel_hide_on_parent_idx" ON "sider_blocks_carousel_hide_on" USING btree ("parent_id");
  CREATE INDEX "_sider_v_blocks_hero_image_hide_on_order_idx" ON "_sider_v_blocks_hero_image_hide_on" USING btree ("order");
  CREATE INDEX "_sider_v_blocks_hero_image_hide_on_parent_idx" ON "_sider_v_blocks_hero_image_hide_on" USING btree ("parent_id");
  CREATE INDEX "_sider_v_blocks_hero_swap_hide_on_order_idx" ON "_sider_v_blocks_hero_swap_hide_on" USING btree ("order");
  CREATE INDEX "_sider_v_blocks_hero_swap_hide_on_parent_idx" ON "_sider_v_blocks_hero_swap_hide_on" USING btree ("parent_id");
  CREATE INDEX "_sider_v_blocks_hero_collage_hide_on_order_idx" ON "_sider_v_blocks_hero_collage_hide_on" USING btree ("order");
  CREATE INDEX "_sider_v_blocks_hero_collage_hide_on_parent_idx" ON "_sider_v_blocks_hero_collage_hide_on" USING btree ("parent_id");
  CREATE INDEX "_sider_v_blocks_hero_pair_hide_on_order_idx" ON "_sider_v_blocks_hero_pair_hide_on" USING btree ("order");
  CREATE INDEX "_sider_v_blocks_hero_pair_hide_on_parent_idx" ON "_sider_v_blocks_hero_pair_hide_on" USING btree ("parent_id");
  CREATE INDEX "_sider_v_blocks_hero_hide_on_order_idx" ON "_sider_v_blocks_hero_hide_on" USING btree ("order");
  CREATE INDEX "_sider_v_blocks_hero_hide_on_parent_idx" ON "_sider_v_blocks_hero_hide_on" USING btree ("parent_id");
  CREATE INDEX "_sider_v_blocks_cards_hide_on_order_idx" ON "_sider_v_blocks_cards_hide_on" USING btree ("order");
  CREATE INDEX "_sider_v_blocks_cards_hide_on_parent_idx" ON "_sider_v_blocks_cards_hide_on" USING btree ("parent_id");
  CREATE INDEX "_sider_v_blocks_tiles_hide_on_order_idx" ON "_sider_v_blocks_tiles_hide_on" USING btree ("order");
  CREATE INDEX "_sider_v_blocks_tiles_hide_on_parent_idx" ON "_sider_v_blocks_tiles_hide_on" USING btree ("parent_id");
  CREATE INDEX "_sider_v_blocks_band_hide_on_order_idx" ON "_sider_v_blocks_band_hide_on" USING btree ("order");
  CREATE INDEX "_sider_v_blocks_band_hide_on_parent_idx" ON "_sider_v_blocks_band_hide_on" USING btree ("parent_id");
  CREATE INDEX "_sider_v_blocks_categories_hide_on_order_idx" ON "_sider_v_blocks_categories_hide_on" USING btree ("order");
  CREATE INDEX "_sider_v_blocks_categories_hide_on_parent_idx" ON "_sider_v_blocks_categories_hide_on" USING btree ("parent_id");
  CREATE INDEX "_sider_v_blocks_logos_hide_on_order_idx" ON "_sider_v_blocks_logos_hide_on" USING btree ("order");
  CREATE INDEX "_sider_v_blocks_logos_hide_on_parent_idx" ON "_sider_v_blocks_logos_hide_on" USING btree ("parent_id");
  CREATE INDEX "_sider_v_blocks_cases_hide_on_order_idx" ON "_sider_v_blocks_cases_hide_on" USING btree ("order");
  CREATE INDEX "_sider_v_blocks_cases_hide_on_parent_idx" ON "_sider_v_blocks_cases_hide_on" USING btree ("parent_id");
  CREATE INDEX "_sider_v_blocks_quote_hide_on_order_idx" ON "_sider_v_blocks_quote_hide_on" USING btree ("order");
  CREATE INDEX "_sider_v_blocks_quote_hide_on_parent_idx" ON "_sider_v_blocks_quote_hide_on" USING btree ("parent_id");
  CREATE INDEX "_sider_v_blocks_case_hide_on_order_idx" ON "_sider_v_blocks_case_hide_on" USING btree ("order");
  CREATE INDEX "_sider_v_blocks_case_hide_on_parent_idx" ON "_sider_v_blocks_case_hide_on" USING btree ("parent_id");
  CREATE INDEX "_sider_v_blocks_case_list_hide_on_order_idx" ON "_sider_v_blocks_case_list_hide_on" USING btree ("order");
  CREATE INDEX "_sider_v_blocks_case_list_hide_on_parent_idx" ON "_sider_v_blocks_case_list_hide_on" USING btree ("parent_id");
  CREATE INDEX "_sider_v_blocks_features_hide_on_order_idx" ON "_sider_v_blocks_features_hide_on" USING btree ("order");
  CREATE INDEX "_sider_v_blocks_features_hide_on_parent_idx" ON "_sider_v_blocks_features_hide_on" USING btree ("parent_id");
  CREATE INDEX "_sider_v_blocks_product_groups_hide_on_order_idx" ON "_sider_v_blocks_product_groups_hide_on" USING btree ("order");
  CREATE INDEX "_sider_v_blocks_product_groups_hide_on_parent_idx" ON "_sider_v_blocks_product_groups_hide_on" USING btree ("parent_id");
  CREATE INDEX "_sider_v_blocks_products_hide_on_order_idx" ON "_sider_v_blocks_products_hide_on" USING btree ("order");
  CREATE INDEX "_sider_v_blocks_products_hide_on_parent_idx" ON "_sider_v_blocks_products_hide_on" USING btree ("parent_id");
  CREATE INDEX "_sider_v_blocks_split_hide_on_order_idx" ON "_sider_v_blocks_split_hide_on" USING btree ("order");
  CREATE INDEX "_sider_v_blocks_split_hide_on_parent_idx" ON "_sider_v_blocks_split_hide_on" USING btree ("parent_id");
  CREATE INDEX "_sider_v_blocks_values_hide_on_order_idx" ON "_sider_v_blocks_values_hide_on" USING btree ("order");
  CREATE INDEX "_sider_v_blocks_values_hide_on_parent_idx" ON "_sider_v_blocks_values_hide_on" USING btree ("parent_id");
  CREATE INDEX "_sider_v_blocks_team_hide_on_order_idx" ON "_sider_v_blocks_team_hide_on" USING btree ("order");
  CREATE INDEX "_sider_v_blocks_team_hide_on_parent_idx" ON "_sider_v_blocks_team_hide_on" USING btree ("parent_id");
  CREATE INDEX "_sider_v_blocks_staff_hide_on_order_idx" ON "_sider_v_blocks_staff_hide_on" USING btree ("order");
  CREATE INDEX "_sider_v_blocks_staff_hide_on_parent_idx" ON "_sider_v_blocks_staff_hide_on" USING btree ("parent_id");
  CREATE INDEX "_sider_v_blocks_info_hide_on_order_idx" ON "_sider_v_blocks_info_hide_on" USING btree ("order");
  CREATE INDEX "_sider_v_blocks_info_hide_on_parent_idx" ON "_sider_v_blocks_info_hide_on" USING btree ("parent_id");
  CREATE INDEX "_sider_v_blocks_quote_form_hide_on_order_idx" ON "_sider_v_blocks_quote_form_hide_on" USING btree ("order");
  CREATE INDEX "_sider_v_blocks_quote_form_hide_on_parent_idx" ON "_sider_v_blocks_quote_form_hide_on" USING btree ("parent_id");
  CREATE INDEX "_sider_v_blocks_locations_hide_on_order_idx" ON "_sider_v_blocks_locations_hide_on" USING btree ("order");
  CREATE INDEX "_sider_v_blocks_locations_hide_on_parent_idx" ON "_sider_v_blocks_locations_hide_on" USING btree ("parent_id");
  CREATE INDEX "_sider_v_blocks_product_hide_on_order_idx" ON "_sider_v_blocks_product_hide_on" USING btree ("order");
  CREATE INDEX "_sider_v_blocks_product_hide_on_parent_idx" ON "_sider_v_blocks_product_hide_on" USING btree ("parent_id");
  CREATE INDEX "_sider_v_blocks_faq_hide_on_order_idx" ON "_sider_v_blocks_faq_hide_on" USING btree ("order");
  CREATE INDEX "_sider_v_blocks_faq_hide_on_parent_idx" ON "_sider_v_blocks_faq_hide_on" USING btree ("parent_id");
  CREATE INDEX "_sider_v_blocks_next_hide_on_order_idx" ON "_sider_v_blocks_next_hide_on" USING btree ("order");
  CREATE INDEX "_sider_v_blocks_next_hide_on_parent_idx" ON "_sider_v_blocks_next_hide_on" USING btree ("parent_id");
  CREATE INDEX "_sider_v_blocks_carousel_hide_on_order_idx" ON "_sider_v_blocks_carousel_hide_on" USING btree ("order");
  CREATE INDEX "_sider_v_blocks_carousel_hide_on_parent_idx" ON "_sider_v_blocks_carousel_hide_on" USING btree ("parent_id");
  CREATE UNIQUE INDEX "viderestillinger_fra_idx" ON "viderestillinger" USING btree ("fra");
  CREATE INDEX "viderestillinger_updated_at_idx" ON "viderestillinger" USING btree ("updated_at");
  CREATE INDEX "viderestillinger_created_at_idx" ON "viderestillinger" USING btree ("created_at");
  CREATE INDEX "site_seo_same_as_order_idx" ON "site_seo_same_as" USING btree ("_order");
  CREATE INDEX "site_seo_same_as_parent_id_idx" ON "site_seo_same_as" USING btree ("_parent_id");
  CREATE INDEX "_site_v_version_seo_same_as_order_idx" ON "_site_v_version_seo_same_as" USING btree ("_order");
  CREATE INDEX "_site_v_version_seo_same_as_parent_id_idx" ON "_site_v_version_seo_same_as" USING btree ("_parent_id");
  ALTER TABLE "sider" ADD CONSTRAINT "sider_seo_og_image_id_medier_id_fk" FOREIGN KEY ("seo_og_image_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_sider_v" ADD CONSTRAINT "_sider_v_version_seo_og_image_id_medier_id_fk" FOREIGN KEY ("version_seo_og_image_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_viderestillinger_fk" FOREIGN KEY ("viderestillinger_id") REFERENCES "public"."viderestillinger"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site" ADD CONSTRAINT "site_seo_default_og_image_id_medier_id_fk" FOREIGN KEY ("seo_default_og_image_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_site_v" ADD CONSTRAINT "_site_v_version_seo_default_og_image_id_medier_id_fk" FOREIGN KEY ("version_seo_default_og_image_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "sider_seo_seo_og_image_idx" ON "sider" USING btree ("seo_og_image_id");
  CREATE INDEX "_sider_v_version_seo_version_seo_og_image_idx" ON "_sider_v" USING btree ("version_seo_og_image_id");
  CREATE INDEX "payload_locked_documents_rels_viderestillinger_id_idx" ON "payload_locked_documents_rels" USING btree ("viderestillinger_id");
  CREATE INDEX "site_seo_seo_default_og_image_idx" ON "site" USING btree ("seo_default_og_image_id");
  CREATE INDEX "_site_v_version_seo_version_seo_default_og_image_idx" ON "_site_v" USING btree ("version_seo_default_og_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "sider_blocks_hero_image_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sider_blocks_hero_swap_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sider_blocks_hero_collage_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sider_blocks_hero_pair_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sider_blocks_hero_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sider_blocks_cards_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sider_blocks_tiles_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sider_blocks_band_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sider_blocks_categories_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sider_blocks_logos_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sider_blocks_cases_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sider_blocks_quote_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sider_blocks_case_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sider_blocks_case_list_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sider_blocks_features_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sider_blocks_product_groups_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sider_blocks_products_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sider_blocks_split_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sider_blocks_values_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sider_blocks_team_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sider_blocks_staff_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sider_blocks_info_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sider_blocks_quote_form_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sider_blocks_locations_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sider_blocks_product_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sider_blocks_faq_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sider_blocks_next_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sider_blocks_carousel_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sider_v_blocks_hero_image_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sider_v_blocks_hero_swap_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sider_v_blocks_hero_collage_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sider_v_blocks_hero_pair_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sider_v_blocks_hero_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sider_v_blocks_cards_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sider_v_blocks_tiles_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sider_v_blocks_band_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sider_v_blocks_categories_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sider_v_blocks_logos_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sider_v_blocks_cases_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sider_v_blocks_quote_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sider_v_blocks_case_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sider_v_blocks_case_list_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sider_v_blocks_features_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sider_v_blocks_product_groups_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sider_v_blocks_products_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sider_v_blocks_split_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sider_v_blocks_values_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sider_v_blocks_team_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sider_v_blocks_staff_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sider_v_blocks_info_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sider_v_blocks_quote_form_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sider_v_blocks_locations_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sider_v_blocks_product_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sider_v_blocks_faq_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sider_v_blocks_next_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sider_v_blocks_carousel_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "viderestillinger" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_seo_same_as" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_site_v_version_seo_same_as" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "sider_blocks_hero_image_hide_on" CASCADE;
  DROP TABLE "sider_blocks_hero_swap_hide_on" CASCADE;
  DROP TABLE "sider_blocks_hero_collage_hide_on" CASCADE;
  DROP TABLE "sider_blocks_hero_pair_hide_on" CASCADE;
  DROP TABLE "sider_blocks_hero_hide_on" CASCADE;
  DROP TABLE "sider_blocks_cards_hide_on" CASCADE;
  DROP TABLE "sider_blocks_tiles_hide_on" CASCADE;
  DROP TABLE "sider_blocks_band_hide_on" CASCADE;
  DROP TABLE "sider_blocks_categories_hide_on" CASCADE;
  DROP TABLE "sider_blocks_logos_hide_on" CASCADE;
  DROP TABLE "sider_blocks_cases_hide_on" CASCADE;
  DROP TABLE "sider_blocks_quote_hide_on" CASCADE;
  DROP TABLE "sider_blocks_case_hide_on" CASCADE;
  DROP TABLE "sider_blocks_case_list_hide_on" CASCADE;
  DROP TABLE "sider_blocks_features_hide_on" CASCADE;
  DROP TABLE "sider_blocks_product_groups_hide_on" CASCADE;
  DROP TABLE "sider_blocks_products_hide_on" CASCADE;
  DROP TABLE "sider_blocks_split_hide_on" CASCADE;
  DROP TABLE "sider_blocks_values_hide_on" CASCADE;
  DROP TABLE "sider_blocks_team_hide_on" CASCADE;
  DROP TABLE "sider_blocks_staff_hide_on" CASCADE;
  DROP TABLE "sider_blocks_info_hide_on" CASCADE;
  DROP TABLE "sider_blocks_quote_form_hide_on" CASCADE;
  DROP TABLE "sider_blocks_locations_hide_on" CASCADE;
  DROP TABLE "sider_blocks_product_hide_on" CASCADE;
  DROP TABLE "sider_blocks_faq_hide_on" CASCADE;
  DROP TABLE "sider_blocks_next_hide_on" CASCADE;
  DROP TABLE "sider_blocks_carousel_hide_on" CASCADE;
  DROP TABLE "_sider_v_blocks_hero_image_hide_on" CASCADE;
  DROP TABLE "_sider_v_blocks_hero_swap_hide_on" CASCADE;
  DROP TABLE "_sider_v_blocks_hero_collage_hide_on" CASCADE;
  DROP TABLE "_sider_v_blocks_hero_pair_hide_on" CASCADE;
  DROP TABLE "_sider_v_blocks_hero_hide_on" CASCADE;
  DROP TABLE "_sider_v_blocks_cards_hide_on" CASCADE;
  DROP TABLE "_sider_v_blocks_tiles_hide_on" CASCADE;
  DROP TABLE "_sider_v_blocks_band_hide_on" CASCADE;
  DROP TABLE "_sider_v_blocks_categories_hide_on" CASCADE;
  DROP TABLE "_sider_v_blocks_logos_hide_on" CASCADE;
  DROP TABLE "_sider_v_blocks_cases_hide_on" CASCADE;
  DROP TABLE "_sider_v_blocks_quote_hide_on" CASCADE;
  DROP TABLE "_sider_v_blocks_case_hide_on" CASCADE;
  DROP TABLE "_sider_v_blocks_case_list_hide_on" CASCADE;
  DROP TABLE "_sider_v_blocks_features_hide_on" CASCADE;
  DROP TABLE "_sider_v_blocks_product_groups_hide_on" CASCADE;
  DROP TABLE "_sider_v_blocks_products_hide_on" CASCADE;
  DROP TABLE "_sider_v_blocks_split_hide_on" CASCADE;
  DROP TABLE "_sider_v_blocks_values_hide_on" CASCADE;
  DROP TABLE "_sider_v_blocks_team_hide_on" CASCADE;
  DROP TABLE "_sider_v_blocks_staff_hide_on" CASCADE;
  DROP TABLE "_sider_v_blocks_info_hide_on" CASCADE;
  DROP TABLE "_sider_v_blocks_quote_form_hide_on" CASCADE;
  DROP TABLE "_sider_v_blocks_locations_hide_on" CASCADE;
  DROP TABLE "_sider_v_blocks_product_hide_on" CASCADE;
  DROP TABLE "_sider_v_blocks_faq_hide_on" CASCADE;
  DROP TABLE "_sider_v_blocks_next_hide_on" CASCADE;
  DROP TABLE "_sider_v_blocks_carousel_hide_on" CASCADE;
  DROP TABLE "viderestillinger" CASCADE;
  DROP TABLE "site_seo_same_as" CASCADE;
  DROP TABLE "_site_v_version_seo_same_as" CASCADE;
  ALTER TABLE "sider" DROP CONSTRAINT IF EXISTS "sider_seo_og_image_id_medier_id_fk";
  
  ALTER TABLE "_sider_v" DROP CONSTRAINT IF EXISTS "_sider_v_version_seo_og_image_id_medier_id_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_viderestillinger_fk";
  
  ALTER TABLE "site" DROP CONSTRAINT IF EXISTS "site_seo_default_og_image_id_medier_id_fk";
  
  ALTER TABLE "_site_v" DROP CONSTRAINT IF EXISTS "_site_v_version_seo_default_og_image_id_medier_id_fk";
  
  DROP INDEX IF EXISTS "sider_seo_seo_og_image_idx";
  DROP INDEX IF EXISTS "_sider_v_version_seo_version_seo_og_image_idx";
  DROP INDEX IF EXISTS "payload_locked_documents_rels_viderestillinger_id_idx";
  DROP INDEX IF EXISTS "site_seo_seo_default_og_image_idx";
  DROP INDEX IF EXISTS "_site_v_version_seo_version_seo_default_og_image_idx";
  ALTER TABLE "sider_blocks_hero" DROP COLUMN "heading_level";
  ALTER TABLE "sider_blocks_cards" DROP COLUMN "heading_level";
  ALTER TABLE "sider_blocks_cards" DROP COLUMN "subheading_level";
  ALTER TABLE "sider_blocks_tiles" DROP COLUMN "heading_level";
  ALTER TABLE "sider_blocks_tiles" DROP COLUMN "subheading_level";
  ALTER TABLE "sider_blocks_band" DROP COLUMN "heading_level";
  ALTER TABLE "sider_blocks_categories" DROP COLUMN "heading_level";
  ALTER TABLE "sider_blocks_categories" DROP COLUMN "subheading_level";
  ALTER TABLE "sider_blocks_cases" DROP COLUMN "heading_level";
  ALTER TABLE "sider_blocks_case_list" DROP COLUMN "heading_level";
  ALTER TABLE "sider_blocks_features" DROP COLUMN "heading_level";
  ALTER TABLE "sider_blocks_features" DROP COLUMN "subheading_level";
  ALTER TABLE "sider_blocks_product_groups" DROP COLUMN "heading_level";
  ALTER TABLE "sider_blocks_product_groups" DROP COLUMN "subheading_level";
  ALTER TABLE "sider_blocks_products" DROP COLUMN "heading_level";
  ALTER TABLE "sider_blocks_products" DROP COLUMN "subheading_level";
  ALTER TABLE "sider_blocks_split" DROP COLUMN "heading_level";
  ALTER TABLE "sider_blocks_values" DROP COLUMN "heading_level";
  ALTER TABLE "sider_blocks_values" DROP COLUMN "subheading_level";
  ALTER TABLE "sider_blocks_team" DROP COLUMN "heading_level";
  ALTER TABLE "sider_blocks_team" DROP COLUMN "subheading_level";
  ALTER TABLE "sider_blocks_staff" DROP COLUMN "heading_level";
  ALTER TABLE "sider_blocks_staff" DROP COLUMN "subheading_level";
  ALTER TABLE "sider_blocks_info" DROP COLUMN "subheading_level";
  ALTER TABLE "sider_blocks_quote_form" DROP COLUMN "heading_level";
  ALTER TABLE "sider_blocks_locations" DROP COLUMN "subheading_level";
  ALTER TABLE "sider_blocks_product" DROP COLUMN "heading_level";
  ALTER TABLE "sider_blocks_faq" DROP COLUMN "heading_level";
  ALTER TABLE "sider_blocks_faq" DROP COLUMN "subheading_level";
  ALTER TABLE "sider_blocks_next" DROP COLUMN "heading_level";
  ALTER TABLE "sider_blocks_carousel" DROP COLUMN "heading_level";
  ALTER TABLE "sider_blocks_carousel" DROP COLUMN "subheading_level";
  ALTER TABLE "sider" DROP COLUMN "seo_summary";
  ALTER TABLE "sider" DROP COLUMN "seo_og_image_id";
  ALTER TABLE "sider" DROP COLUMN "seo_og_title";
  ALTER TABLE "sider" DROP COLUMN "seo_og_description";
  ALTER TABLE "sider" DROP COLUMN "seo_canonical";
  ALTER TABLE "sider" DROP COLUMN "seo_noindex";
  ALTER TABLE "sider" DROP COLUMN "kampagne";
  ALTER TABLE "_sider_v_blocks_hero" DROP COLUMN "heading_level";
  ALTER TABLE "_sider_v_blocks_cards" DROP COLUMN "heading_level";
  ALTER TABLE "_sider_v_blocks_cards" DROP COLUMN "subheading_level";
  ALTER TABLE "_sider_v_blocks_tiles" DROP COLUMN "heading_level";
  ALTER TABLE "_sider_v_blocks_tiles" DROP COLUMN "subheading_level";
  ALTER TABLE "_sider_v_blocks_band" DROP COLUMN "heading_level";
  ALTER TABLE "_sider_v_blocks_categories" DROP COLUMN "heading_level";
  ALTER TABLE "_sider_v_blocks_categories" DROP COLUMN "subheading_level";
  ALTER TABLE "_sider_v_blocks_cases" DROP COLUMN "heading_level";
  ALTER TABLE "_sider_v_blocks_case_list" DROP COLUMN "heading_level";
  ALTER TABLE "_sider_v_blocks_features" DROP COLUMN "heading_level";
  ALTER TABLE "_sider_v_blocks_features" DROP COLUMN "subheading_level";
  ALTER TABLE "_sider_v_blocks_product_groups" DROP COLUMN "heading_level";
  ALTER TABLE "_sider_v_blocks_product_groups" DROP COLUMN "subheading_level";
  ALTER TABLE "_sider_v_blocks_products" DROP COLUMN "heading_level";
  ALTER TABLE "_sider_v_blocks_products" DROP COLUMN "subheading_level";
  ALTER TABLE "_sider_v_blocks_split" DROP COLUMN "heading_level";
  ALTER TABLE "_sider_v_blocks_values" DROP COLUMN "heading_level";
  ALTER TABLE "_sider_v_blocks_values" DROP COLUMN "subheading_level";
  ALTER TABLE "_sider_v_blocks_team" DROP COLUMN "heading_level";
  ALTER TABLE "_sider_v_blocks_team" DROP COLUMN "subheading_level";
  ALTER TABLE "_sider_v_blocks_staff" DROP COLUMN "heading_level";
  ALTER TABLE "_sider_v_blocks_staff" DROP COLUMN "subheading_level";
  ALTER TABLE "_sider_v_blocks_info" DROP COLUMN "subheading_level";
  ALTER TABLE "_sider_v_blocks_quote_form" DROP COLUMN "heading_level";
  ALTER TABLE "_sider_v_blocks_locations" DROP COLUMN "subheading_level";
  ALTER TABLE "_sider_v_blocks_product" DROP COLUMN "heading_level";
  ALTER TABLE "_sider_v_blocks_faq" DROP COLUMN "heading_level";
  ALTER TABLE "_sider_v_blocks_faq" DROP COLUMN "subheading_level";
  ALTER TABLE "_sider_v_blocks_next" DROP COLUMN "heading_level";
  ALTER TABLE "_sider_v_blocks_carousel" DROP COLUMN "heading_level";
  ALTER TABLE "_sider_v_blocks_carousel" DROP COLUMN "subheading_level";
  ALTER TABLE "_sider_v" DROP COLUMN "version_seo_summary";
  ALTER TABLE "_sider_v" DROP COLUMN "version_seo_og_image_id";
  ALTER TABLE "_sider_v" DROP COLUMN "version_seo_og_title";
  ALTER TABLE "_sider_v" DROP COLUMN "version_seo_og_description";
  ALTER TABLE "_sider_v" DROP COLUMN "version_seo_canonical";
  ALTER TABLE "_sider_v" DROP COLUMN "version_seo_noindex";
  ALTER TABLE "_sider_v" DROP COLUMN "version_kampagne";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "viderestillinger_id";
  ALTER TABLE "site" DROP COLUMN "seo_site_name";
  ALTER TABLE "site" DROP COLUMN "seo_site_url";
  ALTER TABLE "site" DROP COLUMN "seo_default_og_image_id";
  ALTER TABLE "site" DROP COLUMN "seo_legal_name";
  ALTER TABLE "site" DROP COLUMN "seo_vat_id";
  ALTER TABLE "site" DROP COLUMN "seo_description";
  ALTER TABLE "_site_v" DROP COLUMN "version_seo_site_name";
  ALTER TABLE "_site_v" DROP COLUMN "version_seo_site_url";
  ALTER TABLE "_site_v" DROP COLUMN "version_seo_default_og_image_id";
  ALTER TABLE "_site_v" DROP COLUMN "version_seo_legal_name";
  ALTER TABLE "_site_v" DROP COLUMN "version_seo_vat_id";
  ALTER TABLE "_site_v" DROP COLUMN "version_seo_description";
  DROP TYPE "public"."enum_sider_blocks_hero_image_hide_on";
  DROP TYPE "public"."enum_sider_blocks_hero_swap_hide_on";
  DROP TYPE "public"."enum_sider_blocks_hero_collage_hide_on";
  DROP TYPE "public"."enum_sider_blocks_hero_pair_hide_on";
  DROP TYPE "public"."enum_sider_blocks_hero_hide_on";
  DROP TYPE "public"."enum_sider_blocks_hero_heading_level";
  DROP TYPE "public"."enum_sider_blocks_cards_hide_on";
  DROP TYPE "public"."enum_sider_blocks_cards_heading_level";
  DROP TYPE "public"."enum_sider_blocks_cards_subheading_level";
  DROP TYPE "public"."enum_sider_blocks_tiles_hide_on";
  DROP TYPE "public"."enum_sider_blocks_tiles_heading_level";
  DROP TYPE "public"."enum_sider_blocks_tiles_subheading_level";
  DROP TYPE "public"."enum_sider_blocks_band_hide_on";
  DROP TYPE "public"."enum_sider_blocks_band_heading_level";
  DROP TYPE "public"."enum_sider_blocks_categories_hide_on";
  DROP TYPE "public"."enum_sider_blocks_categories_heading_level";
  DROP TYPE "public"."enum_sider_blocks_categories_subheading_level";
  DROP TYPE "public"."enum_sider_blocks_logos_hide_on";
  DROP TYPE "public"."enum_sider_blocks_cases_hide_on";
  DROP TYPE "public"."enum_sider_blocks_cases_heading_level";
  DROP TYPE "public"."enum_sider_blocks_quote_hide_on";
  DROP TYPE "public"."enum_sider_blocks_case_hide_on";
  DROP TYPE "public"."enum_sider_blocks_case_list_hide_on";
  DROP TYPE "public"."enum_sider_blocks_case_list_heading_level";
  DROP TYPE "public"."enum_sider_blocks_features_hide_on";
  DROP TYPE "public"."enum_sider_blocks_features_heading_level";
  DROP TYPE "public"."enum_sider_blocks_features_subheading_level";
  DROP TYPE "public"."enum_sider_blocks_product_groups_hide_on";
  DROP TYPE "public"."enum_sider_blocks_product_groups_heading_level";
  DROP TYPE "public"."enum_sider_blocks_product_groups_subheading_level";
  DROP TYPE "public"."enum_sider_blocks_products_hide_on";
  DROP TYPE "public"."enum_sider_blocks_products_heading_level";
  DROP TYPE "public"."enum_sider_blocks_products_subheading_level";
  DROP TYPE "public"."enum_sider_blocks_split_hide_on";
  DROP TYPE "public"."enum_sider_blocks_split_heading_level";
  DROP TYPE "public"."enum_sider_blocks_values_hide_on";
  DROP TYPE "public"."enum_sider_blocks_values_heading_level";
  DROP TYPE "public"."enum_sider_blocks_values_subheading_level";
  DROP TYPE "public"."enum_sider_blocks_team_hide_on";
  DROP TYPE "public"."enum_sider_blocks_team_heading_level";
  DROP TYPE "public"."enum_sider_blocks_team_subheading_level";
  DROP TYPE "public"."enum_sider_blocks_staff_hide_on";
  DROP TYPE "public"."enum_sider_blocks_staff_heading_level";
  DROP TYPE "public"."enum_sider_blocks_staff_subheading_level";
  DROP TYPE "public"."enum_sider_blocks_info_hide_on";
  DROP TYPE "public"."enum_sider_blocks_info_subheading_level";
  DROP TYPE "public"."enum_sider_blocks_quote_form_hide_on";
  DROP TYPE "public"."enum_sider_blocks_quote_form_heading_level";
  DROP TYPE "public"."enum_sider_blocks_locations_hide_on";
  DROP TYPE "public"."enum_sider_blocks_locations_subheading_level";
  DROP TYPE "public"."enum_sider_blocks_product_hide_on";
  DROP TYPE "public"."enum_sider_blocks_product_heading_level";
  DROP TYPE "public"."enum_sider_blocks_faq_hide_on";
  DROP TYPE "public"."enum_sider_blocks_faq_heading_level";
  DROP TYPE "public"."enum_sider_blocks_faq_subheading_level";
  DROP TYPE "public"."enum_sider_blocks_next_hide_on";
  DROP TYPE "public"."enum_sider_blocks_next_heading_level";
  DROP TYPE "public"."enum_sider_blocks_carousel_hide_on";
  DROP TYPE "public"."enum_sider_blocks_carousel_heading_level";
  DROP TYPE "public"."enum_sider_blocks_carousel_subheading_level";
  DROP TYPE "public"."enum__sider_v_blocks_hero_image_hide_on";
  DROP TYPE "public"."enum__sider_v_blocks_hero_swap_hide_on";
  DROP TYPE "public"."enum__sider_v_blocks_hero_collage_hide_on";
  DROP TYPE "public"."enum__sider_v_blocks_hero_pair_hide_on";
  DROP TYPE "public"."enum__sider_v_blocks_hero_hide_on";
  DROP TYPE "public"."enum__sider_v_blocks_hero_heading_level";
  DROP TYPE "public"."enum__sider_v_blocks_cards_hide_on";
  DROP TYPE "public"."enum__sider_v_blocks_cards_heading_level";
  DROP TYPE "public"."enum__sider_v_blocks_cards_subheading_level";
  DROP TYPE "public"."enum__sider_v_blocks_tiles_hide_on";
  DROP TYPE "public"."enum__sider_v_blocks_tiles_heading_level";
  DROP TYPE "public"."enum__sider_v_blocks_tiles_subheading_level";
  DROP TYPE "public"."enum__sider_v_blocks_band_hide_on";
  DROP TYPE "public"."enum__sider_v_blocks_band_heading_level";
  DROP TYPE "public"."enum__sider_v_blocks_categories_hide_on";
  DROP TYPE "public"."enum__sider_v_blocks_categories_heading_level";
  DROP TYPE "public"."enum__sider_v_blocks_categories_subheading_level";
  DROP TYPE "public"."enum__sider_v_blocks_logos_hide_on";
  DROP TYPE "public"."enum__sider_v_blocks_cases_hide_on";
  DROP TYPE "public"."enum__sider_v_blocks_cases_heading_level";
  DROP TYPE "public"."enum__sider_v_blocks_quote_hide_on";
  DROP TYPE "public"."enum__sider_v_blocks_case_hide_on";
  DROP TYPE "public"."enum__sider_v_blocks_case_list_hide_on";
  DROP TYPE "public"."enum__sider_v_blocks_case_list_heading_level";
  DROP TYPE "public"."enum__sider_v_blocks_features_hide_on";
  DROP TYPE "public"."enum__sider_v_blocks_features_heading_level";
  DROP TYPE "public"."enum__sider_v_blocks_features_subheading_level";
  DROP TYPE "public"."enum__sider_v_blocks_product_groups_hide_on";
  DROP TYPE "public"."enum__sider_v_blocks_product_groups_heading_level";
  DROP TYPE "public"."enum__sider_v_blocks_product_groups_subheading_level";
  DROP TYPE "public"."enum__sider_v_blocks_products_hide_on";
  DROP TYPE "public"."enum__sider_v_blocks_products_heading_level";
  DROP TYPE "public"."enum__sider_v_blocks_products_subheading_level";
  DROP TYPE "public"."enum__sider_v_blocks_split_hide_on";
  DROP TYPE "public"."enum__sider_v_blocks_split_heading_level";
  DROP TYPE "public"."enum__sider_v_blocks_values_hide_on";
  DROP TYPE "public"."enum__sider_v_blocks_values_heading_level";
  DROP TYPE "public"."enum__sider_v_blocks_values_subheading_level";
  DROP TYPE "public"."enum__sider_v_blocks_team_hide_on";
  DROP TYPE "public"."enum__sider_v_blocks_team_heading_level";
  DROP TYPE "public"."enum__sider_v_blocks_team_subheading_level";
  DROP TYPE "public"."enum__sider_v_blocks_staff_hide_on";
  DROP TYPE "public"."enum__sider_v_blocks_staff_heading_level";
  DROP TYPE "public"."enum__sider_v_blocks_staff_subheading_level";
  DROP TYPE "public"."enum__sider_v_blocks_info_hide_on";
  DROP TYPE "public"."enum__sider_v_blocks_info_subheading_level";
  DROP TYPE "public"."enum__sider_v_blocks_quote_form_hide_on";
  DROP TYPE "public"."enum__sider_v_blocks_quote_form_heading_level";
  DROP TYPE "public"."enum__sider_v_blocks_locations_hide_on";
  DROP TYPE "public"."enum__sider_v_blocks_locations_subheading_level";
  DROP TYPE "public"."enum__sider_v_blocks_product_hide_on";
  DROP TYPE "public"."enum__sider_v_blocks_product_heading_level";
  DROP TYPE "public"."enum__sider_v_blocks_faq_hide_on";
  DROP TYPE "public"."enum__sider_v_blocks_faq_heading_level";
  DROP TYPE "public"."enum__sider_v_blocks_faq_subheading_level";
  DROP TYPE "public"."enum__sider_v_blocks_next_hide_on";
  DROP TYPE "public"."enum__sider_v_blocks_next_heading_level";
  DROP TYPE "public"."enum__sider_v_blocks_carousel_hide_on";
  DROP TYPE "public"."enum__sider_v_blocks_carousel_heading_level";
  DROP TYPE "public"."enum__sider_v_blocks_carousel_subheading_level";
  DROP TYPE "public"."enum_viderestillinger_type";`)
}
