import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_gensek_blocks_hero_image_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_gensek_blocks_hero_image_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_gensek_blocks_hero_swap_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_gensek_blocks_hero_collage_images_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_gensek_blocks_hero_collage_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_gensek_blocks_hero_pair_items_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_gensek_blocks_hero_pair_items_shape" AS ENUM('portrait', 'tall', 'circle');
  CREATE TYPE "public"."enum_gensek_blocks_hero_pair_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_gensek_blocks_hero_pair_align" AS ENUM('start', 'end');
  CREATE TYPE "public"."enum_gensek_blocks_hero_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_gensek_blocks_hero_variant" AS ENUM('standard', 'large', 'front');
  CREATE TYPE "public"."enum_gensek_blocks_hero_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_gensek_blocks_cards_cards_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_gensek_blocks_cards_gallery_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_gensek_blocks_cards_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_gensek_blocks_cards_variant" AS ENUM('boxes', 'images');
  CREATE TYPE "public"."enum_gensek_blocks_cards_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_gensek_blocks_cards_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_gensek_blocks_tiles_tiles_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_gensek_blocks_tiles_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_gensek_blocks_tiles_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_gensek_blocks_tiles_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_gensek_blocks_band_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_gensek_blocks_band_variant" AS ENUM('standard', 'large');
  CREATE TYPE "public"."enum_gensek_blocks_band_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_gensek_blocks_categories_items_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_gensek_blocks_categories_items_ratio" AS ENUM('portrait', 'tall');
  CREATE TYPE "public"."enum_gensek_blocks_categories_items_pill" AS ENUM('top', 'bottom');
  CREATE TYPE "public"."enum_gensek_blocks_categories_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_gensek_blocks_categories_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_gensek_blocks_categories_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_gensek_blocks_logos_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_gensek_blocks_cases_items_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_gensek_blocks_cases_items_size" AS ENUM('large', 'small', 'wide');
  CREATE TYPE "public"."enum_gensek_blocks_cases_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_gensek_blocks_cases_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_gensek_blocks_quote_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_gensek_blocks_case_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_gensek_blocks_case_variant" AS ENUM('strip', 'banner');
  CREATE TYPE "public"."enum_gensek_blocks_case_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_gensek_blocks_case_list_items_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_gensek_blocks_case_list_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_gensek_blocks_case_list_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_gensek_blocks_features_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_gensek_blocks_features_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_gensek_blocks_features_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_gensek_blocks_product_groups_items_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_gensek_blocks_product_groups_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_gensek_blocks_product_groups_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_gensek_blocks_product_groups_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_gensek_blocks_products_items_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_gensek_blocks_products_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_gensek_blocks_products_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_gensek_blocks_products_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_gensek_blocks_split_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_gensek_blocks_split_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_gensek_blocks_values_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_gensek_blocks_values_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_gensek_blocks_values_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_gensek_blocks_team_members_photo_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_gensek_blocks_team_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_gensek_blocks_team_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_gensek_blocks_team_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_gensek_blocks_staff_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_gensek_blocks_staff_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_gensek_blocks_staff_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_gensek_blocks_info_gallery_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_gensek_blocks_info_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_gensek_blocks_info_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_gensek_blocks_quote_form_channels_icon" AS ENUM('phone', 'mail');
  CREATE TYPE "public"."enum_gensek_blocks_quote_form_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_gensek_blocks_quote_form_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_gensek_blocks_locations_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_gensek_blocks_locations_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_gensek_blocks_product_gallery_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_gensek_blocks_product_gallery_shape" AS ENUM('square', 'circle');
  CREATE TYPE "public"."enum_gensek_blocks_product_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_gensek_blocks_product_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_gensek_blocks_faq_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_gensek_blocks_faq_variant" AS ENUM('standard', 'split');
  CREATE TYPE "public"."enum_gensek_blocks_faq_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_gensek_blocks_faq_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_gensek_blocks_next_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_gensek_blocks_next_variant" AS ENUM('standard', 'large');
  CREATE TYPE "public"."enum_gensek_blocks_next_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_gensek_blocks_carousel_items_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_gensek_blocks_carousel_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_gensek_blocks_carousel_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_gensek_blocks_carousel_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_gensek_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__gensek_v_blocks_hero_image_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__gensek_v_blocks_hero_image_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__gensek_v_blocks_hero_swap_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__gensek_v_blocks_hero_collage_images_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__gensek_v_blocks_hero_collage_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__gensek_v_blocks_hero_pair_items_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__gensek_v_blocks_hero_pair_items_shape" AS ENUM('portrait', 'tall', 'circle');
  CREATE TYPE "public"."enum__gensek_v_blocks_hero_pair_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__gensek_v_blocks_hero_pair_align" AS ENUM('start', 'end');
  CREATE TYPE "public"."enum__gensek_v_blocks_hero_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__gensek_v_blocks_hero_variant" AS ENUM('standard', 'large', 'front');
  CREATE TYPE "public"."enum__gensek_v_blocks_hero_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__gensek_v_blocks_cards_cards_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__gensek_v_blocks_cards_gallery_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__gensek_v_blocks_cards_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__gensek_v_blocks_cards_variant" AS ENUM('boxes', 'images');
  CREATE TYPE "public"."enum__gensek_v_blocks_cards_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__gensek_v_blocks_cards_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__gensek_v_blocks_tiles_tiles_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__gensek_v_blocks_tiles_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__gensek_v_blocks_tiles_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__gensek_v_blocks_tiles_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__gensek_v_blocks_band_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__gensek_v_blocks_band_variant" AS ENUM('standard', 'large');
  CREATE TYPE "public"."enum__gensek_v_blocks_band_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__gensek_v_blocks_categories_items_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__gensek_v_blocks_categories_items_ratio" AS ENUM('portrait', 'tall');
  CREATE TYPE "public"."enum__gensek_v_blocks_categories_items_pill" AS ENUM('top', 'bottom');
  CREATE TYPE "public"."enum__gensek_v_blocks_categories_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__gensek_v_blocks_categories_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__gensek_v_blocks_categories_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__gensek_v_blocks_logos_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__gensek_v_blocks_cases_items_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__gensek_v_blocks_cases_items_size" AS ENUM('large', 'small', 'wide');
  CREATE TYPE "public"."enum__gensek_v_blocks_cases_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__gensek_v_blocks_cases_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__gensek_v_blocks_quote_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__gensek_v_blocks_case_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__gensek_v_blocks_case_variant" AS ENUM('strip', 'banner');
  CREATE TYPE "public"."enum__gensek_v_blocks_case_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__gensek_v_blocks_case_list_items_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__gensek_v_blocks_case_list_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__gensek_v_blocks_case_list_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__gensek_v_blocks_features_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__gensek_v_blocks_features_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__gensek_v_blocks_features_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__gensek_v_blocks_product_groups_items_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__gensek_v_blocks_product_groups_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__gensek_v_blocks_product_groups_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__gensek_v_blocks_product_groups_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__gensek_v_blocks_products_items_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__gensek_v_blocks_products_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__gensek_v_blocks_products_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__gensek_v_blocks_products_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__gensek_v_blocks_split_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__gensek_v_blocks_split_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__gensek_v_blocks_values_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__gensek_v_blocks_values_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__gensek_v_blocks_values_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__gensek_v_blocks_team_members_photo_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__gensek_v_blocks_team_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__gensek_v_blocks_team_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__gensek_v_blocks_team_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__gensek_v_blocks_staff_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__gensek_v_blocks_staff_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__gensek_v_blocks_staff_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__gensek_v_blocks_info_gallery_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__gensek_v_blocks_info_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__gensek_v_blocks_info_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__gensek_v_blocks_quote_form_channels_icon" AS ENUM('phone', 'mail');
  CREATE TYPE "public"."enum__gensek_v_blocks_quote_form_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__gensek_v_blocks_quote_form_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__gensek_v_blocks_locations_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__gensek_v_blocks_locations_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__gensek_v_blocks_product_gallery_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__gensek_v_blocks_product_gallery_shape" AS ENUM('square', 'circle');
  CREATE TYPE "public"."enum__gensek_v_blocks_product_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__gensek_v_blocks_product_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__gensek_v_blocks_faq_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__gensek_v_blocks_faq_variant" AS ENUM('standard', 'split');
  CREATE TYPE "public"."enum__gensek_v_blocks_faq_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__gensek_v_blocks_faq_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__gensek_v_blocks_next_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__gensek_v_blocks_next_variant" AS ENUM('standard', 'large');
  CREATE TYPE "public"."enum__gensek_v_blocks_next_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__gensek_v_blocks_carousel_items_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__gensek_v_blocks_carousel_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__gensek_v_blocks_carousel_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__gensek_v_blocks_carousel_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__gensek_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_skabeloner_blocks_hero_image_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_skabeloner_blocks_hero_image_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_skabeloner_blocks_hero_swap_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_skabeloner_blocks_hero_collage_images_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_skabeloner_blocks_hero_collage_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_skabeloner_blocks_hero_pair_items_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_skabeloner_blocks_hero_pair_items_shape" AS ENUM('portrait', 'tall', 'circle');
  CREATE TYPE "public"."enum_skabeloner_blocks_hero_pair_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_skabeloner_blocks_hero_pair_align" AS ENUM('start', 'end');
  CREATE TYPE "public"."enum_skabeloner_blocks_hero_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_skabeloner_blocks_hero_variant" AS ENUM('standard', 'large', 'front');
  CREATE TYPE "public"."enum_skabeloner_blocks_hero_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_skabeloner_blocks_cards_cards_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_skabeloner_blocks_cards_gallery_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_skabeloner_blocks_cards_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_skabeloner_blocks_cards_variant" AS ENUM('boxes', 'images');
  CREATE TYPE "public"."enum_skabeloner_blocks_cards_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_skabeloner_blocks_cards_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_skabeloner_blocks_tiles_tiles_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_skabeloner_blocks_tiles_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_skabeloner_blocks_tiles_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_skabeloner_blocks_tiles_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_skabeloner_blocks_band_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_skabeloner_blocks_band_variant" AS ENUM('standard', 'large');
  CREATE TYPE "public"."enum_skabeloner_blocks_band_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_skabeloner_blocks_categories_items_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_skabeloner_blocks_categories_items_ratio" AS ENUM('portrait', 'tall');
  CREATE TYPE "public"."enum_skabeloner_blocks_categories_items_pill" AS ENUM('top', 'bottom');
  CREATE TYPE "public"."enum_skabeloner_blocks_categories_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_skabeloner_blocks_categories_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_skabeloner_blocks_categories_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_skabeloner_blocks_logos_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_skabeloner_blocks_cases_items_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_skabeloner_blocks_cases_items_size" AS ENUM('large', 'small', 'wide');
  CREATE TYPE "public"."enum_skabeloner_blocks_cases_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_skabeloner_blocks_cases_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_skabeloner_blocks_quote_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_skabeloner_blocks_case_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_skabeloner_blocks_case_variant" AS ENUM('strip', 'banner');
  CREATE TYPE "public"."enum_skabeloner_blocks_case_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_skabeloner_blocks_case_list_items_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_skabeloner_blocks_case_list_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_skabeloner_blocks_case_list_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_skabeloner_blocks_features_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_skabeloner_blocks_features_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_skabeloner_blocks_features_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_skabeloner_blocks_product_groups_items_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_skabeloner_blocks_product_groups_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_skabeloner_blocks_product_groups_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_skabeloner_blocks_product_groups_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_skabeloner_blocks_products_items_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_skabeloner_blocks_products_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_skabeloner_blocks_products_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_skabeloner_blocks_products_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_skabeloner_blocks_split_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_skabeloner_blocks_split_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_skabeloner_blocks_values_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_skabeloner_blocks_values_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_skabeloner_blocks_values_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_skabeloner_blocks_team_members_photo_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_skabeloner_blocks_team_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_skabeloner_blocks_team_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_skabeloner_blocks_team_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_skabeloner_blocks_staff_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_skabeloner_blocks_staff_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_skabeloner_blocks_staff_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_skabeloner_blocks_info_gallery_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_skabeloner_blocks_info_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_skabeloner_blocks_info_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_skabeloner_blocks_quote_form_channels_icon" AS ENUM('phone', 'mail');
  CREATE TYPE "public"."enum_skabeloner_blocks_quote_form_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_skabeloner_blocks_quote_form_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_skabeloner_blocks_locations_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_skabeloner_blocks_locations_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_skabeloner_blocks_product_gallery_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_skabeloner_blocks_product_gallery_shape" AS ENUM('square', 'circle');
  CREATE TYPE "public"."enum_skabeloner_blocks_product_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_skabeloner_blocks_product_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_skabeloner_blocks_faq_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_skabeloner_blocks_faq_variant" AS ENUM('standard', 'split');
  CREATE TYPE "public"."enum_skabeloner_blocks_faq_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_skabeloner_blocks_faq_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_skabeloner_blocks_next_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_skabeloner_blocks_next_variant" AS ENUM('standard', 'large');
  CREATE TYPE "public"."enum_skabeloner_blocks_next_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_skabeloner_blocks_carousel_items_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum_skabeloner_blocks_carousel_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum_skabeloner_blocks_carousel_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_skabeloner_blocks_carousel_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_skabeloner_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_hero_image_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_hero_image_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_hero_swap_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_hero_collage_images_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_hero_collage_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_hero_pair_items_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_hero_pair_items_shape" AS ENUM('portrait', 'tall', 'circle');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_hero_pair_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_hero_pair_align" AS ENUM('start', 'end');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_hero_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_hero_variant" AS ENUM('standard', 'large', 'front');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_hero_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_cards_cards_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_cards_gallery_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_cards_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_cards_variant" AS ENUM('boxes', 'images');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_cards_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_cards_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_tiles_tiles_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_tiles_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_tiles_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_tiles_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_band_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_band_variant" AS ENUM('standard', 'large');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_band_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_categories_items_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_categories_items_ratio" AS ENUM('portrait', 'tall');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_categories_items_pill" AS ENUM('top', 'bottom');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_categories_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_categories_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_categories_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_logos_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_cases_items_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_cases_items_size" AS ENUM('large', 'small', 'wide');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_cases_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_cases_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_quote_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_case_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_case_variant" AS ENUM('strip', 'banner');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_case_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_case_list_items_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_case_list_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_case_list_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_features_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_features_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_features_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_product_groups_items_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_product_groups_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_product_groups_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_product_groups_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_products_items_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_products_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_products_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_products_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_split_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_split_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_values_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_values_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_values_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_team_members_photo_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_team_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_team_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_team_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_staff_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_staff_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_staff_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_info_gallery_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_info_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_info_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_quote_form_channels_icon" AS ENUM('phone', 'mail');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_quote_form_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_quote_form_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_locations_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_locations_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_product_gallery_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_product_gallery_shape" AS ENUM('square', 'circle');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_product_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_product_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_faq_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_faq_variant" AS ENUM('standard', 'split');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_faq_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_faq_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_next_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_next_variant" AS ENUM('standard', 'large');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_next_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_carousel_items_image_background" AS ENUM('sand', 'white');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_carousel_hide_on" AS ENUM('mobile', 'tablet');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_carousel_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__skabeloner_v_blocks_carousel_subheading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__skabeloner_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_cases_image_background" AS ENUM('sand', 'white');
  CREATE TABLE "sider_blocks_genbrugelig" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"sektion_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "sider_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"cases_id" integer,
  	"medarbejdere_id" integer,
  	"faq_spoergsmaal_id" integer,
  	"tags_id" integer
  );
  
  CREATE TABLE "_sider_v_blocks_genbrugelig" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"sektion_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_sider_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"cases_id" integer,
  	"medarbejdere_id" integer,
  	"faq_spoergsmaal_id" integer,
  	"tags_id" integer
  );
  
  CREATE TABLE "gensek_blocks_hero_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"linje" varchar
  );
  
  CREATE TABLE "gensek_blocks_hero_ctas" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "gensek_blocks_hero_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "gensek_blocks_hero_image_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_gensek_blocks_hero_image_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "gensek_blocks_hero_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum_gensek_blocks_hero_image_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "gensek_blocks_hero_swap_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"billede_id" integer
  );
  
  CREATE TABLE "gensek_blocks_hero_swap_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_gensek_blocks_hero_swap_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "gensek_blocks_hero_swap" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"alt" varchar,
  	"background" varchar,
  	"interval" numeric DEFAULT 2,
  	"block_name" varchar
  );
  
  CREATE TABLE "gensek_blocks_hero_collage_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"src_id" integer,
  	"alt" varchar,
  	"placeholder" varchar,
  	"background" "enum_gensek_blocks_hero_collage_images_background" DEFAULT 'sand',
  	"position" varchar
  );
  
  CREATE TABLE "gensek_blocks_hero_collage_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_gensek_blocks_hero_collage_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "gensek_blocks_hero_collage" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "gensek_blocks_hero_pair_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum_gensek_blocks_hero_pair_items_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"shape" "enum_gensek_blocks_hero_pair_items_shape",
  	"grow" numeric DEFAULT 1,
  	"offset_top" numeric DEFAULT 0,
  	"offset_bottom" numeric DEFAULT 0,
  	"dot" boolean DEFAULT false,
  	"shadow" boolean DEFAULT false
  );
  
  CREATE TABLE "gensek_blocks_hero_pair_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_gensek_blocks_hero_pair_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "gensek_blocks_hero_pair" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"align" "enum_gensek_blocks_hero_pair_align" DEFAULT 'start',
  	"max_width" numeric,
  	"block_name" varchar
  );
  
  CREATE TABLE "gensek_blocks_hero_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_gensek_blocks_hero_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "gensek_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "enum_gensek_blocks_hero_variant" DEFAULT 'standard',
  	"eyebrow" varchar,
  	"heading" varchar,
  	"heading_level" "enum_gensek_blocks_hero_heading_level",
  	"block_name" varchar
  );
  
  CREATE TABLE "gensek_blocks_cards_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"linje" varchar
  );
  
  CREATE TABLE "gensek_blocks_cards_cards_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"linje" varchar
  );
  
  CREATE TABLE "gensek_blocks_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum_gensek_blocks_cards_cards_image_background" DEFAULT 'sand',
  	"image_position" varchar
  );
  
  CREATE TABLE "gensek_blocks_cards_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"src_id" integer,
  	"alt" varchar,
  	"placeholder" varchar,
  	"background" "enum_gensek_blocks_cards_gallery_background" DEFAULT 'sand',
  	"position" varchar,
  	"title" varchar,
  	"text" varchar,
  	"href" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "gensek_blocks_cards_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_gensek_blocks_cards_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "gensek_blocks_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "enum_gensek_blocks_cards_variant" DEFAULT 'boxes',
  	"heading" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"heading_level" "enum_gensek_blocks_cards_heading_level",
  	"subheading_level" "enum_gensek_blocks_cards_subheading_level",
  	"block_name" varchar
  );
  
  CREATE TABLE "gensek_blocks_tiles_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"linje" varchar
  );
  
  CREATE TABLE "gensek_blocks_tiles_tiles_swap_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"billede_id" integer
  );
  
  CREATE TABLE "gensek_blocks_tiles_tiles" (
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
  	"image_background" "enum_gensek_blocks_tiles_tiles_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"swap_alt" varchar
  );
  
  CREATE TABLE "gensek_blocks_tiles_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_gensek_blocks_tiles_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "gensek_blocks_tiles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_level" "enum_gensek_blocks_tiles_heading_level",
  	"subheading_level" "enum_gensek_blocks_tiles_subheading_level",
  	"block_name" varchar
  );
  
  CREATE TABLE "gensek_blocks_band_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"linje" varchar
  );
  
  CREATE TABLE "gensek_blocks_band_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kicker" varchar,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "gensek_blocks_band_after" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"linje" varchar
  );
  
  CREATE TABLE "gensek_blocks_band_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "gensek_blocks_band_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_gensek_blocks_band_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "gensek_blocks_band" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "enum_gensek_blocks_band_variant" DEFAULT 'standard',
  	"heading" varchar,
  	"lead" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"heading_level" "enum_gensek_blocks_band_heading_level",
  	"block_name" varchar
  );
  
  CREATE TABLE "gensek_blocks_categories_items_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "gensek_blocks_categories_items" (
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
  	"image_background" "enum_gensek_blocks_categories_items_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"ratio" "enum_gensek_blocks_categories_items_ratio",
  	"offset" numeric DEFAULT 0,
  	"pill" "enum_gensek_blocks_categories_items_pill" DEFAULT 'bottom'
  );
  
  CREATE TABLE "gensek_blocks_categories_audiences" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kicker" varchar,
  	"title" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "gensek_blocks_categories_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_gensek_blocks_categories_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "gensek_blocks_categories" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"heading_level" "enum_gensek_blocks_categories_heading_level",
  	"subheading_level" "enum_gensek_blocks_categories_subheading_level",
  	"block_name" varchar
  );
  
  CREATE TABLE "gensek_blocks_logos_names" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"linje" varchar
  );
  
  CREATE TABLE "gensek_blocks_logos_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_gensek_blocks_logos_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "gensek_blocks_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "gensek_blocks_cases_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"href" varchar,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum_gensek_blocks_cases_items_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"size" "enum_gensek_blocks_cases_items_size"
  );
  
  CREATE TABLE "gensek_blocks_cases_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_gensek_blocks_cases_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "gensek_blocks_cases" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"heading_level" "enum_gensek_blocks_cases_heading_level",
  	"block_name" varchar
  );
  
  CREATE TABLE "gensek_blocks_quote_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_gensek_blocks_quote_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "gensek_blocks_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"author" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "gensek_blocks_case_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_gensek_blocks_case_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "gensek_blocks_case" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "enum_gensek_blocks_case_variant" DEFAULT 'strip',
  	"kicker" varchar,
  	"fra_samling_id" integer,
  	"title" varchar,
  	"href" varchar,
  	"link_label" varchar,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum_gensek_blocks_case_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "gensek_blocks_case_list_items" (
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
  	"image_background" "enum_gensek_blocks_case_list_items_image_background" DEFAULT 'sand',
  	"image_position" varchar
  );
  
  CREATE TABLE "gensek_blocks_case_list_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_gensek_blocks_case_list_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "gensek_blocks_case_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_level" "enum_gensek_blocks_case_list_heading_level",
  	"block_name" varchar
  );
  
  CREATE TABLE "gensek_blocks_features_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "gensek_blocks_features_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_gensek_blocks_features_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "gensek_blocks_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"heading_level" "enum_gensek_blocks_features_heading_level",
  	"subheading_level" "enum_gensek_blocks_features_subheading_level",
  	"block_name" varchar
  );
  
  CREATE TABLE "gensek_blocks_product_groups_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"linje" varchar
  );
  
  CREATE TABLE "gensek_blocks_product_groups_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum_gensek_blocks_product_groups_items_image_background" DEFAULT 'sand',
  	"image_position" varchar
  );
  
  CREATE TABLE "gensek_blocks_product_groups_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_gensek_blocks_product_groups_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "gensek_blocks_product_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_level" "enum_gensek_blocks_product_groups_heading_level",
  	"subheading_level" "enum_gensek_blocks_product_groups_subheading_level",
  	"block_name" varchar
  );
  
  CREATE TABLE "gensek_blocks_products_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum_gensek_blocks_products_items_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"title" varchar,
  	"text" varchar,
  	"meta" varchar,
  	"href" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "gensek_blocks_products_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_gensek_blocks_products_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "gensek_blocks_products" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"tag_id" integer,
  	"max_antal" numeric,
  	"heading_level" "enum_gensek_blocks_products_heading_level",
  	"subheading_level" "enum_gensek_blocks_products_subheading_level",
  	"block_name" varchar
  );
  
  CREATE TABLE "gensek_blocks_split_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "gensek_blocks_split_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_gensek_blocks_split_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "gensek_blocks_split" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"heading_level" "enum_gensek_blocks_split_heading_level",
  	"block_name" varchar
  );
  
  CREATE TABLE "gensek_blocks_values_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "gensek_blocks_values_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_gensek_blocks_values_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "gensek_blocks_values" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"story_heading" varchar,
  	"story" varchar,
  	"process_heading" varchar,
  	"heading_level" "enum_gensek_blocks_values_heading_level",
  	"subheading_level" "enum_gensek_blocks_values_subheading_level",
  	"block_name" varchar
  );
  
  CREATE TABLE "gensek_blocks_team_members" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"photo_src_id" integer,
  	"photo_alt" varchar,
  	"photo_placeholder" varchar,
  	"photo_background" "enum_gensek_blocks_team_members_photo_background" DEFAULT 'sand',
  	"photo_position" varchar,
  	"name" varchar,
  	"role" varchar,
  	"link_label" varchar,
  	"link_href" varchar
  );
  
  CREATE TABLE "gensek_blocks_team_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_gensek_blocks_team_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "gensek_blocks_team" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"heading_level" "enum_gensek_blocks_team_heading_level",
  	"subheading_level" "enum_gensek_blocks_team_subheading_level",
  	"block_name" varchar
  );
  
  CREATE TABLE "gensek_blocks_staff_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_gensek_blocks_staff_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "gensek_blocks_staff" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"heading_level" "enum_gensek_blocks_staff_heading_level",
  	"subheading_level" "enum_gensek_blocks_staff_subheading_level",
  	"block_name" varchar
  );
  
  CREATE TABLE "gensek_blocks_info_cards_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "gensek_blocks_info_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"extra" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar
  );
  
  CREATE TABLE "gensek_blocks_info_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"src_id" integer,
  	"alt" varchar,
  	"placeholder" varchar,
  	"background" "enum_gensek_blocks_info_gallery_background" DEFAULT 'sand',
  	"position" varchar
  );
  
  CREATE TABLE "gensek_blocks_info_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_gensek_blocks_info_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "gensek_blocks_info" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"subheading_level" "enum_gensek_blocks_info_subheading_level",
  	"block_name" varchar
  );
  
  CREATE TABLE "gensek_blocks_quote_form_channels" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_gensek_blocks_quote_form_channels_icon",
  	"label" varchar,
  	"value" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "gensek_blocks_quote_form_needs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"checked" boolean DEFAULT false
  );
  
  CREATE TABLE "gensek_blocks_quote_form_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_gensek_blocks_quote_form_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "gensek_blocks_quote_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"note" varchar,
  	"heading_level" "enum_gensek_blocks_quote_form_heading_level",
  	"block_name" varchar
  );
  
  CREATE TABLE "gensek_blocks_locations_items_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"linje" varchar
  );
  
  CREATE TABLE "gensek_blocks_locations_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"email" varchar
  );
  
  CREATE TABLE "gensek_blocks_locations_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_gensek_blocks_locations_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "gensek_blocks_locations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"card_kicker" varchar,
  	"card_title" varchar,
  	"card_href" varchar,
  	"subheading_level" "enum_gensek_blocks_locations_subheading_level",
  	"block_name" varchar
  );
  
  CREATE TABLE "gensek_blocks_product_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"src_id" integer,
  	"alt" varchar,
  	"placeholder" varchar,
  	"background" "enum_gensek_blocks_product_gallery_background" DEFAULT 'sand',
  	"position" varchar,
  	"shape" "enum_gensek_blocks_product_gallery_shape" DEFAULT 'square'
  );
  
  CREATE TABLE "gensek_blocks_product_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "gensek_blocks_product_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_gensek_blocks_product_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "gensek_blocks_product" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"form_heading" varchar,
  	"heading_level" "enum_gensek_blocks_product_heading_level",
  	"block_name" varchar
  );
  
  CREATE TABLE "gensek_blocks_faq_items_answer" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"linje" varchar
  );
  
  CREATE TABLE "gensek_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar
  );
  
  CREATE TABLE "gensek_blocks_faq_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_gensek_blocks_faq_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "gensek_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "enum_gensek_blocks_faq_variant" DEFAULT 'standard',
  	"heading" varchar,
  	"intro" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"space_above" numeric,
  	"heading_level" "enum_gensek_blocks_faq_heading_level",
  	"subheading_level" "enum_gensek_blocks_faq_subheading_level",
  	"block_name" varchar
  );
  
  CREATE TABLE "gensek_blocks_next_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"href" varchar,
  	"primary" boolean DEFAULT false
  );
  
  CREATE TABLE "gensek_blocks_next_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_gensek_blocks_next_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "gensek_blocks_next" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "enum_gensek_blocks_next_variant" DEFAULT 'standard',
  	"kicker" varchar DEFAULT 'Hvor vil du hen nu?',
  	"heading_level" "enum_gensek_blocks_next_heading_level",
  	"block_name" varchar
  );
  
  CREATE TABLE "gensek_blocks_carousel_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"linje" varchar
  );
  
  CREATE TABLE "gensek_blocks_carousel_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum_gensek_blocks_carousel_items_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"href" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "gensek_blocks_carousel_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_gensek_blocks_carousel_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "gensek_blocks_carousel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"tag_id" integer,
  	"max_antal" numeric,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"heading_level" "enum_gensek_blocks_carousel_heading_level",
  	"subheading_level" "enum_gensek_blocks_carousel_subheading_level",
  	"block_name" varchar
  );
  
  CREATE TABLE "gensek" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"navn" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_gensek_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "gensek_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"cases_id" integer,
  	"medarbejdere_id" integer,
  	"faq_spoergsmaal_id" integer
  );
  
  CREATE TABLE "_gensek_v_blocks_hero_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"linje" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_hero_ctas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_hero_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_hero_image_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__gensek_v_blocks_hero_image_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_gensek_v_blocks_hero_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum__gensek_v_blocks_hero_image_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_hero_swap_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"billede_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_hero_swap_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__gensek_v_blocks_hero_swap_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_gensek_v_blocks_hero_swap" (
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
  
  CREATE TABLE "_gensek_v_blocks_hero_collage_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"src_id" integer,
  	"alt" varchar,
  	"placeholder" varchar,
  	"background" "enum__gensek_v_blocks_hero_collage_images_background" DEFAULT 'sand',
  	"position" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_hero_collage_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__gensek_v_blocks_hero_collage_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_gensek_v_blocks_hero_collage" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_hero_pair_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum__gensek_v_blocks_hero_pair_items_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"shape" "enum__gensek_v_blocks_hero_pair_items_shape",
  	"grow" numeric DEFAULT 1,
  	"offset_top" numeric DEFAULT 0,
  	"offset_bottom" numeric DEFAULT 0,
  	"dot" boolean DEFAULT false,
  	"shadow" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_hero_pair_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__gensek_v_blocks_hero_pair_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_gensek_v_blocks_hero_pair" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"align" "enum__gensek_v_blocks_hero_pair_align" DEFAULT 'start',
  	"max_width" numeric,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_hero_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__gensek_v_blocks_hero_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_gensek_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"variant" "enum__gensek_v_blocks_hero_variant" DEFAULT 'standard',
  	"eyebrow" varchar,
  	"heading" varchar,
  	"heading_level" "enum__gensek_v_blocks_hero_heading_level",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_cards_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"linje" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_cards_cards_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"linje" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum__gensek_v_blocks_cards_cards_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_cards_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"src_id" integer,
  	"alt" varchar,
  	"placeholder" varchar,
  	"background" "enum__gensek_v_blocks_cards_gallery_background" DEFAULT 'sand',
  	"position" varchar,
  	"title" varchar,
  	"text" varchar,
  	"href" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_cards_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__gensek_v_blocks_cards_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_gensek_v_blocks_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"variant" "enum__gensek_v_blocks_cards_variant" DEFAULT 'boxes',
  	"heading" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"heading_level" "enum__gensek_v_blocks_cards_heading_level",
  	"subheading_level" "enum__gensek_v_blocks_cards_subheading_level",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_tiles_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"linje" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_tiles_tiles_swap_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"billede_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_tiles_tiles" (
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
  	"image_background" "enum__gensek_v_blocks_tiles_tiles_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"swap_alt" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_tiles_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__gensek_v_blocks_tiles_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_gensek_v_blocks_tiles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_level" "enum__gensek_v_blocks_tiles_heading_level",
  	"subheading_level" "enum__gensek_v_blocks_tiles_subheading_level",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_band_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"linje" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_band_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kicker" varchar,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_band_after" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"linje" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_band_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_band_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__gensek_v_blocks_band_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_gensek_v_blocks_band" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"variant" "enum__gensek_v_blocks_band_variant" DEFAULT 'standard',
  	"heading" varchar,
  	"lead" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"heading_level" "enum__gensek_v_blocks_band_heading_level",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_categories_items_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_categories_items" (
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
  	"image_background" "enum__gensek_v_blocks_categories_items_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"ratio" "enum__gensek_v_blocks_categories_items_ratio",
  	"offset" numeric DEFAULT 0,
  	"pill" "enum__gensek_v_blocks_categories_items_pill" DEFAULT 'bottom',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_categories_audiences" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kicker" varchar,
  	"title" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_categories_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__gensek_v_blocks_categories_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_gensek_v_blocks_categories" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"heading_level" "enum__gensek_v_blocks_categories_heading_level",
  	"subheading_level" "enum__gensek_v_blocks_categories_subheading_level",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_logos_names" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"linje" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_logos_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__gensek_v_blocks_logos_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_gensek_v_blocks_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_cases_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"href" varchar,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum__gensek_v_blocks_cases_items_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"size" "enum__gensek_v_blocks_cases_items_size",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_cases_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__gensek_v_blocks_cases_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_gensek_v_blocks_cases" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"heading_level" "enum__gensek_v_blocks_cases_heading_level",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_quote_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__gensek_v_blocks_quote_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_gensek_v_blocks_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"author" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_case_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__gensek_v_blocks_case_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_gensek_v_blocks_case" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"variant" "enum__gensek_v_blocks_case_variant" DEFAULT 'strip',
  	"kicker" varchar,
  	"fra_samling_id" integer,
  	"title" varchar,
  	"href" varchar,
  	"link_label" varchar,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum__gensek_v_blocks_case_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_case_list_items" (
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
  	"image_background" "enum__gensek_v_blocks_case_list_items_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_case_list_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__gensek_v_blocks_case_list_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_gensek_v_blocks_case_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_level" "enum__gensek_v_blocks_case_list_heading_level",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_features_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_features_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__gensek_v_blocks_features_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_gensek_v_blocks_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"heading_level" "enum__gensek_v_blocks_features_heading_level",
  	"subheading_level" "enum__gensek_v_blocks_features_subheading_level",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_product_groups_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"linje" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_product_groups_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum__gensek_v_blocks_product_groups_items_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_product_groups_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__gensek_v_blocks_product_groups_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_gensek_v_blocks_product_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_level" "enum__gensek_v_blocks_product_groups_heading_level",
  	"subheading_level" "enum__gensek_v_blocks_product_groups_subheading_level",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_products_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum__gensek_v_blocks_products_items_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"title" varchar,
  	"text" varchar,
  	"meta" varchar,
  	"href" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_products_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__gensek_v_blocks_products_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_gensek_v_blocks_products" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"tag_id" integer,
  	"max_antal" numeric,
  	"heading_level" "enum__gensek_v_blocks_products_heading_level",
  	"subheading_level" "enum__gensek_v_blocks_products_subheading_level",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_split_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_split_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__gensek_v_blocks_split_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_gensek_v_blocks_split" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"heading_level" "enum__gensek_v_blocks_split_heading_level",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_values_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_values_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__gensek_v_blocks_values_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_gensek_v_blocks_values" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"story_heading" varchar,
  	"story" varchar,
  	"process_heading" varchar,
  	"heading_level" "enum__gensek_v_blocks_values_heading_level",
  	"subheading_level" "enum__gensek_v_blocks_values_subheading_level",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_team_members" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"photo_src_id" integer,
  	"photo_alt" varchar,
  	"photo_placeholder" varchar,
  	"photo_background" "enum__gensek_v_blocks_team_members_photo_background" DEFAULT 'sand',
  	"photo_position" varchar,
  	"name" varchar,
  	"role" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_team_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__gensek_v_blocks_team_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_gensek_v_blocks_team" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"heading_level" "enum__gensek_v_blocks_team_heading_level",
  	"subheading_level" "enum__gensek_v_blocks_team_subheading_level",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_staff_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__gensek_v_blocks_staff_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_gensek_v_blocks_staff" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"heading_level" "enum__gensek_v_blocks_staff_heading_level",
  	"subheading_level" "enum__gensek_v_blocks_staff_subheading_level",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_info_cards_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_info_cards" (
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
  
  CREATE TABLE "_gensek_v_blocks_info_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"src_id" integer,
  	"alt" varchar,
  	"placeholder" varchar,
  	"background" "enum__gensek_v_blocks_info_gallery_background" DEFAULT 'sand',
  	"position" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_info_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__gensek_v_blocks_info_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_gensek_v_blocks_info" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"subheading_level" "enum__gensek_v_blocks_info_subheading_level",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_quote_form_channels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum__gensek_v_blocks_quote_form_channels_icon",
  	"label" varchar,
  	"value" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_quote_form_needs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"checked" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_quote_form_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__gensek_v_blocks_quote_form_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_gensek_v_blocks_quote_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"note" varchar,
  	"heading_level" "enum__gensek_v_blocks_quote_form_heading_level",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_locations_items_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"linje" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_locations_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"email" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_locations_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__gensek_v_blocks_locations_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_gensek_v_blocks_locations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"card_kicker" varchar,
  	"card_title" varchar,
  	"card_href" varchar,
  	"subheading_level" "enum__gensek_v_blocks_locations_subheading_level",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_product_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"src_id" integer,
  	"alt" varchar,
  	"placeholder" varchar,
  	"background" "enum__gensek_v_blocks_product_gallery_background" DEFAULT 'sand',
  	"position" varchar,
  	"shape" "enum__gensek_v_blocks_product_gallery_shape" DEFAULT 'square',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_product_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_product_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__gensek_v_blocks_product_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_gensek_v_blocks_product" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"form_heading" varchar,
  	"heading_level" "enum__gensek_v_blocks_product_heading_level",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_faq_items_answer" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"linje" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_faq_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__gensek_v_blocks_faq_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_gensek_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"variant" "enum__gensek_v_blocks_faq_variant" DEFAULT 'standard',
  	"heading" varchar,
  	"intro" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"space_above" numeric,
  	"heading_level" "enum__gensek_v_blocks_faq_heading_level",
  	"subheading_level" "enum__gensek_v_blocks_faq_subheading_level",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_next_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"href" varchar,
  	"primary" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_next_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__gensek_v_blocks_next_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_gensek_v_blocks_next" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"variant" "enum__gensek_v_blocks_next_variant" DEFAULT 'standard',
  	"kicker" varchar DEFAULT 'Hvor vil du hen nu?',
  	"heading_level" "enum__gensek_v_blocks_next_heading_level",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_carousel_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"linje" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_carousel_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum__gensek_v_blocks_carousel_items_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"href" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_gensek_v_blocks_carousel_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__gensek_v_blocks_carousel_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_gensek_v_blocks_carousel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"tag_id" integer,
  	"max_antal" numeric,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"heading_level" "enum__gensek_v_blocks_carousel_heading_level",
  	"subheading_level" "enum__gensek_v_blocks_carousel_subheading_level",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_gensek_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_navn" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__gensek_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_gensek_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"cases_id" integer,
  	"medarbejdere_id" integer,
  	"faq_spoergsmaal_id" integer
  );
  
  CREATE TABLE "skabeloner_blocks_hero_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"linje" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_hero_ctas" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_hero_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_hero_image_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_skabeloner_blocks_hero_image_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "skabeloner_blocks_hero_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum_skabeloner_blocks_hero_image_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_hero_swap_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"billede_id" integer
  );
  
  CREATE TABLE "skabeloner_blocks_hero_swap_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_skabeloner_blocks_hero_swap_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "skabeloner_blocks_hero_swap" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"alt" varchar,
  	"background" varchar,
  	"interval" numeric DEFAULT 2,
  	"block_name" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_hero_collage_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"src_id" integer,
  	"alt" varchar,
  	"placeholder" varchar,
  	"background" "enum_skabeloner_blocks_hero_collage_images_background" DEFAULT 'sand',
  	"position" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_hero_collage_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_skabeloner_blocks_hero_collage_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "skabeloner_blocks_hero_collage" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_hero_pair_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum_skabeloner_blocks_hero_pair_items_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"shape" "enum_skabeloner_blocks_hero_pair_items_shape",
  	"grow" numeric DEFAULT 1,
  	"offset_top" numeric DEFAULT 0,
  	"offset_bottom" numeric DEFAULT 0,
  	"dot" boolean DEFAULT false,
  	"shadow" boolean DEFAULT false
  );
  
  CREATE TABLE "skabeloner_blocks_hero_pair_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_skabeloner_blocks_hero_pair_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "skabeloner_blocks_hero_pair" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"align" "enum_skabeloner_blocks_hero_pair_align" DEFAULT 'start',
  	"max_width" numeric,
  	"block_name" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_hero_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_skabeloner_blocks_hero_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "skabeloner_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "enum_skabeloner_blocks_hero_variant" DEFAULT 'standard',
  	"eyebrow" varchar,
  	"heading" varchar,
  	"heading_level" "enum_skabeloner_blocks_hero_heading_level",
  	"block_name" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_cards_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"linje" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_cards_cards_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"linje" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum_skabeloner_blocks_cards_cards_image_background" DEFAULT 'sand',
  	"image_position" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_cards_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"src_id" integer,
  	"alt" varchar,
  	"placeholder" varchar,
  	"background" "enum_skabeloner_blocks_cards_gallery_background" DEFAULT 'sand',
  	"position" varchar,
  	"title" varchar,
  	"text" varchar,
  	"href" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_cards_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_skabeloner_blocks_cards_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "skabeloner_blocks_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "enum_skabeloner_blocks_cards_variant" DEFAULT 'boxes',
  	"heading" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"heading_level" "enum_skabeloner_blocks_cards_heading_level",
  	"subheading_level" "enum_skabeloner_blocks_cards_subheading_level",
  	"block_name" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_tiles_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"linje" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_tiles_tiles_swap_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"billede_id" integer
  );
  
  CREATE TABLE "skabeloner_blocks_tiles_tiles" (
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
  	"image_background" "enum_skabeloner_blocks_tiles_tiles_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"swap_alt" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_tiles_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_skabeloner_blocks_tiles_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "skabeloner_blocks_tiles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_level" "enum_skabeloner_blocks_tiles_heading_level",
  	"subheading_level" "enum_skabeloner_blocks_tiles_subheading_level",
  	"block_name" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_band_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"linje" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_band_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kicker" varchar,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_band_after" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"linje" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_band_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_band_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_skabeloner_blocks_band_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "skabeloner_blocks_band" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "enum_skabeloner_blocks_band_variant" DEFAULT 'standard',
  	"heading" varchar,
  	"lead" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"heading_level" "enum_skabeloner_blocks_band_heading_level",
  	"block_name" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_categories_items_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_categories_items" (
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
  	"image_background" "enum_skabeloner_blocks_categories_items_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"ratio" "enum_skabeloner_blocks_categories_items_ratio",
  	"offset" numeric DEFAULT 0,
  	"pill" "enum_skabeloner_blocks_categories_items_pill" DEFAULT 'bottom'
  );
  
  CREATE TABLE "skabeloner_blocks_categories_audiences" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kicker" varchar,
  	"title" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_categories_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_skabeloner_blocks_categories_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "skabeloner_blocks_categories" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"heading_level" "enum_skabeloner_blocks_categories_heading_level",
  	"subheading_level" "enum_skabeloner_blocks_categories_subheading_level",
  	"block_name" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_logos_names" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"linje" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_logos_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_skabeloner_blocks_logos_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "skabeloner_blocks_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_cases_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"href" varchar,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum_skabeloner_blocks_cases_items_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"size" "enum_skabeloner_blocks_cases_items_size"
  );
  
  CREATE TABLE "skabeloner_blocks_cases_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_skabeloner_blocks_cases_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "skabeloner_blocks_cases" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"heading_level" "enum_skabeloner_blocks_cases_heading_level",
  	"block_name" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_quote_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_skabeloner_blocks_quote_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "skabeloner_blocks_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"author" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_case_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_skabeloner_blocks_case_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "skabeloner_blocks_case" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "enum_skabeloner_blocks_case_variant" DEFAULT 'strip',
  	"kicker" varchar,
  	"fra_samling_id" integer,
  	"title" varchar,
  	"href" varchar,
  	"link_label" varchar,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum_skabeloner_blocks_case_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_case_list_items" (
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
  	"image_background" "enum_skabeloner_blocks_case_list_items_image_background" DEFAULT 'sand',
  	"image_position" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_case_list_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_skabeloner_blocks_case_list_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "skabeloner_blocks_case_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_level" "enum_skabeloner_blocks_case_list_heading_level",
  	"block_name" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_features_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_features_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_skabeloner_blocks_features_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "skabeloner_blocks_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"heading_level" "enum_skabeloner_blocks_features_heading_level",
  	"subheading_level" "enum_skabeloner_blocks_features_subheading_level",
  	"block_name" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_product_groups_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"linje" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_product_groups_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum_skabeloner_blocks_product_groups_items_image_background" DEFAULT 'sand',
  	"image_position" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_product_groups_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_skabeloner_blocks_product_groups_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "skabeloner_blocks_product_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_level" "enum_skabeloner_blocks_product_groups_heading_level",
  	"subheading_level" "enum_skabeloner_blocks_product_groups_subheading_level",
  	"block_name" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_products_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum_skabeloner_blocks_products_items_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"title" varchar,
  	"text" varchar,
  	"meta" varchar,
  	"href" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_products_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_skabeloner_blocks_products_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "skabeloner_blocks_products" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"tag_id" integer,
  	"max_antal" numeric,
  	"heading_level" "enum_skabeloner_blocks_products_heading_level",
  	"subheading_level" "enum_skabeloner_blocks_products_subheading_level",
  	"block_name" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_split_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_split_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_skabeloner_blocks_split_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "skabeloner_blocks_split" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"heading_level" "enum_skabeloner_blocks_split_heading_level",
  	"block_name" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_values_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_values_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_skabeloner_blocks_values_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "skabeloner_blocks_values" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"story_heading" varchar,
  	"story" varchar,
  	"process_heading" varchar,
  	"heading_level" "enum_skabeloner_blocks_values_heading_level",
  	"subheading_level" "enum_skabeloner_blocks_values_subheading_level",
  	"block_name" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_team_members" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"photo_src_id" integer,
  	"photo_alt" varchar,
  	"photo_placeholder" varchar,
  	"photo_background" "enum_skabeloner_blocks_team_members_photo_background" DEFAULT 'sand',
  	"photo_position" varchar,
  	"name" varchar,
  	"role" varchar,
  	"link_label" varchar,
  	"link_href" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_team_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_skabeloner_blocks_team_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "skabeloner_blocks_team" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"heading_level" "enum_skabeloner_blocks_team_heading_level",
  	"subheading_level" "enum_skabeloner_blocks_team_subheading_level",
  	"block_name" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_staff_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_skabeloner_blocks_staff_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "skabeloner_blocks_staff" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"heading_level" "enum_skabeloner_blocks_staff_heading_level",
  	"subheading_level" "enum_skabeloner_blocks_staff_subheading_level",
  	"block_name" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_info_cards_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_info_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"extra" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_info_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"src_id" integer,
  	"alt" varchar,
  	"placeholder" varchar,
  	"background" "enum_skabeloner_blocks_info_gallery_background" DEFAULT 'sand',
  	"position" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_info_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_skabeloner_blocks_info_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "skabeloner_blocks_info" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"subheading_level" "enum_skabeloner_blocks_info_subheading_level",
  	"block_name" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_quote_form_channels" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_skabeloner_blocks_quote_form_channels_icon",
  	"label" varchar,
  	"value" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_quote_form_needs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"checked" boolean DEFAULT false
  );
  
  CREATE TABLE "skabeloner_blocks_quote_form_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_skabeloner_blocks_quote_form_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "skabeloner_blocks_quote_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"note" varchar,
  	"heading_level" "enum_skabeloner_blocks_quote_form_heading_level",
  	"block_name" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_locations_items_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"linje" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_locations_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"email" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_locations_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_skabeloner_blocks_locations_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "skabeloner_blocks_locations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"card_kicker" varchar,
  	"card_title" varchar,
  	"card_href" varchar,
  	"subheading_level" "enum_skabeloner_blocks_locations_subheading_level",
  	"block_name" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_product_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"src_id" integer,
  	"alt" varchar,
  	"placeholder" varchar,
  	"background" "enum_skabeloner_blocks_product_gallery_background" DEFAULT 'sand',
  	"position" varchar,
  	"shape" "enum_skabeloner_blocks_product_gallery_shape" DEFAULT 'square'
  );
  
  CREATE TABLE "skabeloner_blocks_product_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_product_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_skabeloner_blocks_product_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "skabeloner_blocks_product" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"form_heading" varchar,
  	"heading_level" "enum_skabeloner_blocks_product_heading_level",
  	"block_name" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_faq_items_answer" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"linje" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_faq_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_skabeloner_blocks_faq_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "skabeloner_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "enum_skabeloner_blocks_faq_variant" DEFAULT 'standard',
  	"heading" varchar,
  	"intro" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"space_above" numeric,
  	"heading_level" "enum_skabeloner_blocks_faq_heading_level",
  	"subheading_level" "enum_skabeloner_blocks_faq_subheading_level",
  	"block_name" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_next_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"href" varchar,
  	"primary" boolean DEFAULT false
  );
  
  CREATE TABLE "skabeloner_blocks_next_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_skabeloner_blocks_next_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "skabeloner_blocks_next" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "enum_skabeloner_blocks_next_variant" DEFAULT 'standard',
  	"kicker" varchar DEFAULT 'Hvor vil du hen nu?',
  	"heading_level" "enum_skabeloner_blocks_next_heading_level",
  	"block_name" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_carousel_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"linje" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_carousel_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum_skabeloner_blocks_carousel_items_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"href" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_carousel_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_skabeloner_blocks_carousel_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "skabeloner_blocks_carousel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"tag_id" integer,
  	"max_antal" numeric,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"heading_level" "enum_skabeloner_blocks_carousel_heading_level",
  	"subheading_level" "enum_skabeloner_blocks_carousel_subheading_level",
  	"block_name" varchar
  );
  
  CREATE TABLE "skabeloner_blocks_genbrugelig" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"sektion_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "skabeloner" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"navn" varchar,
  	"beskrivelse" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_skabeloner_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "skabeloner_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"cases_id" integer,
  	"medarbejdere_id" integer,
  	"faq_spoergsmaal_id" integer
  );
  
  CREATE TABLE "_skabeloner_v_blocks_hero_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"linje" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_hero_ctas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_hero_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_hero_image_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__skabeloner_v_blocks_hero_image_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_skabeloner_v_blocks_hero_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum__skabeloner_v_blocks_hero_image_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_hero_swap_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"billede_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_hero_swap_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__skabeloner_v_blocks_hero_swap_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_skabeloner_v_blocks_hero_swap" (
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
  
  CREATE TABLE "_skabeloner_v_blocks_hero_collage_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"src_id" integer,
  	"alt" varchar,
  	"placeholder" varchar,
  	"background" "enum__skabeloner_v_blocks_hero_collage_images_background" DEFAULT 'sand',
  	"position" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_hero_collage_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__skabeloner_v_blocks_hero_collage_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_skabeloner_v_blocks_hero_collage" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_hero_pair_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum__skabeloner_v_blocks_hero_pair_items_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"shape" "enum__skabeloner_v_blocks_hero_pair_items_shape",
  	"grow" numeric DEFAULT 1,
  	"offset_top" numeric DEFAULT 0,
  	"offset_bottom" numeric DEFAULT 0,
  	"dot" boolean DEFAULT false,
  	"shadow" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_hero_pair_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__skabeloner_v_blocks_hero_pair_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_skabeloner_v_blocks_hero_pair" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"align" "enum__skabeloner_v_blocks_hero_pair_align" DEFAULT 'start',
  	"max_width" numeric,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_hero_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__skabeloner_v_blocks_hero_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_skabeloner_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"variant" "enum__skabeloner_v_blocks_hero_variant" DEFAULT 'standard',
  	"eyebrow" varchar,
  	"heading" varchar,
  	"heading_level" "enum__skabeloner_v_blocks_hero_heading_level",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_cards_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"linje" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_cards_cards_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"linje" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum__skabeloner_v_blocks_cards_cards_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_cards_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"src_id" integer,
  	"alt" varchar,
  	"placeholder" varchar,
  	"background" "enum__skabeloner_v_blocks_cards_gallery_background" DEFAULT 'sand',
  	"position" varchar,
  	"title" varchar,
  	"text" varchar,
  	"href" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_cards_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__skabeloner_v_blocks_cards_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_skabeloner_v_blocks_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"variant" "enum__skabeloner_v_blocks_cards_variant" DEFAULT 'boxes',
  	"heading" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"heading_level" "enum__skabeloner_v_blocks_cards_heading_level",
  	"subheading_level" "enum__skabeloner_v_blocks_cards_subheading_level",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_tiles_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"linje" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_tiles_tiles_swap_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"billede_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_tiles_tiles" (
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
  	"image_background" "enum__skabeloner_v_blocks_tiles_tiles_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"swap_alt" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_tiles_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__skabeloner_v_blocks_tiles_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_skabeloner_v_blocks_tiles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_level" "enum__skabeloner_v_blocks_tiles_heading_level",
  	"subheading_level" "enum__skabeloner_v_blocks_tiles_subheading_level",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_band_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"linje" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_band_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kicker" varchar,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_band_after" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"linje" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_band_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_band_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__skabeloner_v_blocks_band_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_skabeloner_v_blocks_band" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"variant" "enum__skabeloner_v_blocks_band_variant" DEFAULT 'standard',
  	"heading" varchar,
  	"lead" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"heading_level" "enum__skabeloner_v_blocks_band_heading_level",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_categories_items_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_categories_items" (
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
  	"image_background" "enum__skabeloner_v_blocks_categories_items_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"ratio" "enum__skabeloner_v_blocks_categories_items_ratio",
  	"offset" numeric DEFAULT 0,
  	"pill" "enum__skabeloner_v_blocks_categories_items_pill" DEFAULT 'bottom',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_categories_audiences" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kicker" varchar,
  	"title" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_categories_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__skabeloner_v_blocks_categories_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_skabeloner_v_blocks_categories" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"heading_level" "enum__skabeloner_v_blocks_categories_heading_level",
  	"subheading_level" "enum__skabeloner_v_blocks_categories_subheading_level",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_logos_names" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"linje" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_logos_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__skabeloner_v_blocks_logos_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_skabeloner_v_blocks_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_cases_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"href" varchar,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum__skabeloner_v_blocks_cases_items_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"size" "enum__skabeloner_v_blocks_cases_items_size",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_cases_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__skabeloner_v_blocks_cases_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_skabeloner_v_blocks_cases" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"heading_level" "enum__skabeloner_v_blocks_cases_heading_level",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_quote_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__skabeloner_v_blocks_quote_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_skabeloner_v_blocks_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"author" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_case_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__skabeloner_v_blocks_case_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_skabeloner_v_blocks_case" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"variant" "enum__skabeloner_v_blocks_case_variant" DEFAULT 'strip',
  	"kicker" varchar,
  	"fra_samling_id" integer,
  	"title" varchar,
  	"href" varchar,
  	"link_label" varchar,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum__skabeloner_v_blocks_case_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_case_list_items" (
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
  	"image_background" "enum__skabeloner_v_blocks_case_list_items_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_case_list_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__skabeloner_v_blocks_case_list_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_skabeloner_v_blocks_case_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_level" "enum__skabeloner_v_blocks_case_list_heading_level",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_features_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_features_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__skabeloner_v_blocks_features_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_skabeloner_v_blocks_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"heading_level" "enum__skabeloner_v_blocks_features_heading_level",
  	"subheading_level" "enum__skabeloner_v_blocks_features_subheading_level",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_product_groups_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"linje" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_product_groups_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum__skabeloner_v_blocks_product_groups_items_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_product_groups_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__skabeloner_v_blocks_product_groups_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_skabeloner_v_blocks_product_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_level" "enum__skabeloner_v_blocks_product_groups_heading_level",
  	"subheading_level" "enum__skabeloner_v_blocks_product_groups_subheading_level",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_products_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum__skabeloner_v_blocks_products_items_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"title" varchar,
  	"text" varchar,
  	"meta" varchar,
  	"href" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_products_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__skabeloner_v_blocks_products_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_skabeloner_v_blocks_products" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"tag_id" integer,
  	"max_antal" numeric,
  	"heading_level" "enum__skabeloner_v_blocks_products_heading_level",
  	"subheading_level" "enum__skabeloner_v_blocks_products_subheading_level",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_split_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_split_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__skabeloner_v_blocks_split_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_skabeloner_v_blocks_split" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"heading_level" "enum__skabeloner_v_blocks_split_heading_level",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_values_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_values_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__skabeloner_v_blocks_values_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_skabeloner_v_blocks_values" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"story_heading" varchar,
  	"story" varchar,
  	"process_heading" varchar,
  	"heading_level" "enum__skabeloner_v_blocks_values_heading_level",
  	"subheading_level" "enum__skabeloner_v_blocks_values_subheading_level",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_team_members" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"photo_src_id" integer,
  	"photo_alt" varchar,
  	"photo_placeholder" varchar,
  	"photo_background" "enum__skabeloner_v_blocks_team_members_photo_background" DEFAULT 'sand',
  	"photo_position" varchar,
  	"name" varchar,
  	"role" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_team_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__skabeloner_v_blocks_team_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_skabeloner_v_blocks_team" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"heading_level" "enum__skabeloner_v_blocks_team_heading_level",
  	"subheading_level" "enum__skabeloner_v_blocks_team_subheading_level",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_staff_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__skabeloner_v_blocks_staff_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_skabeloner_v_blocks_staff" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"heading_level" "enum__skabeloner_v_blocks_staff_heading_level",
  	"subheading_level" "enum__skabeloner_v_blocks_staff_subheading_level",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_info_cards_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_info_cards" (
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
  
  CREATE TABLE "_skabeloner_v_blocks_info_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"src_id" integer,
  	"alt" varchar,
  	"placeholder" varchar,
  	"background" "enum__skabeloner_v_blocks_info_gallery_background" DEFAULT 'sand',
  	"position" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_info_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__skabeloner_v_blocks_info_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_skabeloner_v_blocks_info" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"subheading_level" "enum__skabeloner_v_blocks_info_subheading_level",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_quote_form_channels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum__skabeloner_v_blocks_quote_form_channels_icon",
  	"label" varchar,
  	"value" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_quote_form_needs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"checked" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_quote_form_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__skabeloner_v_blocks_quote_form_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_skabeloner_v_blocks_quote_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"note" varchar,
  	"heading_level" "enum__skabeloner_v_blocks_quote_form_heading_level",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_locations_items_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"linje" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_locations_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"email" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_locations_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__skabeloner_v_blocks_locations_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_skabeloner_v_blocks_locations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"card_kicker" varchar,
  	"card_title" varchar,
  	"card_href" varchar,
  	"subheading_level" "enum__skabeloner_v_blocks_locations_subheading_level",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_product_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"src_id" integer,
  	"alt" varchar,
  	"placeholder" varchar,
  	"background" "enum__skabeloner_v_blocks_product_gallery_background" DEFAULT 'sand',
  	"position" varchar,
  	"shape" "enum__skabeloner_v_blocks_product_gallery_shape" DEFAULT 'square',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_product_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_product_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__skabeloner_v_blocks_product_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_skabeloner_v_blocks_product" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"form_heading" varchar,
  	"heading_level" "enum__skabeloner_v_blocks_product_heading_level",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_faq_items_answer" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"linje" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_faq_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__skabeloner_v_blocks_faq_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_skabeloner_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"variant" "enum__skabeloner_v_blocks_faq_variant" DEFAULT 'standard',
  	"heading" varchar,
  	"intro" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"space_above" numeric,
  	"heading_level" "enum__skabeloner_v_blocks_faq_heading_level",
  	"subheading_level" "enum__skabeloner_v_blocks_faq_subheading_level",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_next_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"href" varchar,
  	"primary" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_next_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__skabeloner_v_blocks_next_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_skabeloner_v_blocks_next" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"variant" "enum__skabeloner_v_blocks_next_variant" DEFAULT 'standard',
  	"kicker" varchar DEFAULT 'Hvor vil du hen nu?',
  	"heading_level" "enum__skabeloner_v_blocks_next_heading_level",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_carousel_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"linje" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_carousel_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"image_placeholder" varchar,
  	"image_background" "enum__skabeloner_v_blocks_carousel_items_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"href" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_carousel_hide_on" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__skabeloner_v_blocks_carousel_hide_on",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_skabeloner_v_blocks_carousel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"tag_id" integer,
  	"max_antal" numeric,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"heading_level" "enum__skabeloner_v_blocks_carousel_heading_level",
  	"subheading_level" "enum__skabeloner_v_blocks_carousel_subheading_level",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_skabeloner_v_blocks_genbrugelig" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"sektion_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_skabeloner_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_navn" varchar,
  	"version_beskrivelse" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__skabeloner_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_skabeloner_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"cases_id" integer,
  	"medarbejdere_id" integer,
  	"faq_spoergsmaal_id" integer
  );
  
  CREATE TABLE "cases" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"customer" varchar NOT NULL,
  	"title" varchar,
  	"result" varchar,
  	"text" varchar,
  	"href" varchar,
  	"link_label" varchar DEFAULT 'Se casen',
  	"image_src_id" integer,
  	"image_alt" varchar NOT NULL,
  	"image_placeholder" varchar,
  	"image_background" "enum_cases_image_background" DEFAULT 'sand',
  	"image_position" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "medarbejdere" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"role" varchar,
  	"gruppe" varchar NOT NULL,
  	"raekkefoelge" numeric DEFAULT 100,
  	"photo_src_id" integer,
  	"photo_alt" varchar,
  	"phone_label" varchar,
  	"phone_number" varchar,
  	"email" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "faq_spoergsmaal_answer" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"linje" varchar
  );
  
  CREATE TABLE "faq_spoergsmaal" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar NOT NULL,
  	"emne" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "tags" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"navn" varchar NOT NULL,
  	"slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "faste_tekster_tekster" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"navn" varchar NOT NULL,
  	"vaerdi" varchar NOT NULL,
  	"note" varchar
  );
  
  CREATE TABLE "faste_tekster" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "sider_blocks_case" ADD COLUMN "fra_samling_id" integer;
  ALTER TABLE "sider_blocks_products_items" ADD COLUMN "href" varchar;
  ALTER TABLE "sider_blocks_products_items" ADD COLUMN "link_label" varchar;
  ALTER TABLE "sider_blocks_products" ADD COLUMN "tag_id" integer;
  ALTER TABLE "sider_blocks_products" ADD COLUMN "max_antal" numeric;
  ALTER TABLE "sider_blocks_carousel_items" ADD COLUMN "href" varchar;
  ALTER TABLE "sider_blocks_carousel_items" ADD COLUMN "link_label" varchar;
  ALTER TABLE "sider_blocks_carousel" ADD COLUMN "tag_id" integer;
  ALTER TABLE "sider_blocks_carousel" ADD COLUMN "max_antal" numeric;
  ALTER TABLE "sider" ADD COLUMN "skabelon_id" integer;
  ALTER TABLE "_sider_v_blocks_case" ADD COLUMN "fra_samling_id" integer;
  ALTER TABLE "_sider_v_blocks_products_items" ADD COLUMN "href" varchar;
  ALTER TABLE "_sider_v_blocks_products_items" ADD COLUMN "link_label" varchar;
  ALTER TABLE "_sider_v_blocks_products" ADD COLUMN "tag_id" integer;
  ALTER TABLE "_sider_v_blocks_products" ADD COLUMN "max_antal" numeric;
  ALTER TABLE "_sider_v_blocks_carousel_items" ADD COLUMN "href" varchar;
  ALTER TABLE "_sider_v_blocks_carousel_items" ADD COLUMN "link_label" varchar;
  ALTER TABLE "_sider_v_blocks_carousel" ADD COLUMN "tag_id" integer;
  ALTER TABLE "_sider_v_blocks_carousel" ADD COLUMN "max_antal" numeric;
  ALTER TABLE "_sider_v" ADD COLUMN "version_skabelon_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "gensek_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "skabeloner_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "cases_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "medarbejdere_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "faq_spoergsmaal_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "tags_id" integer;
  ALTER TABLE "sider_blocks_genbrugelig" ADD CONSTRAINT "sider_blocks_genbrugelig_sektion_id_gensek_id_fk" FOREIGN KEY ("sektion_id") REFERENCES "public"."gensek"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "sider_blocks_genbrugelig" ADD CONSTRAINT "sider_blocks_genbrugelig_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sider"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_rels" ADD CONSTRAINT "sider_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."sider"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_rels" ADD CONSTRAINT "sider_rels_cases_fk" FOREIGN KEY ("cases_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_rels" ADD CONSTRAINT "sider_rels_medarbejdere_fk" FOREIGN KEY ("medarbejdere_id") REFERENCES "public"."medarbejdere"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_rels" ADD CONSTRAINT "sider_rels_faq_spoergsmaal_fk" FOREIGN KEY ("faq_spoergsmaal_id") REFERENCES "public"."faq_spoergsmaal"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sider_rels" ADD CONSTRAINT "sider_rels_tags_fk" FOREIGN KEY ("tags_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_genbrugelig" ADD CONSTRAINT "_sider_v_blocks_genbrugelig_sektion_id_gensek_id_fk" FOREIGN KEY ("sektion_id") REFERENCES "public"."gensek"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_genbrugelig" ADD CONSTRAINT "_sider_v_blocks_genbrugelig_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sider_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_rels" ADD CONSTRAINT "_sider_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_sider_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_rels" ADD CONSTRAINT "_sider_v_rels_cases_fk" FOREIGN KEY ("cases_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_rels" ADD CONSTRAINT "_sider_v_rels_medarbejdere_fk" FOREIGN KEY ("medarbejdere_id") REFERENCES "public"."medarbejdere"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_rels" ADD CONSTRAINT "_sider_v_rels_faq_spoergsmaal_fk" FOREIGN KEY ("faq_spoergsmaal_id") REFERENCES "public"."faq_spoergsmaal"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sider_v_rels" ADD CONSTRAINT "_sider_v_rels_tags_fk" FOREIGN KEY ("tags_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_hero_body" ADD CONSTRAINT "gensek_blocks_hero_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_hero_ctas" ADD CONSTRAINT "gensek_blocks_hero_ctas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_hero_stats" ADD CONSTRAINT "gensek_blocks_hero_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_hero_image_hide_on" ADD CONSTRAINT "gensek_blocks_hero_image_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."gensek_blocks_hero_image"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_hero_image" ADD CONSTRAINT "gensek_blocks_hero_image_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "gensek_blocks_hero_image" ADD CONSTRAINT "gensek_blocks_hero_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_hero_swap_images" ADD CONSTRAINT "gensek_blocks_hero_swap_images_billede_id_medier_id_fk" FOREIGN KEY ("billede_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "gensek_blocks_hero_swap_images" ADD CONSTRAINT "gensek_blocks_hero_swap_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_hero_swap"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_hero_swap_hide_on" ADD CONSTRAINT "gensek_blocks_hero_swap_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."gensek_blocks_hero_swap"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_hero_swap" ADD CONSTRAINT "gensek_blocks_hero_swap_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_hero_collage_images" ADD CONSTRAINT "gensek_blocks_hero_collage_images_src_id_medier_id_fk" FOREIGN KEY ("src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "gensek_blocks_hero_collage_images" ADD CONSTRAINT "gensek_blocks_hero_collage_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_hero_collage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_hero_collage_hide_on" ADD CONSTRAINT "gensek_blocks_hero_collage_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."gensek_blocks_hero_collage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_hero_collage" ADD CONSTRAINT "gensek_blocks_hero_collage_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_hero_pair_items" ADD CONSTRAINT "gensek_blocks_hero_pair_items_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "gensek_blocks_hero_pair_items" ADD CONSTRAINT "gensek_blocks_hero_pair_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_hero_pair"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_hero_pair_hide_on" ADD CONSTRAINT "gensek_blocks_hero_pair_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."gensek_blocks_hero_pair"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_hero_pair" ADD CONSTRAINT "gensek_blocks_hero_pair_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_hero_hide_on" ADD CONSTRAINT "gensek_blocks_hero_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."gensek_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_hero" ADD CONSTRAINT "gensek_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_cards_body" ADD CONSTRAINT "gensek_blocks_cards_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_cards_cards_body" ADD CONSTRAINT "gensek_blocks_cards_cards_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_cards_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_cards_cards" ADD CONSTRAINT "gensek_blocks_cards_cards_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "gensek_blocks_cards_cards" ADD CONSTRAINT "gensek_blocks_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_cards_gallery" ADD CONSTRAINT "gensek_blocks_cards_gallery_src_id_medier_id_fk" FOREIGN KEY ("src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "gensek_blocks_cards_gallery" ADD CONSTRAINT "gensek_blocks_cards_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_cards_hide_on" ADD CONSTRAINT "gensek_blocks_cards_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."gensek_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_cards" ADD CONSTRAINT "gensek_blocks_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_tiles_body" ADD CONSTRAINT "gensek_blocks_tiles_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_tiles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_tiles_tiles_swap_images" ADD CONSTRAINT "gensek_blocks_tiles_tiles_swap_images_billede_id_medier_id_fk" FOREIGN KEY ("billede_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "gensek_blocks_tiles_tiles_swap_images" ADD CONSTRAINT "gensek_blocks_tiles_tiles_swap_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_tiles_tiles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_tiles_tiles" ADD CONSTRAINT "gensek_blocks_tiles_tiles_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "gensek_blocks_tiles_tiles" ADD CONSTRAINT "gensek_blocks_tiles_tiles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_tiles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_tiles_hide_on" ADD CONSTRAINT "gensek_blocks_tiles_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."gensek_blocks_tiles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_tiles" ADD CONSTRAINT "gensek_blocks_tiles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_band_body" ADD CONSTRAINT "gensek_blocks_band_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_band_steps" ADD CONSTRAINT "gensek_blocks_band_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_band_after" ADD CONSTRAINT "gensek_blocks_band_after_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_band_links" ADD CONSTRAINT "gensek_blocks_band_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_band_hide_on" ADD CONSTRAINT "gensek_blocks_band_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."gensek_blocks_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_band" ADD CONSTRAINT "gensek_blocks_band_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_categories_items_links" ADD CONSTRAINT "gensek_blocks_categories_items_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_categories_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_categories_items" ADD CONSTRAINT "gensek_blocks_categories_items_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "gensek_blocks_categories_items" ADD CONSTRAINT "gensek_blocks_categories_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_categories_audiences" ADD CONSTRAINT "gensek_blocks_categories_audiences_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_categories_hide_on" ADD CONSTRAINT "gensek_blocks_categories_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."gensek_blocks_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_categories" ADD CONSTRAINT "gensek_blocks_categories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_logos_names" ADD CONSTRAINT "gensek_blocks_logos_names_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_logos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_logos_hide_on" ADD CONSTRAINT "gensek_blocks_logos_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."gensek_blocks_logos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_logos" ADD CONSTRAINT "gensek_blocks_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_cases_items" ADD CONSTRAINT "gensek_blocks_cases_items_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "gensek_blocks_cases_items" ADD CONSTRAINT "gensek_blocks_cases_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_cases_hide_on" ADD CONSTRAINT "gensek_blocks_cases_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."gensek_blocks_cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_cases" ADD CONSTRAINT "gensek_blocks_cases_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_quote_hide_on" ADD CONSTRAINT "gensek_blocks_quote_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."gensek_blocks_quote"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_quote" ADD CONSTRAINT "gensek_blocks_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_case_hide_on" ADD CONSTRAINT "gensek_blocks_case_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."gensek_blocks_case"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_case" ADD CONSTRAINT "gensek_blocks_case_fra_samling_id_cases_id_fk" FOREIGN KEY ("fra_samling_id") REFERENCES "public"."cases"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "gensek_blocks_case" ADD CONSTRAINT "gensek_blocks_case_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "gensek_blocks_case" ADD CONSTRAINT "gensek_blocks_case_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_case_list_items" ADD CONSTRAINT "gensek_blocks_case_list_items_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "gensek_blocks_case_list_items" ADD CONSTRAINT "gensek_blocks_case_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_case_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_case_list_hide_on" ADD CONSTRAINT "gensek_blocks_case_list_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."gensek_blocks_case_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_case_list" ADD CONSTRAINT "gensek_blocks_case_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_features_items" ADD CONSTRAINT "gensek_blocks_features_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_features_hide_on" ADD CONSTRAINT "gensek_blocks_features_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."gensek_blocks_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_features" ADD CONSTRAINT "gensek_blocks_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_product_groups_body" ADD CONSTRAINT "gensek_blocks_product_groups_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_product_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_product_groups_items" ADD CONSTRAINT "gensek_blocks_product_groups_items_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "gensek_blocks_product_groups_items" ADD CONSTRAINT "gensek_blocks_product_groups_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_product_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_product_groups_hide_on" ADD CONSTRAINT "gensek_blocks_product_groups_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."gensek_blocks_product_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_product_groups" ADD CONSTRAINT "gensek_blocks_product_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_products_items" ADD CONSTRAINT "gensek_blocks_products_items_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "gensek_blocks_products_items" ADD CONSTRAINT "gensek_blocks_products_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_products_hide_on" ADD CONSTRAINT "gensek_blocks_products_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."gensek_blocks_products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_products" ADD CONSTRAINT "gensek_blocks_products_tag_id_tags_id_fk" FOREIGN KEY ("tag_id") REFERENCES "public"."tags"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "gensek_blocks_products" ADD CONSTRAINT "gensek_blocks_products_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_split_cards" ADD CONSTRAINT "gensek_blocks_split_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_split"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_split_hide_on" ADD CONSTRAINT "gensek_blocks_split_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."gensek_blocks_split"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_split" ADD CONSTRAINT "gensek_blocks_split_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_values_steps" ADD CONSTRAINT "gensek_blocks_values_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_values"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_values_hide_on" ADD CONSTRAINT "gensek_blocks_values_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."gensek_blocks_values"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_values" ADD CONSTRAINT "gensek_blocks_values_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_team_members" ADD CONSTRAINT "gensek_blocks_team_members_photo_src_id_medier_id_fk" FOREIGN KEY ("photo_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "gensek_blocks_team_members" ADD CONSTRAINT "gensek_blocks_team_members_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_team_hide_on" ADD CONSTRAINT "gensek_blocks_team_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."gensek_blocks_team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_team" ADD CONSTRAINT "gensek_blocks_team_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_staff_hide_on" ADD CONSTRAINT "gensek_blocks_staff_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."gensek_blocks_staff"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_staff" ADD CONSTRAINT "gensek_blocks_staff_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_info_cards_links" ADD CONSTRAINT "gensek_blocks_info_cards_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_info_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_info_cards" ADD CONSTRAINT "gensek_blocks_info_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_info"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_info_gallery" ADD CONSTRAINT "gensek_blocks_info_gallery_src_id_medier_id_fk" FOREIGN KEY ("src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "gensek_blocks_info_gallery" ADD CONSTRAINT "gensek_blocks_info_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_info"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_info_hide_on" ADD CONSTRAINT "gensek_blocks_info_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."gensek_blocks_info"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_info" ADD CONSTRAINT "gensek_blocks_info_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_quote_form_channels" ADD CONSTRAINT "gensek_blocks_quote_form_channels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_quote_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_quote_form_needs" ADD CONSTRAINT "gensek_blocks_quote_form_needs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_quote_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_quote_form_hide_on" ADD CONSTRAINT "gensek_blocks_quote_form_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."gensek_blocks_quote_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_quote_form" ADD CONSTRAINT "gensek_blocks_quote_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_locations_items_lines" ADD CONSTRAINT "gensek_blocks_locations_items_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_locations_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_locations_items" ADD CONSTRAINT "gensek_blocks_locations_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_locations_hide_on" ADD CONSTRAINT "gensek_blocks_locations_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."gensek_blocks_locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_locations" ADD CONSTRAINT "gensek_blocks_locations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_product_gallery" ADD CONSTRAINT "gensek_blocks_product_gallery_src_id_medier_id_fk" FOREIGN KEY ("src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "gensek_blocks_product_gallery" ADD CONSTRAINT "gensek_blocks_product_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_product_facts" ADD CONSTRAINT "gensek_blocks_product_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_product_hide_on" ADD CONSTRAINT "gensek_blocks_product_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."gensek_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_product" ADD CONSTRAINT "gensek_blocks_product_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_faq_items_answer" ADD CONSTRAINT "gensek_blocks_faq_items_answer_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_faq_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_faq_items" ADD CONSTRAINT "gensek_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_faq_hide_on" ADD CONSTRAINT "gensek_blocks_faq_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."gensek_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_faq" ADD CONSTRAINT "gensek_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_next_items" ADD CONSTRAINT "gensek_blocks_next_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_next"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_next_hide_on" ADD CONSTRAINT "gensek_blocks_next_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."gensek_blocks_next"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_next" ADD CONSTRAINT "gensek_blocks_next_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_carousel_body" ADD CONSTRAINT "gensek_blocks_carousel_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_carousel_items" ADD CONSTRAINT "gensek_blocks_carousel_items_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "gensek_blocks_carousel_items" ADD CONSTRAINT "gensek_blocks_carousel_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek_blocks_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_carousel_hide_on" ADD CONSTRAINT "gensek_blocks_carousel_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."gensek_blocks_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_blocks_carousel" ADD CONSTRAINT "gensek_blocks_carousel_tag_id_tags_id_fk" FOREIGN KEY ("tag_id") REFERENCES "public"."tags"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "gensek_blocks_carousel" ADD CONSTRAINT "gensek_blocks_carousel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gensek"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_rels" ADD CONSTRAINT "gensek_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."gensek"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_rels" ADD CONSTRAINT "gensek_rels_cases_fk" FOREIGN KEY ("cases_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_rels" ADD CONSTRAINT "gensek_rels_medarbejdere_fk" FOREIGN KEY ("medarbejdere_id") REFERENCES "public"."medarbejdere"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gensek_rels" ADD CONSTRAINT "gensek_rels_faq_spoergsmaal_fk" FOREIGN KEY ("faq_spoergsmaal_id") REFERENCES "public"."faq_spoergsmaal"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_hero_body" ADD CONSTRAINT "_gensek_v_blocks_hero_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_hero_ctas" ADD CONSTRAINT "_gensek_v_blocks_hero_ctas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_hero_stats" ADD CONSTRAINT "_gensek_v_blocks_hero_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_hero_image_hide_on" ADD CONSTRAINT "_gensek_v_blocks_hero_image_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_gensek_v_blocks_hero_image"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_hero_image" ADD CONSTRAINT "_gensek_v_blocks_hero_image_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_hero_image" ADD CONSTRAINT "_gensek_v_blocks_hero_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_hero_swap_images" ADD CONSTRAINT "_gensek_v_blocks_hero_swap_images_billede_id_medier_id_fk" FOREIGN KEY ("billede_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_hero_swap_images" ADD CONSTRAINT "_gensek_v_blocks_hero_swap_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_hero_swap"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_hero_swap_hide_on" ADD CONSTRAINT "_gensek_v_blocks_hero_swap_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_gensek_v_blocks_hero_swap"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_hero_swap" ADD CONSTRAINT "_gensek_v_blocks_hero_swap_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_hero_collage_images" ADD CONSTRAINT "_gensek_v_blocks_hero_collage_images_src_id_medier_id_fk" FOREIGN KEY ("src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_hero_collage_images" ADD CONSTRAINT "_gensek_v_blocks_hero_collage_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_hero_collage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_hero_collage_hide_on" ADD CONSTRAINT "_gensek_v_blocks_hero_collage_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_gensek_v_blocks_hero_collage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_hero_collage" ADD CONSTRAINT "_gensek_v_blocks_hero_collage_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_hero_pair_items" ADD CONSTRAINT "_gensek_v_blocks_hero_pair_items_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_hero_pair_items" ADD CONSTRAINT "_gensek_v_blocks_hero_pair_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_hero_pair"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_hero_pair_hide_on" ADD CONSTRAINT "_gensek_v_blocks_hero_pair_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_gensek_v_blocks_hero_pair"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_hero_pair" ADD CONSTRAINT "_gensek_v_blocks_hero_pair_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_hero_hide_on" ADD CONSTRAINT "_gensek_v_blocks_hero_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_gensek_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_hero" ADD CONSTRAINT "_gensek_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_cards_body" ADD CONSTRAINT "_gensek_v_blocks_cards_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_cards_cards_body" ADD CONSTRAINT "_gensek_v_blocks_cards_cards_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_cards_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_cards_cards" ADD CONSTRAINT "_gensek_v_blocks_cards_cards_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_cards_cards" ADD CONSTRAINT "_gensek_v_blocks_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_cards_gallery" ADD CONSTRAINT "_gensek_v_blocks_cards_gallery_src_id_medier_id_fk" FOREIGN KEY ("src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_cards_gallery" ADD CONSTRAINT "_gensek_v_blocks_cards_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_cards_hide_on" ADD CONSTRAINT "_gensek_v_blocks_cards_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_gensek_v_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_cards" ADD CONSTRAINT "_gensek_v_blocks_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_tiles_body" ADD CONSTRAINT "_gensek_v_blocks_tiles_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_tiles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_tiles_tiles_swap_images" ADD CONSTRAINT "_gensek_v_blocks_tiles_tiles_swap_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_tiles_tiles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_tiles_tiles_swap_images" ADD CONSTRAINT "_gensek_v_blocks_tiles_tiles_swap_images_billede_id_318e24b7_fk" FOREIGN KEY ("billede_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_tiles_tiles" ADD CONSTRAINT "_gensek_v_blocks_tiles_tiles_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_tiles_tiles" ADD CONSTRAINT "_gensek_v_blocks_tiles_tiles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_tiles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_tiles_hide_on" ADD CONSTRAINT "_gensek_v_blocks_tiles_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_gensek_v_blocks_tiles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_tiles" ADD CONSTRAINT "_gensek_v_blocks_tiles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_band_body" ADD CONSTRAINT "_gensek_v_blocks_band_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_band_steps" ADD CONSTRAINT "_gensek_v_blocks_band_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_band_after" ADD CONSTRAINT "_gensek_v_blocks_band_after_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_band_links" ADD CONSTRAINT "_gensek_v_blocks_band_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_band_hide_on" ADD CONSTRAINT "_gensek_v_blocks_band_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_gensek_v_blocks_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_band" ADD CONSTRAINT "_gensek_v_blocks_band_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_categories_items_links" ADD CONSTRAINT "_gensek_v_blocks_categories_items_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_categories_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_categories_items" ADD CONSTRAINT "_gensek_v_blocks_categories_items_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_categories_items" ADD CONSTRAINT "_gensek_v_blocks_categories_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_categories_audiences" ADD CONSTRAINT "_gensek_v_blocks_categories_audiences_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_categories_hide_on" ADD CONSTRAINT "_gensek_v_blocks_categories_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_gensek_v_blocks_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_categories" ADD CONSTRAINT "_gensek_v_blocks_categories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_logos_names" ADD CONSTRAINT "_gensek_v_blocks_logos_names_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_logos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_logos_hide_on" ADD CONSTRAINT "_gensek_v_blocks_logos_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_gensek_v_blocks_logos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_logos" ADD CONSTRAINT "_gensek_v_blocks_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_cases_items" ADD CONSTRAINT "_gensek_v_blocks_cases_items_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_cases_items" ADD CONSTRAINT "_gensek_v_blocks_cases_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_cases_hide_on" ADD CONSTRAINT "_gensek_v_blocks_cases_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_gensek_v_blocks_cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_cases" ADD CONSTRAINT "_gensek_v_blocks_cases_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_quote_hide_on" ADD CONSTRAINT "_gensek_v_blocks_quote_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_gensek_v_blocks_quote"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_quote" ADD CONSTRAINT "_gensek_v_blocks_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_case_hide_on" ADD CONSTRAINT "_gensek_v_blocks_case_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_gensek_v_blocks_case"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_case" ADD CONSTRAINT "_gensek_v_blocks_case_fra_samling_id_cases_id_fk" FOREIGN KEY ("fra_samling_id") REFERENCES "public"."cases"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_case" ADD CONSTRAINT "_gensek_v_blocks_case_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_case" ADD CONSTRAINT "_gensek_v_blocks_case_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_case_list_items" ADD CONSTRAINT "_gensek_v_blocks_case_list_items_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_case_list_items" ADD CONSTRAINT "_gensek_v_blocks_case_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_case_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_case_list_hide_on" ADD CONSTRAINT "_gensek_v_blocks_case_list_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_gensek_v_blocks_case_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_case_list" ADD CONSTRAINT "_gensek_v_blocks_case_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_features_items" ADD CONSTRAINT "_gensek_v_blocks_features_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_features_hide_on" ADD CONSTRAINT "_gensek_v_blocks_features_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_gensek_v_blocks_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_features" ADD CONSTRAINT "_gensek_v_blocks_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_product_groups_body" ADD CONSTRAINT "_gensek_v_blocks_product_groups_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_product_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_product_groups_items" ADD CONSTRAINT "_gensek_v_blocks_product_groups_items_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_product_groups_items" ADD CONSTRAINT "_gensek_v_blocks_product_groups_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_product_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_product_groups_hide_on" ADD CONSTRAINT "_gensek_v_blocks_product_groups_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_gensek_v_blocks_product_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_product_groups" ADD CONSTRAINT "_gensek_v_blocks_product_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_products_items" ADD CONSTRAINT "_gensek_v_blocks_products_items_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_products_items" ADD CONSTRAINT "_gensek_v_blocks_products_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_products_hide_on" ADD CONSTRAINT "_gensek_v_blocks_products_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_gensek_v_blocks_products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_products" ADD CONSTRAINT "_gensek_v_blocks_products_tag_id_tags_id_fk" FOREIGN KEY ("tag_id") REFERENCES "public"."tags"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_products" ADD CONSTRAINT "_gensek_v_blocks_products_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_split_cards" ADD CONSTRAINT "_gensek_v_blocks_split_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_split"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_split_hide_on" ADD CONSTRAINT "_gensek_v_blocks_split_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_gensek_v_blocks_split"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_split" ADD CONSTRAINT "_gensek_v_blocks_split_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_values_steps" ADD CONSTRAINT "_gensek_v_blocks_values_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_values"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_values_hide_on" ADD CONSTRAINT "_gensek_v_blocks_values_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_gensek_v_blocks_values"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_values" ADD CONSTRAINT "_gensek_v_blocks_values_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_team_members" ADD CONSTRAINT "_gensek_v_blocks_team_members_photo_src_id_medier_id_fk" FOREIGN KEY ("photo_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_team_members" ADD CONSTRAINT "_gensek_v_blocks_team_members_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_team_hide_on" ADD CONSTRAINT "_gensek_v_blocks_team_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_gensek_v_blocks_team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_team" ADD CONSTRAINT "_gensek_v_blocks_team_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_staff_hide_on" ADD CONSTRAINT "_gensek_v_blocks_staff_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_gensek_v_blocks_staff"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_staff" ADD CONSTRAINT "_gensek_v_blocks_staff_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_info_cards_links" ADD CONSTRAINT "_gensek_v_blocks_info_cards_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_info_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_info_cards" ADD CONSTRAINT "_gensek_v_blocks_info_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_info"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_info_gallery" ADD CONSTRAINT "_gensek_v_blocks_info_gallery_src_id_medier_id_fk" FOREIGN KEY ("src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_info_gallery" ADD CONSTRAINT "_gensek_v_blocks_info_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_info"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_info_hide_on" ADD CONSTRAINT "_gensek_v_blocks_info_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_gensek_v_blocks_info"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_info" ADD CONSTRAINT "_gensek_v_blocks_info_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_quote_form_channels" ADD CONSTRAINT "_gensek_v_blocks_quote_form_channels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_quote_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_quote_form_needs" ADD CONSTRAINT "_gensek_v_blocks_quote_form_needs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_quote_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_quote_form_hide_on" ADD CONSTRAINT "_gensek_v_blocks_quote_form_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_gensek_v_blocks_quote_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_quote_form" ADD CONSTRAINT "_gensek_v_blocks_quote_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_locations_items_lines" ADD CONSTRAINT "_gensek_v_blocks_locations_items_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_locations_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_locations_items" ADD CONSTRAINT "_gensek_v_blocks_locations_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_locations_hide_on" ADD CONSTRAINT "_gensek_v_blocks_locations_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_gensek_v_blocks_locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_locations" ADD CONSTRAINT "_gensek_v_blocks_locations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_product_gallery" ADD CONSTRAINT "_gensek_v_blocks_product_gallery_src_id_medier_id_fk" FOREIGN KEY ("src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_product_gallery" ADD CONSTRAINT "_gensek_v_blocks_product_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_product_facts" ADD CONSTRAINT "_gensek_v_blocks_product_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_product_hide_on" ADD CONSTRAINT "_gensek_v_blocks_product_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_gensek_v_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_product" ADD CONSTRAINT "_gensek_v_blocks_product_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_faq_items_answer" ADD CONSTRAINT "_gensek_v_blocks_faq_items_answer_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_faq_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_faq_items" ADD CONSTRAINT "_gensek_v_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_faq_hide_on" ADD CONSTRAINT "_gensek_v_blocks_faq_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_gensek_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_faq" ADD CONSTRAINT "_gensek_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_next_items" ADD CONSTRAINT "_gensek_v_blocks_next_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_next"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_next_hide_on" ADD CONSTRAINT "_gensek_v_blocks_next_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_gensek_v_blocks_next"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_next" ADD CONSTRAINT "_gensek_v_blocks_next_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_carousel_body" ADD CONSTRAINT "_gensek_v_blocks_carousel_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_carousel_items" ADD CONSTRAINT "_gensek_v_blocks_carousel_items_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_carousel_items" ADD CONSTRAINT "_gensek_v_blocks_carousel_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v_blocks_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_carousel_hide_on" ADD CONSTRAINT "_gensek_v_blocks_carousel_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_gensek_v_blocks_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_carousel" ADD CONSTRAINT "_gensek_v_blocks_carousel_tag_id_tags_id_fk" FOREIGN KEY ("tag_id") REFERENCES "public"."tags"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_gensek_v_blocks_carousel" ADD CONSTRAINT "_gensek_v_blocks_carousel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_gensek_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v" ADD CONSTRAINT "_gensek_v_parent_id_gensek_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."gensek"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_gensek_v_rels" ADD CONSTRAINT "_gensek_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_gensek_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_rels" ADD CONSTRAINT "_gensek_v_rels_cases_fk" FOREIGN KEY ("cases_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_rels" ADD CONSTRAINT "_gensek_v_rels_medarbejdere_fk" FOREIGN KEY ("medarbejdere_id") REFERENCES "public"."medarbejdere"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_gensek_v_rels" ADD CONSTRAINT "_gensek_v_rels_faq_spoergsmaal_fk" FOREIGN KEY ("faq_spoergsmaal_id") REFERENCES "public"."faq_spoergsmaal"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_hero_body" ADD CONSTRAINT "skabeloner_blocks_hero_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_hero_ctas" ADD CONSTRAINT "skabeloner_blocks_hero_ctas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_hero_stats" ADD CONSTRAINT "skabeloner_blocks_hero_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_hero_image_hide_on" ADD CONSTRAINT "skabeloner_blocks_hero_image_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."skabeloner_blocks_hero_image"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_hero_image" ADD CONSTRAINT "skabeloner_blocks_hero_image_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_hero_image" ADD CONSTRAINT "skabeloner_blocks_hero_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_hero_swap_images" ADD CONSTRAINT "skabeloner_blocks_hero_swap_images_billede_id_medier_id_fk" FOREIGN KEY ("billede_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_hero_swap_images" ADD CONSTRAINT "skabeloner_blocks_hero_swap_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_hero_swap"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_hero_swap_hide_on" ADD CONSTRAINT "skabeloner_blocks_hero_swap_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."skabeloner_blocks_hero_swap"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_hero_swap" ADD CONSTRAINT "skabeloner_blocks_hero_swap_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_hero_collage_images" ADD CONSTRAINT "skabeloner_blocks_hero_collage_images_src_id_medier_id_fk" FOREIGN KEY ("src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_hero_collage_images" ADD CONSTRAINT "skabeloner_blocks_hero_collage_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_hero_collage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_hero_collage_hide_on" ADD CONSTRAINT "skabeloner_blocks_hero_collage_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."skabeloner_blocks_hero_collage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_hero_collage" ADD CONSTRAINT "skabeloner_blocks_hero_collage_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_hero_pair_items" ADD CONSTRAINT "skabeloner_blocks_hero_pair_items_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_hero_pair_items" ADD CONSTRAINT "skabeloner_blocks_hero_pair_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_hero_pair"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_hero_pair_hide_on" ADD CONSTRAINT "skabeloner_blocks_hero_pair_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."skabeloner_blocks_hero_pair"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_hero_pair" ADD CONSTRAINT "skabeloner_blocks_hero_pair_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_hero_hide_on" ADD CONSTRAINT "skabeloner_blocks_hero_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."skabeloner_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_hero" ADD CONSTRAINT "skabeloner_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_cards_body" ADD CONSTRAINT "skabeloner_blocks_cards_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_cards_cards_body" ADD CONSTRAINT "skabeloner_blocks_cards_cards_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_cards_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_cards_cards" ADD CONSTRAINT "skabeloner_blocks_cards_cards_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_cards_cards" ADD CONSTRAINT "skabeloner_blocks_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_cards_gallery" ADD CONSTRAINT "skabeloner_blocks_cards_gallery_src_id_medier_id_fk" FOREIGN KEY ("src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_cards_gallery" ADD CONSTRAINT "skabeloner_blocks_cards_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_cards_hide_on" ADD CONSTRAINT "skabeloner_blocks_cards_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."skabeloner_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_cards" ADD CONSTRAINT "skabeloner_blocks_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_tiles_body" ADD CONSTRAINT "skabeloner_blocks_tiles_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_tiles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_tiles_tiles_swap_images" ADD CONSTRAINT "skabeloner_blocks_tiles_tiles_swap_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_tiles_tiles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_tiles_tiles_swap_images" ADD CONSTRAINT "skabeloner_blocks_tiles_tiles_swap_images_billede_i_c7d66cf6_fk" FOREIGN KEY ("billede_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_tiles_tiles" ADD CONSTRAINT "skabeloner_blocks_tiles_tiles_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_tiles_tiles" ADD CONSTRAINT "skabeloner_blocks_tiles_tiles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_tiles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_tiles_hide_on" ADD CONSTRAINT "skabeloner_blocks_tiles_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."skabeloner_blocks_tiles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_tiles" ADD CONSTRAINT "skabeloner_blocks_tiles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_band_body" ADD CONSTRAINT "skabeloner_blocks_band_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_band_steps" ADD CONSTRAINT "skabeloner_blocks_band_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_band_after" ADD CONSTRAINT "skabeloner_blocks_band_after_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_band_links" ADD CONSTRAINT "skabeloner_blocks_band_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_band_hide_on" ADD CONSTRAINT "skabeloner_blocks_band_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."skabeloner_blocks_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_band" ADD CONSTRAINT "skabeloner_blocks_band_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_categories_items_links" ADD CONSTRAINT "skabeloner_blocks_categories_items_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_categories_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_categories_items" ADD CONSTRAINT "skabeloner_blocks_categories_items_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_categories_items" ADD CONSTRAINT "skabeloner_blocks_categories_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_categories_audiences" ADD CONSTRAINT "skabeloner_blocks_categories_audiences_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_categories_hide_on" ADD CONSTRAINT "skabeloner_blocks_categories_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."skabeloner_blocks_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_categories" ADD CONSTRAINT "skabeloner_blocks_categories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_logos_names" ADD CONSTRAINT "skabeloner_blocks_logos_names_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_logos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_logos_hide_on" ADD CONSTRAINT "skabeloner_blocks_logos_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."skabeloner_blocks_logos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_logos" ADD CONSTRAINT "skabeloner_blocks_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_cases_items" ADD CONSTRAINT "skabeloner_blocks_cases_items_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_cases_items" ADD CONSTRAINT "skabeloner_blocks_cases_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_cases_hide_on" ADD CONSTRAINT "skabeloner_blocks_cases_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."skabeloner_blocks_cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_cases" ADD CONSTRAINT "skabeloner_blocks_cases_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_quote_hide_on" ADD CONSTRAINT "skabeloner_blocks_quote_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."skabeloner_blocks_quote"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_quote" ADD CONSTRAINT "skabeloner_blocks_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_case_hide_on" ADD CONSTRAINT "skabeloner_blocks_case_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."skabeloner_blocks_case"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_case" ADD CONSTRAINT "skabeloner_blocks_case_fra_samling_id_cases_id_fk" FOREIGN KEY ("fra_samling_id") REFERENCES "public"."cases"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_case" ADD CONSTRAINT "skabeloner_blocks_case_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_case" ADD CONSTRAINT "skabeloner_blocks_case_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_case_list_items" ADD CONSTRAINT "skabeloner_blocks_case_list_items_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_case_list_items" ADD CONSTRAINT "skabeloner_blocks_case_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_case_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_case_list_hide_on" ADD CONSTRAINT "skabeloner_blocks_case_list_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."skabeloner_blocks_case_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_case_list" ADD CONSTRAINT "skabeloner_blocks_case_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_features_items" ADD CONSTRAINT "skabeloner_blocks_features_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_features_hide_on" ADD CONSTRAINT "skabeloner_blocks_features_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."skabeloner_blocks_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_features" ADD CONSTRAINT "skabeloner_blocks_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_product_groups_body" ADD CONSTRAINT "skabeloner_blocks_product_groups_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_product_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_product_groups_items" ADD CONSTRAINT "skabeloner_blocks_product_groups_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_product_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_product_groups_items" ADD CONSTRAINT "skabeloner_blocks_product_groups_items_image_src_id_9d1a4676_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_product_groups_hide_on" ADD CONSTRAINT "skabeloner_blocks_product_groups_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."skabeloner_blocks_product_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_product_groups" ADD CONSTRAINT "skabeloner_blocks_product_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_products_items" ADD CONSTRAINT "skabeloner_blocks_products_items_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_products_items" ADD CONSTRAINT "skabeloner_blocks_products_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_products_hide_on" ADD CONSTRAINT "skabeloner_blocks_products_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."skabeloner_blocks_products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_products" ADD CONSTRAINT "skabeloner_blocks_products_tag_id_tags_id_fk" FOREIGN KEY ("tag_id") REFERENCES "public"."tags"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_products" ADD CONSTRAINT "skabeloner_blocks_products_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_split_cards" ADD CONSTRAINT "skabeloner_blocks_split_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_split"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_split_hide_on" ADD CONSTRAINT "skabeloner_blocks_split_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."skabeloner_blocks_split"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_split" ADD CONSTRAINT "skabeloner_blocks_split_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_values_steps" ADD CONSTRAINT "skabeloner_blocks_values_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_values"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_values_hide_on" ADD CONSTRAINT "skabeloner_blocks_values_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."skabeloner_blocks_values"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_values" ADD CONSTRAINT "skabeloner_blocks_values_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_team_members" ADD CONSTRAINT "skabeloner_blocks_team_members_photo_src_id_medier_id_fk" FOREIGN KEY ("photo_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_team_members" ADD CONSTRAINT "skabeloner_blocks_team_members_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_team_hide_on" ADD CONSTRAINT "skabeloner_blocks_team_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."skabeloner_blocks_team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_team" ADD CONSTRAINT "skabeloner_blocks_team_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_staff_hide_on" ADD CONSTRAINT "skabeloner_blocks_staff_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."skabeloner_blocks_staff"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_staff" ADD CONSTRAINT "skabeloner_blocks_staff_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_info_cards_links" ADD CONSTRAINT "skabeloner_blocks_info_cards_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_info_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_info_cards" ADD CONSTRAINT "skabeloner_blocks_info_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_info"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_info_gallery" ADD CONSTRAINT "skabeloner_blocks_info_gallery_src_id_medier_id_fk" FOREIGN KEY ("src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_info_gallery" ADD CONSTRAINT "skabeloner_blocks_info_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_info"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_info_hide_on" ADD CONSTRAINT "skabeloner_blocks_info_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."skabeloner_blocks_info"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_info" ADD CONSTRAINT "skabeloner_blocks_info_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_quote_form_channels" ADD CONSTRAINT "skabeloner_blocks_quote_form_channels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_quote_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_quote_form_needs" ADD CONSTRAINT "skabeloner_blocks_quote_form_needs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_quote_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_quote_form_hide_on" ADD CONSTRAINT "skabeloner_blocks_quote_form_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."skabeloner_blocks_quote_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_quote_form" ADD CONSTRAINT "skabeloner_blocks_quote_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_locations_items_lines" ADD CONSTRAINT "skabeloner_blocks_locations_items_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_locations_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_locations_items" ADD CONSTRAINT "skabeloner_blocks_locations_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_locations_hide_on" ADD CONSTRAINT "skabeloner_blocks_locations_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."skabeloner_blocks_locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_locations" ADD CONSTRAINT "skabeloner_blocks_locations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_product_gallery" ADD CONSTRAINT "skabeloner_blocks_product_gallery_src_id_medier_id_fk" FOREIGN KEY ("src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_product_gallery" ADD CONSTRAINT "skabeloner_blocks_product_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_product_facts" ADD CONSTRAINT "skabeloner_blocks_product_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_product_hide_on" ADD CONSTRAINT "skabeloner_blocks_product_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."skabeloner_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_product" ADD CONSTRAINT "skabeloner_blocks_product_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_faq_items_answer" ADD CONSTRAINT "skabeloner_blocks_faq_items_answer_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_faq_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_faq_items" ADD CONSTRAINT "skabeloner_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_faq_hide_on" ADD CONSTRAINT "skabeloner_blocks_faq_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."skabeloner_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_faq" ADD CONSTRAINT "skabeloner_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_next_items" ADD CONSTRAINT "skabeloner_blocks_next_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_next"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_next_hide_on" ADD CONSTRAINT "skabeloner_blocks_next_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."skabeloner_blocks_next"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_next" ADD CONSTRAINT "skabeloner_blocks_next_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_carousel_body" ADD CONSTRAINT "skabeloner_blocks_carousel_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_carousel_items" ADD CONSTRAINT "skabeloner_blocks_carousel_items_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_carousel_items" ADD CONSTRAINT "skabeloner_blocks_carousel_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner_blocks_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_carousel_hide_on" ADD CONSTRAINT "skabeloner_blocks_carousel_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."skabeloner_blocks_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_carousel" ADD CONSTRAINT "skabeloner_blocks_carousel_tag_id_tags_id_fk" FOREIGN KEY ("tag_id") REFERENCES "public"."tags"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_carousel" ADD CONSTRAINT "skabeloner_blocks_carousel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_genbrugelig" ADD CONSTRAINT "skabeloner_blocks_genbrugelig_sektion_id_gensek_id_fk" FOREIGN KEY ("sektion_id") REFERENCES "public"."gensek"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "skabeloner_blocks_genbrugelig" ADD CONSTRAINT "skabeloner_blocks_genbrugelig_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skabeloner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_rels" ADD CONSTRAINT "skabeloner_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."skabeloner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_rels" ADD CONSTRAINT "skabeloner_rels_cases_fk" FOREIGN KEY ("cases_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_rels" ADD CONSTRAINT "skabeloner_rels_medarbejdere_fk" FOREIGN KEY ("medarbejdere_id") REFERENCES "public"."medarbejdere"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skabeloner_rels" ADD CONSTRAINT "skabeloner_rels_faq_spoergsmaal_fk" FOREIGN KEY ("faq_spoergsmaal_id") REFERENCES "public"."faq_spoergsmaal"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_hero_body" ADD CONSTRAINT "_skabeloner_v_blocks_hero_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_hero_ctas" ADD CONSTRAINT "_skabeloner_v_blocks_hero_ctas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_hero_stats" ADD CONSTRAINT "_skabeloner_v_blocks_hero_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_hero_image_hide_on" ADD CONSTRAINT "_skabeloner_v_blocks_hero_image_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_skabeloner_v_blocks_hero_image"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_hero_image" ADD CONSTRAINT "_skabeloner_v_blocks_hero_image_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_hero_image" ADD CONSTRAINT "_skabeloner_v_blocks_hero_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_hero_swap_images" ADD CONSTRAINT "_skabeloner_v_blocks_hero_swap_images_billede_id_medier_id_fk" FOREIGN KEY ("billede_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_hero_swap_images" ADD CONSTRAINT "_skabeloner_v_blocks_hero_swap_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_hero_swap"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_hero_swap_hide_on" ADD CONSTRAINT "_skabeloner_v_blocks_hero_swap_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_skabeloner_v_blocks_hero_swap"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_hero_swap" ADD CONSTRAINT "_skabeloner_v_blocks_hero_swap_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_hero_collage_images" ADD CONSTRAINT "_skabeloner_v_blocks_hero_collage_images_src_id_medier_id_fk" FOREIGN KEY ("src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_hero_collage_images" ADD CONSTRAINT "_skabeloner_v_blocks_hero_collage_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_hero_collage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_hero_collage_hide_on" ADD CONSTRAINT "_skabeloner_v_blocks_hero_collage_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_skabeloner_v_blocks_hero_collage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_hero_collage" ADD CONSTRAINT "_skabeloner_v_blocks_hero_collage_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_hero_pair_items" ADD CONSTRAINT "_skabeloner_v_blocks_hero_pair_items_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_hero_pair_items" ADD CONSTRAINT "_skabeloner_v_blocks_hero_pair_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_hero_pair"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_hero_pair_hide_on" ADD CONSTRAINT "_skabeloner_v_blocks_hero_pair_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_skabeloner_v_blocks_hero_pair"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_hero_pair" ADD CONSTRAINT "_skabeloner_v_blocks_hero_pair_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_hero_hide_on" ADD CONSTRAINT "_skabeloner_v_blocks_hero_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_skabeloner_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_hero" ADD CONSTRAINT "_skabeloner_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_cards_body" ADD CONSTRAINT "_skabeloner_v_blocks_cards_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_cards_cards_body" ADD CONSTRAINT "_skabeloner_v_blocks_cards_cards_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_cards_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_cards_cards" ADD CONSTRAINT "_skabeloner_v_blocks_cards_cards_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_cards_cards" ADD CONSTRAINT "_skabeloner_v_blocks_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_cards_gallery" ADD CONSTRAINT "_skabeloner_v_blocks_cards_gallery_src_id_medier_id_fk" FOREIGN KEY ("src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_cards_gallery" ADD CONSTRAINT "_skabeloner_v_blocks_cards_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_cards_hide_on" ADD CONSTRAINT "_skabeloner_v_blocks_cards_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_skabeloner_v_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_cards" ADD CONSTRAINT "_skabeloner_v_blocks_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_tiles_body" ADD CONSTRAINT "_skabeloner_v_blocks_tiles_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_tiles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_tiles_tiles_swap_images" ADD CONSTRAINT "_skabeloner_v_blocks_tiles_tiles_swap_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_tiles_tiles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_tiles_tiles_swap_images" ADD CONSTRAINT "_skabeloner_v_blocks_tiles_tiles_swap_images_billed_db0e9724_fk" FOREIGN KEY ("billede_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_tiles_tiles" ADD CONSTRAINT "_skabeloner_v_blocks_tiles_tiles_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_tiles_tiles" ADD CONSTRAINT "_skabeloner_v_blocks_tiles_tiles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_tiles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_tiles_hide_on" ADD CONSTRAINT "_skabeloner_v_blocks_tiles_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_skabeloner_v_blocks_tiles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_tiles" ADD CONSTRAINT "_skabeloner_v_blocks_tiles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_band_body" ADD CONSTRAINT "_skabeloner_v_blocks_band_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_band_steps" ADD CONSTRAINT "_skabeloner_v_blocks_band_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_band_after" ADD CONSTRAINT "_skabeloner_v_blocks_band_after_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_band_links" ADD CONSTRAINT "_skabeloner_v_blocks_band_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_band_hide_on" ADD CONSTRAINT "_skabeloner_v_blocks_band_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_skabeloner_v_blocks_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_band" ADD CONSTRAINT "_skabeloner_v_blocks_band_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_categories_items_links" ADD CONSTRAINT "_skabeloner_v_blocks_categories_items_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_categories_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_categories_items" ADD CONSTRAINT "_skabeloner_v_blocks_categories_items_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_categories_items" ADD CONSTRAINT "_skabeloner_v_blocks_categories_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_categories_audiences" ADD CONSTRAINT "_skabeloner_v_blocks_categories_audiences_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_categories_hide_on" ADD CONSTRAINT "_skabeloner_v_blocks_categories_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_skabeloner_v_blocks_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_categories" ADD CONSTRAINT "_skabeloner_v_blocks_categories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_logos_names" ADD CONSTRAINT "_skabeloner_v_blocks_logos_names_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_logos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_logos_hide_on" ADD CONSTRAINT "_skabeloner_v_blocks_logos_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_skabeloner_v_blocks_logos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_logos" ADD CONSTRAINT "_skabeloner_v_blocks_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_cases_items" ADD CONSTRAINT "_skabeloner_v_blocks_cases_items_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_cases_items" ADD CONSTRAINT "_skabeloner_v_blocks_cases_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_cases_hide_on" ADD CONSTRAINT "_skabeloner_v_blocks_cases_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_skabeloner_v_blocks_cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_cases" ADD CONSTRAINT "_skabeloner_v_blocks_cases_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_quote_hide_on" ADD CONSTRAINT "_skabeloner_v_blocks_quote_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_skabeloner_v_blocks_quote"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_quote" ADD CONSTRAINT "_skabeloner_v_blocks_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_case_hide_on" ADD CONSTRAINT "_skabeloner_v_blocks_case_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_skabeloner_v_blocks_case"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_case" ADD CONSTRAINT "_skabeloner_v_blocks_case_fra_samling_id_cases_id_fk" FOREIGN KEY ("fra_samling_id") REFERENCES "public"."cases"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_case" ADD CONSTRAINT "_skabeloner_v_blocks_case_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_case" ADD CONSTRAINT "_skabeloner_v_blocks_case_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_case_list_items" ADD CONSTRAINT "_skabeloner_v_blocks_case_list_items_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_case_list_items" ADD CONSTRAINT "_skabeloner_v_blocks_case_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_case_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_case_list_hide_on" ADD CONSTRAINT "_skabeloner_v_blocks_case_list_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_skabeloner_v_blocks_case_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_case_list" ADD CONSTRAINT "_skabeloner_v_blocks_case_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_features_items" ADD CONSTRAINT "_skabeloner_v_blocks_features_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_features_hide_on" ADD CONSTRAINT "_skabeloner_v_blocks_features_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_skabeloner_v_blocks_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_features" ADD CONSTRAINT "_skabeloner_v_blocks_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_product_groups_body" ADD CONSTRAINT "_skabeloner_v_blocks_product_groups_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_product_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_product_groups_items" ADD CONSTRAINT "_skabeloner_v_blocks_product_groups_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_product_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_product_groups_items" ADD CONSTRAINT "_skabeloner_v_blocks_product_groups_items_image_src_6914bb84_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_product_groups_hide_on" ADD CONSTRAINT "_skabeloner_v_blocks_product_groups_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_skabeloner_v_blocks_product_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_product_groups" ADD CONSTRAINT "_skabeloner_v_blocks_product_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_products_items" ADD CONSTRAINT "_skabeloner_v_blocks_products_items_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_products_items" ADD CONSTRAINT "_skabeloner_v_blocks_products_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_products_hide_on" ADD CONSTRAINT "_skabeloner_v_blocks_products_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_skabeloner_v_blocks_products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_products" ADD CONSTRAINT "_skabeloner_v_blocks_products_tag_id_tags_id_fk" FOREIGN KEY ("tag_id") REFERENCES "public"."tags"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_products" ADD CONSTRAINT "_skabeloner_v_blocks_products_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_split_cards" ADD CONSTRAINT "_skabeloner_v_blocks_split_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_split"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_split_hide_on" ADD CONSTRAINT "_skabeloner_v_blocks_split_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_skabeloner_v_blocks_split"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_split" ADD CONSTRAINT "_skabeloner_v_blocks_split_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_values_steps" ADD CONSTRAINT "_skabeloner_v_blocks_values_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_values"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_values_hide_on" ADD CONSTRAINT "_skabeloner_v_blocks_values_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_skabeloner_v_blocks_values"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_values" ADD CONSTRAINT "_skabeloner_v_blocks_values_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_team_members" ADD CONSTRAINT "_skabeloner_v_blocks_team_members_photo_src_id_medier_id_fk" FOREIGN KEY ("photo_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_team_members" ADD CONSTRAINT "_skabeloner_v_blocks_team_members_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_team_hide_on" ADD CONSTRAINT "_skabeloner_v_blocks_team_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_skabeloner_v_blocks_team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_team" ADD CONSTRAINT "_skabeloner_v_blocks_team_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_staff_hide_on" ADD CONSTRAINT "_skabeloner_v_blocks_staff_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_skabeloner_v_blocks_staff"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_staff" ADD CONSTRAINT "_skabeloner_v_blocks_staff_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_info_cards_links" ADD CONSTRAINT "_skabeloner_v_blocks_info_cards_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_info_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_info_cards" ADD CONSTRAINT "_skabeloner_v_blocks_info_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_info"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_info_gallery" ADD CONSTRAINT "_skabeloner_v_blocks_info_gallery_src_id_medier_id_fk" FOREIGN KEY ("src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_info_gallery" ADD CONSTRAINT "_skabeloner_v_blocks_info_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_info"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_info_hide_on" ADD CONSTRAINT "_skabeloner_v_blocks_info_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_skabeloner_v_blocks_info"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_info" ADD CONSTRAINT "_skabeloner_v_blocks_info_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_quote_form_channels" ADD CONSTRAINT "_skabeloner_v_blocks_quote_form_channels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_quote_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_quote_form_needs" ADD CONSTRAINT "_skabeloner_v_blocks_quote_form_needs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_quote_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_quote_form_hide_on" ADD CONSTRAINT "_skabeloner_v_blocks_quote_form_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_skabeloner_v_blocks_quote_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_quote_form" ADD CONSTRAINT "_skabeloner_v_blocks_quote_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_locations_items_lines" ADD CONSTRAINT "_skabeloner_v_blocks_locations_items_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_locations_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_locations_items" ADD CONSTRAINT "_skabeloner_v_blocks_locations_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_locations_hide_on" ADD CONSTRAINT "_skabeloner_v_blocks_locations_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_skabeloner_v_blocks_locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_locations" ADD CONSTRAINT "_skabeloner_v_blocks_locations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_product_gallery" ADD CONSTRAINT "_skabeloner_v_blocks_product_gallery_src_id_medier_id_fk" FOREIGN KEY ("src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_product_gallery" ADD CONSTRAINT "_skabeloner_v_blocks_product_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_product_facts" ADD CONSTRAINT "_skabeloner_v_blocks_product_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_product_hide_on" ADD CONSTRAINT "_skabeloner_v_blocks_product_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_skabeloner_v_blocks_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_product" ADD CONSTRAINT "_skabeloner_v_blocks_product_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_faq_items_answer" ADD CONSTRAINT "_skabeloner_v_blocks_faq_items_answer_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_faq_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_faq_items" ADD CONSTRAINT "_skabeloner_v_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_faq_hide_on" ADD CONSTRAINT "_skabeloner_v_blocks_faq_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_skabeloner_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_faq" ADD CONSTRAINT "_skabeloner_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_next_items" ADD CONSTRAINT "_skabeloner_v_blocks_next_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_next"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_next_hide_on" ADD CONSTRAINT "_skabeloner_v_blocks_next_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_skabeloner_v_blocks_next"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_next" ADD CONSTRAINT "_skabeloner_v_blocks_next_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_carousel_body" ADD CONSTRAINT "_skabeloner_v_blocks_carousel_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_carousel_items" ADD CONSTRAINT "_skabeloner_v_blocks_carousel_items_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_carousel_items" ADD CONSTRAINT "_skabeloner_v_blocks_carousel_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v_blocks_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_carousel_hide_on" ADD CONSTRAINT "_skabeloner_v_blocks_carousel_hide_on_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_skabeloner_v_blocks_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_carousel" ADD CONSTRAINT "_skabeloner_v_blocks_carousel_tag_id_tags_id_fk" FOREIGN KEY ("tag_id") REFERENCES "public"."tags"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_carousel" ADD CONSTRAINT "_skabeloner_v_blocks_carousel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_genbrugelig" ADD CONSTRAINT "_skabeloner_v_blocks_genbrugelig_sektion_id_gensek_id_fk" FOREIGN KEY ("sektion_id") REFERENCES "public"."gensek"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_blocks_genbrugelig" ADD CONSTRAINT "_skabeloner_v_blocks_genbrugelig_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_skabeloner_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v" ADD CONSTRAINT "_skabeloner_v_parent_id_skabeloner_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."skabeloner"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_rels" ADD CONSTRAINT "_skabeloner_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_skabeloner_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_rels" ADD CONSTRAINT "_skabeloner_v_rels_cases_fk" FOREIGN KEY ("cases_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_rels" ADD CONSTRAINT "_skabeloner_v_rels_medarbejdere_fk" FOREIGN KEY ("medarbejdere_id") REFERENCES "public"."medarbejdere"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_skabeloner_v_rels" ADD CONSTRAINT "_skabeloner_v_rels_faq_spoergsmaal_fk" FOREIGN KEY ("faq_spoergsmaal_id") REFERENCES "public"."faq_spoergsmaal"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases" ADD CONSTRAINT "cases_image_src_id_medier_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "medarbejdere" ADD CONSTRAINT "medarbejdere_photo_src_id_medier_id_fk" FOREIGN KEY ("photo_src_id") REFERENCES "public"."medier"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "faq_spoergsmaal_answer" ADD CONSTRAINT "faq_spoergsmaal_answer_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."faq_spoergsmaal"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "faste_tekster_tekster" ADD CONSTRAINT "faste_tekster_tekster_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."faste_tekster"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "sider_blocks_genbrugelig_order_idx" ON "sider_blocks_genbrugelig" USING btree ("_order");
  CREATE INDEX "sider_blocks_genbrugelig_parent_id_idx" ON "sider_blocks_genbrugelig" USING btree ("_parent_id");
  CREATE INDEX "sider_blocks_genbrugelig_path_idx" ON "sider_blocks_genbrugelig" USING btree ("_path");
  CREATE INDEX "sider_blocks_genbrugelig_sektion_idx" ON "sider_blocks_genbrugelig" USING btree ("sektion_id");
  CREATE INDEX "sider_rels_order_idx" ON "sider_rels" USING btree ("order");
  CREATE INDEX "sider_rels_parent_idx" ON "sider_rels" USING btree ("parent_id");
  CREATE INDEX "sider_rels_path_idx" ON "sider_rels" USING btree ("path");
  CREATE INDEX "sider_rels_cases_id_idx" ON "sider_rels" USING btree ("cases_id");
  CREATE INDEX "sider_rels_medarbejdere_id_idx" ON "sider_rels" USING btree ("medarbejdere_id");
  CREATE INDEX "sider_rels_faq_spoergsmaal_id_idx" ON "sider_rels" USING btree ("faq_spoergsmaal_id");
  CREATE INDEX "sider_rels_tags_id_idx" ON "sider_rels" USING btree ("tags_id");
  CREATE INDEX "_sider_v_blocks_genbrugelig_order_idx" ON "_sider_v_blocks_genbrugelig" USING btree ("_order");
  CREATE INDEX "_sider_v_blocks_genbrugelig_parent_id_idx" ON "_sider_v_blocks_genbrugelig" USING btree ("_parent_id");
  CREATE INDEX "_sider_v_blocks_genbrugelig_path_idx" ON "_sider_v_blocks_genbrugelig" USING btree ("_path");
  CREATE INDEX "_sider_v_blocks_genbrugelig_sektion_idx" ON "_sider_v_blocks_genbrugelig" USING btree ("sektion_id");
  CREATE INDEX "_sider_v_rels_order_idx" ON "_sider_v_rels" USING btree ("order");
  CREATE INDEX "_sider_v_rels_parent_idx" ON "_sider_v_rels" USING btree ("parent_id");
  CREATE INDEX "_sider_v_rels_path_idx" ON "_sider_v_rels" USING btree ("path");
  CREATE INDEX "_sider_v_rels_cases_id_idx" ON "_sider_v_rels" USING btree ("cases_id");
  CREATE INDEX "_sider_v_rels_medarbejdere_id_idx" ON "_sider_v_rels" USING btree ("medarbejdere_id");
  CREATE INDEX "_sider_v_rels_faq_spoergsmaal_id_idx" ON "_sider_v_rels" USING btree ("faq_spoergsmaal_id");
  CREATE INDEX "_sider_v_rels_tags_id_idx" ON "_sider_v_rels" USING btree ("tags_id");
  CREATE INDEX "gensek_blocks_hero_body_order_idx" ON "gensek_blocks_hero_body" USING btree ("_order");
  CREATE INDEX "gensek_blocks_hero_body_parent_id_idx" ON "gensek_blocks_hero_body" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_hero_ctas_order_idx" ON "gensek_blocks_hero_ctas" USING btree ("_order");
  CREATE INDEX "gensek_blocks_hero_ctas_parent_id_idx" ON "gensek_blocks_hero_ctas" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_hero_stats_order_idx" ON "gensek_blocks_hero_stats" USING btree ("_order");
  CREATE INDEX "gensek_blocks_hero_stats_parent_id_idx" ON "gensek_blocks_hero_stats" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_hero_image_hide_on_order_idx" ON "gensek_blocks_hero_image_hide_on" USING btree ("order");
  CREATE INDEX "gensek_blocks_hero_image_hide_on_parent_idx" ON "gensek_blocks_hero_image_hide_on" USING btree ("parent_id");
  CREATE INDEX "gensek_blocks_hero_image_order_idx" ON "gensek_blocks_hero_image" USING btree ("_order");
  CREATE INDEX "gensek_blocks_hero_image_parent_id_idx" ON "gensek_blocks_hero_image" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_hero_image_path_idx" ON "gensek_blocks_hero_image" USING btree ("_path");
  CREATE INDEX "gensek_blocks_hero_image_image_image_src_idx" ON "gensek_blocks_hero_image" USING btree ("image_src_id");
  CREATE INDEX "gensek_blocks_hero_swap_images_order_idx" ON "gensek_blocks_hero_swap_images" USING btree ("_order");
  CREATE INDEX "gensek_blocks_hero_swap_images_parent_id_idx" ON "gensek_blocks_hero_swap_images" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_hero_swap_images_billede_idx" ON "gensek_blocks_hero_swap_images" USING btree ("billede_id");
  CREATE INDEX "gensek_blocks_hero_swap_hide_on_order_idx" ON "gensek_blocks_hero_swap_hide_on" USING btree ("order");
  CREATE INDEX "gensek_blocks_hero_swap_hide_on_parent_idx" ON "gensek_blocks_hero_swap_hide_on" USING btree ("parent_id");
  CREATE INDEX "gensek_blocks_hero_swap_order_idx" ON "gensek_blocks_hero_swap" USING btree ("_order");
  CREATE INDEX "gensek_blocks_hero_swap_parent_id_idx" ON "gensek_blocks_hero_swap" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_hero_swap_path_idx" ON "gensek_blocks_hero_swap" USING btree ("_path");
  CREATE INDEX "gensek_blocks_hero_collage_images_order_idx" ON "gensek_blocks_hero_collage_images" USING btree ("_order");
  CREATE INDEX "gensek_blocks_hero_collage_images_parent_id_idx" ON "gensek_blocks_hero_collage_images" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_hero_collage_images_src_idx" ON "gensek_blocks_hero_collage_images" USING btree ("src_id");
  CREATE INDEX "gensek_blocks_hero_collage_hide_on_order_idx" ON "gensek_blocks_hero_collage_hide_on" USING btree ("order");
  CREATE INDEX "gensek_blocks_hero_collage_hide_on_parent_idx" ON "gensek_blocks_hero_collage_hide_on" USING btree ("parent_id");
  CREATE INDEX "gensek_blocks_hero_collage_order_idx" ON "gensek_blocks_hero_collage" USING btree ("_order");
  CREATE INDEX "gensek_blocks_hero_collage_parent_id_idx" ON "gensek_blocks_hero_collage" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_hero_collage_path_idx" ON "gensek_blocks_hero_collage" USING btree ("_path");
  CREATE INDEX "gensek_blocks_hero_pair_items_order_idx" ON "gensek_blocks_hero_pair_items" USING btree ("_order");
  CREATE INDEX "gensek_blocks_hero_pair_items_parent_id_idx" ON "gensek_blocks_hero_pair_items" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_hero_pair_items_image_image_src_idx" ON "gensek_blocks_hero_pair_items" USING btree ("image_src_id");
  CREATE INDEX "gensek_blocks_hero_pair_hide_on_order_idx" ON "gensek_blocks_hero_pair_hide_on" USING btree ("order");
  CREATE INDEX "gensek_blocks_hero_pair_hide_on_parent_idx" ON "gensek_blocks_hero_pair_hide_on" USING btree ("parent_id");
  CREATE INDEX "gensek_blocks_hero_pair_order_idx" ON "gensek_blocks_hero_pair" USING btree ("_order");
  CREATE INDEX "gensek_blocks_hero_pair_parent_id_idx" ON "gensek_blocks_hero_pair" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_hero_pair_path_idx" ON "gensek_blocks_hero_pair" USING btree ("_path");
  CREATE INDEX "gensek_blocks_hero_hide_on_order_idx" ON "gensek_blocks_hero_hide_on" USING btree ("order");
  CREATE INDEX "gensek_blocks_hero_hide_on_parent_idx" ON "gensek_blocks_hero_hide_on" USING btree ("parent_id");
  CREATE INDEX "gensek_blocks_hero_order_idx" ON "gensek_blocks_hero" USING btree ("_order");
  CREATE INDEX "gensek_blocks_hero_parent_id_idx" ON "gensek_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_hero_path_idx" ON "gensek_blocks_hero" USING btree ("_path");
  CREATE INDEX "gensek_blocks_cards_body_order_idx" ON "gensek_blocks_cards_body" USING btree ("_order");
  CREATE INDEX "gensek_blocks_cards_body_parent_id_idx" ON "gensek_blocks_cards_body" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_cards_cards_body_order_idx" ON "gensek_blocks_cards_cards_body" USING btree ("_order");
  CREATE INDEX "gensek_blocks_cards_cards_body_parent_id_idx" ON "gensek_blocks_cards_cards_body" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_cards_cards_order_idx" ON "gensek_blocks_cards_cards" USING btree ("_order");
  CREATE INDEX "gensek_blocks_cards_cards_parent_id_idx" ON "gensek_blocks_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_cards_cards_image_image_src_idx" ON "gensek_blocks_cards_cards" USING btree ("image_src_id");
  CREATE INDEX "gensek_blocks_cards_gallery_order_idx" ON "gensek_blocks_cards_gallery" USING btree ("_order");
  CREATE INDEX "gensek_blocks_cards_gallery_parent_id_idx" ON "gensek_blocks_cards_gallery" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_cards_gallery_src_idx" ON "gensek_blocks_cards_gallery" USING btree ("src_id");
  CREATE INDEX "gensek_blocks_cards_hide_on_order_idx" ON "gensek_blocks_cards_hide_on" USING btree ("order");
  CREATE INDEX "gensek_blocks_cards_hide_on_parent_idx" ON "gensek_blocks_cards_hide_on" USING btree ("parent_id");
  CREATE INDEX "gensek_blocks_cards_order_idx" ON "gensek_blocks_cards" USING btree ("_order");
  CREATE INDEX "gensek_blocks_cards_parent_id_idx" ON "gensek_blocks_cards" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_cards_path_idx" ON "gensek_blocks_cards" USING btree ("_path");
  CREATE INDEX "gensek_blocks_tiles_body_order_idx" ON "gensek_blocks_tiles_body" USING btree ("_order");
  CREATE INDEX "gensek_blocks_tiles_body_parent_id_idx" ON "gensek_blocks_tiles_body" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_tiles_tiles_swap_images_order_idx" ON "gensek_blocks_tiles_tiles_swap_images" USING btree ("_order");
  CREATE INDEX "gensek_blocks_tiles_tiles_swap_images_parent_id_idx" ON "gensek_blocks_tiles_tiles_swap_images" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_tiles_tiles_swap_images_billede_idx" ON "gensek_blocks_tiles_tiles_swap_images" USING btree ("billede_id");
  CREATE INDEX "gensek_blocks_tiles_tiles_order_idx" ON "gensek_blocks_tiles_tiles" USING btree ("_order");
  CREATE INDEX "gensek_blocks_tiles_tiles_parent_id_idx" ON "gensek_blocks_tiles_tiles" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_tiles_tiles_image_image_src_idx" ON "gensek_blocks_tiles_tiles" USING btree ("image_src_id");
  CREATE INDEX "gensek_blocks_tiles_hide_on_order_idx" ON "gensek_blocks_tiles_hide_on" USING btree ("order");
  CREATE INDEX "gensek_blocks_tiles_hide_on_parent_idx" ON "gensek_blocks_tiles_hide_on" USING btree ("parent_id");
  CREATE INDEX "gensek_blocks_tiles_order_idx" ON "gensek_blocks_tiles" USING btree ("_order");
  CREATE INDEX "gensek_blocks_tiles_parent_id_idx" ON "gensek_blocks_tiles" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_tiles_path_idx" ON "gensek_blocks_tiles" USING btree ("_path");
  CREATE INDEX "gensek_blocks_band_body_order_idx" ON "gensek_blocks_band_body" USING btree ("_order");
  CREATE INDEX "gensek_blocks_band_body_parent_id_idx" ON "gensek_blocks_band_body" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_band_steps_order_idx" ON "gensek_blocks_band_steps" USING btree ("_order");
  CREATE INDEX "gensek_blocks_band_steps_parent_id_idx" ON "gensek_blocks_band_steps" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_band_after_order_idx" ON "gensek_blocks_band_after" USING btree ("_order");
  CREATE INDEX "gensek_blocks_band_after_parent_id_idx" ON "gensek_blocks_band_after" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_band_links_order_idx" ON "gensek_blocks_band_links" USING btree ("_order");
  CREATE INDEX "gensek_blocks_band_links_parent_id_idx" ON "gensek_blocks_band_links" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_band_hide_on_order_idx" ON "gensek_blocks_band_hide_on" USING btree ("order");
  CREATE INDEX "gensek_blocks_band_hide_on_parent_idx" ON "gensek_blocks_band_hide_on" USING btree ("parent_id");
  CREATE INDEX "gensek_blocks_band_order_idx" ON "gensek_blocks_band" USING btree ("_order");
  CREATE INDEX "gensek_blocks_band_parent_id_idx" ON "gensek_blocks_band" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_band_path_idx" ON "gensek_blocks_band" USING btree ("_path");
  CREATE INDEX "gensek_blocks_categories_items_links_order_idx" ON "gensek_blocks_categories_items_links" USING btree ("_order");
  CREATE INDEX "gensek_blocks_categories_items_links_parent_id_idx" ON "gensek_blocks_categories_items_links" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_categories_items_order_idx" ON "gensek_blocks_categories_items" USING btree ("_order");
  CREATE INDEX "gensek_blocks_categories_items_parent_id_idx" ON "gensek_blocks_categories_items" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_categories_items_image_image_src_idx" ON "gensek_blocks_categories_items" USING btree ("image_src_id");
  CREATE INDEX "gensek_blocks_categories_audiences_order_idx" ON "gensek_blocks_categories_audiences" USING btree ("_order");
  CREATE INDEX "gensek_blocks_categories_audiences_parent_id_idx" ON "gensek_blocks_categories_audiences" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_categories_hide_on_order_idx" ON "gensek_blocks_categories_hide_on" USING btree ("order");
  CREATE INDEX "gensek_blocks_categories_hide_on_parent_idx" ON "gensek_blocks_categories_hide_on" USING btree ("parent_id");
  CREATE INDEX "gensek_blocks_categories_order_idx" ON "gensek_blocks_categories" USING btree ("_order");
  CREATE INDEX "gensek_blocks_categories_parent_id_idx" ON "gensek_blocks_categories" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_categories_path_idx" ON "gensek_blocks_categories" USING btree ("_path");
  CREATE INDEX "gensek_blocks_logos_names_order_idx" ON "gensek_blocks_logos_names" USING btree ("_order");
  CREATE INDEX "gensek_blocks_logos_names_parent_id_idx" ON "gensek_blocks_logos_names" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_logos_hide_on_order_idx" ON "gensek_blocks_logos_hide_on" USING btree ("order");
  CREATE INDEX "gensek_blocks_logos_hide_on_parent_idx" ON "gensek_blocks_logos_hide_on" USING btree ("parent_id");
  CREATE INDEX "gensek_blocks_logos_order_idx" ON "gensek_blocks_logos" USING btree ("_order");
  CREATE INDEX "gensek_blocks_logos_parent_id_idx" ON "gensek_blocks_logos" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_logos_path_idx" ON "gensek_blocks_logos" USING btree ("_path");
  CREATE INDEX "gensek_blocks_cases_items_order_idx" ON "gensek_blocks_cases_items" USING btree ("_order");
  CREATE INDEX "gensek_blocks_cases_items_parent_id_idx" ON "gensek_blocks_cases_items" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_cases_items_image_image_src_idx" ON "gensek_blocks_cases_items" USING btree ("image_src_id");
  CREATE INDEX "gensek_blocks_cases_hide_on_order_idx" ON "gensek_blocks_cases_hide_on" USING btree ("order");
  CREATE INDEX "gensek_blocks_cases_hide_on_parent_idx" ON "gensek_blocks_cases_hide_on" USING btree ("parent_id");
  CREATE INDEX "gensek_blocks_cases_order_idx" ON "gensek_blocks_cases" USING btree ("_order");
  CREATE INDEX "gensek_blocks_cases_parent_id_idx" ON "gensek_blocks_cases" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_cases_path_idx" ON "gensek_blocks_cases" USING btree ("_path");
  CREATE INDEX "gensek_blocks_quote_hide_on_order_idx" ON "gensek_blocks_quote_hide_on" USING btree ("order");
  CREATE INDEX "gensek_blocks_quote_hide_on_parent_idx" ON "gensek_blocks_quote_hide_on" USING btree ("parent_id");
  CREATE INDEX "gensek_blocks_quote_order_idx" ON "gensek_blocks_quote" USING btree ("_order");
  CREATE INDEX "gensek_blocks_quote_parent_id_idx" ON "gensek_blocks_quote" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_quote_path_idx" ON "gensek_blocks_quote" USING btree ("_path");
  CREATE INDEX "gensek_blocks_case_hide_on_order_idx" ON "gensek_blocks_case_hide_on" USING btree ("order");
  CREATE INDEX "gensek_blocks_case_hide_on_parent_idx" ON "gensek_blocks_case_hide_on" USING btree ("parent_id");
  CREATE INDEX "gensek_blocks_case_order_idx" ON "gensek_blocks_case" USING btree ("_order");
  CREATE INDEX "gensek_blocks_case_parent_id_idx" ON "gensek_blocks_case" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_case_path_idx" ON "gensek_blocks_case" USING btree ("_path");
  CREATE INDEX "gensek_blocks_case_fra_samling_idx" ON "gensek_blocks_case" USING btree ("fra_samling_id");
  CREATE INDEX "gensek_blocks_case_image_image_src_idx" ON "gensek_blocks_case" USING btree ("image_src_id");
  CREATE INDEX "gensek_blocks_case_list_items_order_idx" ON "gensek_blocks_case_list_items" USING btree ("_order");
  CREATE INDEX "gensek_blocks_case_list_items_parent_id_idx" ON "gensek_blocks_case_list_items" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_case_list_items_image_image_src_idx" ON "gensek_blocks_case_list_items" USING btree ("image_src_id");
  CREATE INDEX "gensek_blocks_case_list_hide_on_order_idx" ON "gensek_blocks_case_list_hide_on" USING btree ("order");
  CREATE INDEX "gensek_blocks_case_list_hide_on_parent_idx" ON "gensek_blocks_case_list_hide_on" USING btree ("parent_id");
  CREATE INDEX "gensek_blocks_case_list_order_idx" ON "gensek_blocks_case_list" USING btree ("_order");
  CREATE INDEX "gensek_blocks_case_list_parent_id_idx" ON "gensek_blocks_case_list" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_case_list_path_idx" ON "gensek_blocks_case_list" USING btree ("_path");
  CREATE INDEX "gensek_blocks_features_items_order_idx" ON "gensek_blocks_features_items" USING btree ("_order");
  CREATE INDEX "gensek_blocks_features_items_parent_id_idx" ON "gensek_blocks_features_items" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_features_hide_on_order_idx" ON "gensek_blocks_features_hide_on" USING btree ("order");
  CREATE INDEX "gensek_blocks_features_hide_on_parent_idx" ON "gensek_blocks_features_hide_on" USING btree ("parent_id");
  CREATE INDEX "gensek_blocks_features_order_idx" ON "gensek_blocks_features" USING btree ("_order");
  CREATE INDEX "gensek_blocks_features_parent_id_idx" ON "gensek_blocks_features" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_features_path_idx" ON "gensek_blocks_features" USING btree ("_path");
  CREATE INDEX "gensek_blocks_product_groups_body_order_idx" ON "gensek_blocks_product_groups_body" USING btree ("_order");
  CREATE INDEX "gensek_blocks_product_groups_body_parent_id_idx" ON "gensek_blocks_product_groups_body" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_product_groups_items_order_idx" ON "gensek_blocks_product_groups_items" USING btree ("_order");
  CREATE INDEX "gensek_blocks_product_groups_items_parent_id_idx" ON "gensek_blocks_product_groups_items" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_product_groups_items_image_image_src_idx" ON "gensek_blocks_product_groups_items" USING btree ("image_src_id");
  CREATE INDEX "gensek_blocks_product_groups_hide_on_order_idx" ON "gensek_blocks_product_groups_hide_on" USING btree ("order");
  CREATE INDEX "gensek_blocks_product_groups_hide_on_parent_idx" ON "gensek_blocks_product_groups_hide_on" USING btree ("parent_id");
  CREATE INDEX "gensek_blocks_product_groups_order_idx" ON "gensek_blocks_product_groups" USING btree ("_order");
  CREATE INDEX "gensek_blocks_product_groups_parent_id_idx" ON "gensek_blocks_product_groups" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_product_groups_path_idx" ON "gensek_blocks_product_groups" USING btree ("_path");
  CREATE INDEX "gensek_blocks_products_items_order_idx" ON "gensek_blocks_products_items" USING btree ("_order");
  CREATE INDEX "gensek_blocks_products_items_parent_id_idx" ON "gensek_blocks_products_items" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_products_items_image_image_src_idx" ON "gensek_blocks_products_items" USING btree ("image_src_id");
  CREATE INDEX "gensek_blocks_products_hide_on_order_idx" ON "gensek_blocks_products_hide_on" USING btree ("order");
  CREATE INDEX "gensek_blocks_products_hide_on_parent_idx" ON "gensek_blocks_products_hide_on" USING btree ("parent_id");
  CREATE INDEX "gensek_blocks_products_order_idx" ON "gensek_blocks_products" USING btree ("_order");
  CREATE INDEX "gensek_blocks_products_parent_id_idx" ON "gensek_blocks_products" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_products_path_idx" ON "gensek_blocks_products" USING btree ("_path");
  CREATE INDEX "gensek_blocks_products_tag_idx" ON "gensek_blocks_products" USING btree ("tag_id");
  CREATE INDEX "gensek_blocks_split_cards_order_idx" ON "gensek_blocks_split_cards" USING btree ("_order");
  CREATE INDEX "gensek_blocks_split_cards_parent_id_idx" ON "gensek_blocks_split_cards" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_split_hide_on_order_idx" ON "gensek_blocks_split_hide_on" USING btree ("order");
  CREATE INDEX "gensek_blocks_split_hide_on_parent_idx" ON "gensek_blocks_split_hide_on" USING btree ("parent_id");
  CREATE INDEX "gensek_blocks_split_order_idx" ON "gensek_blocks_split" USING btree ("_order");
  CREATE INDEX "gensek_blocks_split_parent_id_idx" ON "gensek_blocks_split" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_split_path_idx" ON "gensek_blocks_split" USING btree ("_path");
  CREATE INDEX "gensek_blocks_values_steps_order_idx" ON "gensek_blocks_values_steps" USING btree ("_order");
  CREATE INDEX "gensek_blocks_values_steps_parent_id_idx" ON "gensek_blocks_values_steps" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_values_hide_on_order_idx" ON "gensek_blocks_values_hide_on" USING btree ("order");
  CREATE INDEX "gensek_blocks_values_hide_on_parent_idx" ON "gensek_blocks_values_hide_on" USING btree ("parent_id");
  CREATE INDEX "gensek_blocks_values_order_idx" ON "gensek_blocks_values" USING btree ("_order");
  CREATE INDEX "gensek_blocks_values_parent_id_idx" ON "gensek_blocks_values" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_values_path_idx" ON "gensek_blocks_values" USING btree ("_path");
  CREATE INDEX "gensek_blocks_team_members_order_idx" ON "gensek_blocks_team_members" USING btree ("_order");
  CREATE INDEX "gensek_blocks_team_members_parent_id_idx" ON "gensek_blocks_team_members" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_team_members_photo_photo_src_idx" ON "gensek_blocks_team_members" USING btree ("photo_src_id");
  CREATE INDEX "gensek_blocks_team_hide_on_order_idx" ON "gensek_blocks_team_hide_on" USING btree ("order");
  CREATE INDEX "gensek_blocks_team_hide_on_parent_idx" ON "gensek_blocks_team_hide_on" USING btree ("parent_id");
  CREATE INDEX "gensek_blocks_team_order_idx" ON "gensek_blocks_team" USING btree ("_order");
  CREATE INDEX "gensek_blocks_team_parent_id_idx" ON "gensek_blocks_team" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_team_path_idx" ON "gensek_blocks_team" USING btree ("_path");
  CREATE INDEX "gensek_blocks_staff_hide_on_order_idx" ON "gensek_blocks_staff_hide_on" USING btree ("order");
  CREATE INDEX "gensek_blocks_staff_hide_on_parent_idx" ON "gensek_blocks_staff_hide_on" USING btree ("parent_id");
  CREATE INDEX "gensek_blocks_staff_order_idx" ON "gensek_blocks_staff" USING btree ("_order");
  CREATE INDEX "gensek_blocks_staff_parent_id_idx" ON "gensek_blocks_staff" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_staff_path_idx" ON "gensek_blocks_staff" USING btree ("_path");
  CREATE INDEX "gensek_blocks_info_cards_links_order_idx" ON "gensek_blocks_info_cards_links" USING btree ("_order");
  CREATE INDEX "gensek_blocks_info_cards_links_parent_id_idx" ON "gensek_blocks_info_cards_links" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_info_cards_order_idx" ON "gensek_blocks_info_cards" USING btree ("_order");
  CREATE INDEX "gensek_blocks_info_cards_parent_id_idx" ON "gensek_blocks_info_cards" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_info_gallery_order_idx" ON "gensek_blocks_info_gallery" USING btree ("_order");
  CREATE INDEX "gensek_blocks_info_gallery_parent_id_idx" ON "gensek_blocks_info_gallery" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_info_gallery_src_idx" ON "gensek_blocks_info_gallery" USING btree ("src_id");
  CREATE INDEX "gensek_blocks_info_hide_on_order_idx" ON "gensek_blocks_info_hide_on" USING btree ("order");
  CREATE INDEX "gensek_blocks_info_hide_on_parent_idx" ON "gensek_blocks_info_hide_on" USING btree ("parent_id");
  CREATE INDEX "gensek_blocks_info_order_idx" ON "gensek_blocks_info" USING btree ("_order");
  CREATE INDEX "gensek_blocks_info_parent_id_idx" ON "gensek_blocks_info" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_info_path_idx" ON "gensek_blocks_info" USING btree ("_path");
  CREATE INDEX "gensek_blocks_quote_form_channels_order_idx" ON "gensek_blocks_quote_form_channels" USING btree ("_order");
  CREATE INDEX "gensek_blocks_quote_form_channels_parent_id_idx" ON "gensek_blocks_quote_form_channels" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_quote_form_needs_order_idx" ON "gensek_blocks_quote_form_needs" USING btree ("_order");
  CREATE INDEX "gensek_blocks_quote_form_needs_parent_id_idx" ON "gensek_blocks_quote_form_needs" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_quote_form_hide_on_order_idx" ON "gensek_blocks_quote_form_hide_on" USING btree ("order");
  CREATE INDEX "gensek_blocks_quote_form_hide_on_parent_idx" ON "gensek_blocks_quote_form_hide_on" USING btree ("parent_id");
  CREATE INDEX "gensek_blocks_quote_form_order_idx" ON "gensek_blocks_quote_form" USING btree ("_order");
  CREATE INDEX "gensek_blocks_quote_form_parent_id_idx" ON "gensek_blocks_quote_form" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_quote_form_path_idx" ON "gensek_blocks_quote_form" USING btree ("_path");
  CREATE INDEX "gensek_blocks_locations_items_lines_order_idx" ON "gensek_blocks_locations_items_lines" USING btree ("_order");
  CREATE INDEX "gensek_blocks_locations_items_lines_parent_id_idx" ON "gensek_blocks_locations_items_lines" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_locations_items_order_idx" ON "gensek_blocks_locations_items" USING btree ("_order");
  CREATE INDEX "gensek_blocks_locations_items_parent_id_idx" ON "gensek_blocks_locations_items" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_locations_hide_on_order_idx" ON "gensek_blocks_locations_hide_on" USING btree ("order");
  CREATE INDEX "gensek_blocks_locations_hide_on_parent_idx" ON "gensek_blocks_locations_hide_on" USING btree ("parent_id");
  CREATE INDEX "gensek_blocks_locations_order_idx" ON "gensek_blocks_locations" USING btree ("_order");
  CREATE INDEX "gensek_blocks_locations_parent_id_idx" ON "gensek_blocks_locations" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_locations_path_idx" ON "gensek_blocks_locations" USING btree ("_path");
  CREATE INDEX "gensek_blocks_product_gallery_order_idx" ON "gensek_blocks_product_gallery" USING btree ("_order");
  CREATE INDEX "gensek_blocks_product_gallery_parent_id_idx" ON "gensek_blocks_product_gallery" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_product_gallery_src_idx" ON "gensek_blocks_product_gallery" USING btree ("src_id");
  CREATE INDEX "gensek_blocks_product_facts_order_idx" ON "gensek_blocks_product_facts" USING btree ("_order");
  CREATE INDEX "gensek_blocks_product_facts_parent_id_idx" ON "gensek_blocks_product_facts" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_product_hide_on_order_idx" ON "gensek_blocks_product_hide_on" USING btree ("order");
  CREATE INDEX "gensek_blocks_product_hide_on_parent_idx" ON "gensek_blocks_product_hide_on" USING btree ("parent_id");
  CREATE INDEX "gensek_blocks_product_order_idx" ON "gensek_blocks_product" USING btree ("_order");
  CREATE INDEX "gensek_blocks_product_parent_id_idx" ON "gensek_blocks_product" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_product_path_idx" ON "gensek_blocks_product" USING btree ("_path");
  CREATE INDEX "gensek_blocks_faq_items_answer_order_idx" ON "gensek_blocks_faq_items_answer" USING btree ("_order");
  CREATE INDEX "gensek_blocks_faq_items_answer_parent_id_idx" ON "gensek_blocks_faq_items_answer" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_faq_items_order_idx" ON "gensek_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "gensek_blocks_faq_items_parent_id_idx" ON "gensek_blocks_faq_items" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_faq_hide_on_order_idx" ON "gensek_blocks_faq_hide_on" USING btree ("order");
  CREATE INDEX "gensek_blocks_faq_hide_on_parent_idx" ON "gensek_blocks_faq_hide_on" USING btree ("parent_id");
  CREATE INDEX "gensek_blocks_faq_order_idx" ON "gensek_blocks_faq" USING btree ("_order");
  CREATE INDEX "gensek_blocks_faq_parent_id_idx" ON "gensek_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_faq_path_idx" ON "gensek_blocks_faq" USING btree ("_path");
  CREATE INDEX "gensek_blocks_next_items_order_idx" ON "gensek_blocks_next_items" USING btree ("_order");
  CREATE INDEX "gensek_blocks_next_items_parent_id_idx" ON "gensek_blocks_next_items" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_next_hide_on_order_idx" ON "gensek_blocks_next_hide_on" USING btree ("order");
  CREATE INDEX "gensek_blocks_next_hide_on_parent_idx" ON "gensek_blocks_next_hide_on" USING btree ("parent_id");
  CREATE INDEX "gensek_blocks_next_order_idx" ON "gensek_blocks_next" USING btree ("_order");
  CREATE INDEX "gensek_blocks_next_parent_id_idx" ON "gensek_blocks_next" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_next_path_idx" ON "gensek_blocks_next" USING btree ("_path");
  CREATE INDEX "gensek_blocks_carousel_body_order_idx" ON "gensek_blocks_carousel_body" USING btree ("_order");
  CREATE INDEX "gensek_blocks_carousel_body_parent_id_idx" ON "gensek_blocks_carousel_body" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_carousel_items_order_idx" ON "gensek_blocks_carousel_items" USING btree ("_order");
  CREATE INDEX "gensek_blocks_carousel_items_parent_id_idx" ON "gensek_blocks_carousel_items" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_carousel_items_image_image_src_idx" ON "gensek_blocks_carousel_items" USING btree ("image_src_id");
  CREATE INDEX "gensek_blocks_carousel_hide_on_order_idx" ON "gensek_blocks_carousel_hide_on" USING btree ("order");
  CREATE INDEX "gensek_blocks_carousel_hide_on_parent_idx" ON "gensek_blocks_carousel_hide_on" USING btree ("parent_id");
  CREATE INDEX "gensek_blocks_carousel_order_idx" ON "gensek_blocks_carousel" USING btree ("_order");
  CREATE INDEX "gensek_blocks_carousel_parent_id_idx" ON "gensek_blocks_carousel" USING btree ("_parent_id");
  CREATE INDEX "gensek_blocks_carousel_path_idx" ON "gensek_blocks_carousel" USING btree ("_path");
  CREATE INDEX "gensek_blocks_carousel_tag_idx" ON "gensek_blocks_carousel" USING btree ("tag_id");
  CREATE INDEX "gensek_updated_at_idx" ON "gensek" USING btree ("updated_at");
  CREATE INDEX "gensek_created_at_idx" ON "gensek" USING btree ("created_at");
  CREATE INDEX "gensek__status_idx" ON "gensek" USING btree ("_status");
  CREATE INDEX "gensek_rels_order_idx" ON "gensek_rels" USING btree ("order");
  CREATE INDEX "gensek_rels_parent_idx" ON "gensek_rels" USING btree ("parent_id");
  CREATE INDEX "gensek_rels_path_idx" ON "gensek_rels" USING btree ("path");
  CREATE INDEX "gensek_rels_cases_id_idx" ON "gensek_rels" USING btree ("cases_id");
  CREATE INDEX "gensek_rels_medarbejdere_id_idx" ON "gensek_rels" USING btree ("medarbejdere_id");
  CREATE INDEX "gensek_rels_faq_spoergsmaal_id_idx" ON "gensek_rels" USING btree ("faq_spoergsmaal_id");
  CREATE INDEX "_gensek_v_blocks_hero_body_order_idx" ON "_gensek_v_blocks_hero_body" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_hero_body_parent_id_idx" ON "_gensek_v_blocks_hero_body" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_hero_ctas_order_idx" ON "_gensek_v_blocks_hero_ctas" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_hero_ctas_parent_id_idx" ON "_gensek_v_blocks_hero_ctas" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_hero_stats_order_idx" ON "_gensek_v_blocks_hero_stats" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_hero_stats_parent_id_idx" ON "_gensek_v_blocks_hero_stats" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_hero_image_hide_on_order_idx" ON "_gensek_v_blocks_hero_image_hide_on" USING btree ("order");
  CREATE INDEX "_gensek_v_blocks_hero_image_hide_on_parent_idx" ON "_gensek_v_blocks_hero_image_hide_on" USING btree ("parent_id");
  CREATE INDEX "_gensek_v_blocks_hero_image_order_idx" ON "_gensek_v_blocks_hero_image" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_hero_image_parent_id_idx" ON "_gensek_v_blocks_hero_image" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_hero_image_path_idx" ON "_gensek_v_blocks_hero_image" USING btree ("_path");
  CREATE INDEX "_gensek_v_blocks_hero_image_image_image_src_idx" ON "_gensek_v_blocks_hero_image" USING btree ("image_src_id");
  CREATE INDEX "_gensek_v_blocks_hero_swap_images_order_idx" ON "_gensek_v_blocks_hero_swap_images" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_hero_swap_images_parent_id_idx" ON "_gensek_v_blocks_hero_swap_images" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_hero_swap_images_billede_idx" ON "_gensek_v_blocks_hero_swap_images" USING btree ("billede_id");
  CREATE INDEX "_gensek_v_blocks_hero_swap_hide_on_order_idx" ON "_gensek_v_blocks_hero_swap_hide_on" USING btree ("order");
  CREATE INDEX "_gensek_v_blocks_hero_swap_hide_on_parent_idx" ON "_gensek_v_blocks_hero_swap_hide_on" USING btree ("parent_id");
  CREATE INDEX "_gensek_v_blocks_hero_swap_order_idx" ON "_gensek_v_blocks_hero_swap" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_hero_swap_parent_id_idx" ON "_gensek_v_blocks_hero_swap" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_hero_swap_path_idx" ON "_gensek_v_blocks_hero_swap" USING btree ("_path");
  CREATE INDEX "_gensek_v_blocks_hero_collage_images_order_idx" ON "_gensek_v_blocks_hero_collage_images" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_hero_collage_images_parent_id_idx" ON "_gensek_v_blocks_hero_collage_images" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_hero_collage_images_src_idx" ON "_gensek_v_blocks_hero_collage_images" USING btree ("src_id");
  CREATE INDEX "_gensek_v_blocks_hero_collage_hide_on_order_idx" ON "_gensek_v_blocks_hero_collage_hide_on" USING btree ("order");
  CREATE INDEX "_gensek_v_blocks_hero_collage_hide_on_parent_idx" ON "_gensek_v_blocks_hero_collage_hide_on" USING btree ("parent_id");
  CREATE INDEX "_gensek_v_blocks_hero_collage_order_idx" ON "_gensek_v_blocks_hero_collage" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_hero_collage_parent_id_idx" ON "_gensek_v_blocks_hero_collage" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_hero_collage_path_idx" ON "_gensek_v_blocks_hero_collage" USING btree ("_path");
  CREATE INDEX "_gensek_v_blocks_hero_pair_items_order_idx" ON "_gensek_v_blocks_hero_pair_items" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_hero_pair_items_parent_id_idx" ON "_gensek_v_blocks_hero_pair_items" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_hero_pair_items_image_image_src_idx" ON "_gensek_v_blocks_hero_pair_items" USING btree ("image_src_id");
  CREATE INDEX "_gensek_v_blocks_hero_pair_hide_on_order_idx" ON "_gensek_v_blocks_hero_pair_hide_on" USING btree ("order");
  CREATE INDEX "_gensek_v_blocks_hero_pair_hide_on_parent_idx" ON "_gensek_v_blocks_hero_pair_hide_on" USING btree ("parent_id");
  CREATE INDEX "_gensek_v_blocks_hero_pair_order_idx" ON "_gensek_v_blocks_hero_pair" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_hero_pair_parent_id_idx" ON "_gensek_v_blocks_hero_pair" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_hero_pair_path_idx" ON "_gensek_v_blocks_hero_pair" USING btree ("_path");
  CREATE INDEX "_gensek_v_blocks_hero_hide_on_order_idx" ON "_gensek_v_blocks_hero_hide_on" USING btree ("order");
  CREATE INDEX "_gensek_v_blocks_hero_hide_on_parent_idx" ON "_gensek_v_blocks_hero_hide_on" USING btree ("parent_id");
  CREATE INDEX "_gensek_v_blocks_hero_order_idx" ON "_gensek_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_hero_parent_id_idx" ON "_gensek_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_hero_path_idx" ON "_gensek_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_gensek_v_blocks_cards_body_order_idx" ON "_gensek_v_blocks_cards_body" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_cards_body_parent_id_idx" ON "_gensek_v_blocks_cards_body" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_cards_cards_body_order_idx" ON "_gensek_v_blocks_cards_cards_body" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_cards_cards_body_parent_id_idx" ON "_gensek_v_blocks_cards_cards_body" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_cards_cards_order_idx" ON "_gensek_v_blocks_cards_cards" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_cards_cards_parent_id_idx" ON "_gensek_v_blocks_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_cards_cards_image_image_src_idx" ON "_gensek_v_blocks_cards_cards" USING btree ("image_src_id");
  CREATE INDEX "_gensek_v_blocks_cards_gallery_order_idx" ON "_gensek_v_blocks_cards_gallery" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_cards_gallery_parent_id_idx" ON "_gensek_v_blocks_cards_gallery" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_cards_gallery_src_idx" ON "_gensek_v_blocks_cards_gallery" USING btree ("src_id");
  CREATE INDEX "_gensek_v_blocks_cards_hide_on_order_idx" ON "_gensek_v_blocks_cards_hide_on" USING btree ("order");
  CREATE INDEX "_gensek_v_blocks_cards_hide_on_parent_idx" ON "_gensek_v_blocks_cards_hide_on" USING btree ("parent_id");
  CREATE INDEX "_gensek_v_blocks_cards_order_idx" ON "_gensek_v_blocks_cards" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_cards_parent_id_idx" ON "_gensek_v_blocks_cards" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_cards_path_idx" ON "_gensek_v_blocks_cards" USING btree ("_path");
  CREATE INDEX "_gensek_v_blocks_tiles_body_order_idx" ON "_gensek_v_blocks_tiles_body" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_tiles_body_parent_id_idx" ON "_gensek_v_blocks_tiles_body" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_tiles_tiles_swap_images_order_idx" ON "_gensek_v_blocks_tiles_tiles_swap_images" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_tiles_tiles_swap_images_parent_id_idx" ON "_gensek_v_blocks_tiles_tiles_swap_images" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_tiles_tiles_swap_images_billede_idx" ON "_gensek_v_blocks_tiles_tiles_swap_images" USING btree ("billede_id");
  CREATE INDEX "_gensek_v_blocks_tiles_tiles_order_idx" ON "_gensek_v_blocks_tiles_tiles" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_tiles_tiles_parent_id_idx" ON "_gensek_v_blocks_tiles_tiles" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_tiles_tiles_image_image_src_idx" ON "_gensek_v_blocks_tiles_tiles" USING btree ("image_src_id");
  CREATE INDEX "_gensek_v_blocks_tiles_hide_on_order_idx" ON "_gensek_v_blocks_tiles_hide_on" USING btree ("order");
  CREATE INDEX "_gensek_v_blocks_tiles_hide_on_parent_idx" ON "_gensek_v_blocks_tiles_hide_on" USING btree ("parent_id");
  CREATE INDEX "_gensek_v_blocks_tiles_order_idx" ON "_gensek_v_blocks_tiles" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_tiles_parent_id_idx" ON "_gensek_v_blocks_tiles" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_tiles_path_idx" ON "_gensek_v_blocks_tiles" USING btree ("_path");
  CREATE INDEX "_gensek_v_blocks_band_body_order_idx" ON "_gensek_v_blocks_band_body" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_band_body_parent_id_idx" ON "_gensek_v_blocks_band_body" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_band_steps_order_idx" ON "_gensek_v_blocks_band_steps" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_band_steps_parent_id_idx" ON "_gensek_v_blocks_band_steps" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_band_after_order_idx" ON "_gensek_v_blocks_band_after" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_band_after_parent_id_idx" ON "_gensek_v_blocks_band_after" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_band_links_order_idx" ON "_gensek_v_blocks_band_links" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_band_links_parent_id_idx" ON "_gensek_v_blocks_band_links" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_band_hide_on_order_idx" ON "_gensek_v_blocks_band_hide_on" USING btree ("order");
  CREATE INDEX "_gensek_v_blocks_band_hide_on_parent_idx" ON "_gensek_v_blocks_band_hide_on" USING btree ("parent_id");
  CREATE INDEX "_gensek_v_blocks_band_order_idx" ON "_gensek_v_blocks_band" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_band_parent_id_idx" ON "_gensek_v_blocks_band" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_band_path_idx" ON "_gensek_v_blocks_band" USING btree ("_path");
  CREATE INDEX "_gensek_v_blocks_categories_items_links_order_idx" ON "_gensek_v_blocks_categories_items_links" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_categories_items_links_parent_id_idx" ON "_gensek_v_blocks_categories_items_links" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_categories_items_order_idx" ON "_gensek_v_blocks_categories_items" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_categories_items_parent_id_idx" ON "_gensek_v_blocks_categories_items" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_categories_items_image_image_src_idx" ON "_gensek_v_blocks_categories_items" USING btree ("image_src_id");
  CREATE INDEX "_gensek_v_blocks_categories_audiences_order_idx" ON "_gensek_v_blocks_categories_audiences" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_categories_audiences_parent_id_idx" ON "_gensek_v_blocks_categories_audiences" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_categories_hide_on_order_idx" ON "_gensek_v_blocks_categories_hide_on" USING btree ("order");
  CREATE INDEX "_gensek_v_blocks_categories_hide_on_parent_idx" ON "_gensek_v_blocks_categories_hide_on" USING btree ("parent_id");
  CREATE INDEX "_gensek_v_blocks_categories_order_idx" ON "_gensek_v_blocks_categories" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_categories_parent_id_idx" ON "_gensek_v_blocks_categories" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_categories_path_idx" ON "_gensek_v_blocks_categories" USING btree ("_path");
  CREATE INDEX "_gensek_v_blocks_logos_names_order_idx" ON "_gensek_v_blocks_logos_names" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_logos_names_parent_id_idx" ON "_gensek_v_blocks_logos_names" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_logos_hide_on_order_idx" ON "_gensek_v_blocks_logos_hide_on" USING btree ("order");
  CREATE INDEX "_gensek_v_blocks_logos_hide_on_parent_idx" ON "_gensek_v_blocks_logos_hide_on" USING btree ("parent_id");
  CREATE INDEX "_gensek_v_blocks_logos_order_idx" ON "_gensek_v_blocks_logos" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_logos_parent_id_idx" ON "_gensek_v_blocks_logos" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_logos_path_idx" ON "_gensek_v_blocks_logos" USING btree ("_path");
  CREATE INDEX "_gensek_v_blocks_cases_items_order_idx" ON "_gensek_v_blocks_cases_items" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_cases_items_parent_id_idx" ON "_gensek_v_blocks_cases_items" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_cases_items_image_image_src_idx" ON "_gensek_v_blocks_cases_items" USING btree ("image_src_id");
  CREATE INDEX "_gensek_v_blocks_cases_hide_on_order_idx" ON "_gensek_v_blocks_cases_hide_on" USING btree ("order");
  CREATE INDEX "_gensek_v_blocks_cases_hide_on_parent_idx" ON "_gensek_v_blocks_cases_hide_on" USING btree ("parent_id");
  CREATE INDEX "_gensek_v_blocks_cases_order_idx" ON "_gensek_v_blocks_cases" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_cases_parent_id_idx" ON "_gensek_v_blocks_cases" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_cases_path_idx" ON "_gensek_v_blocks_cases" USING btree ("_path");
  CREATE INDEX "_gensek_v_blocks_quote_hide_on_order_idx" ON "_gensek_v_blocks_quote_hide_on" USING btree ("order");
  CREATE INDEX "_gensek_v_blocks_quote_hide_on_parent_idx" ON "_gensek_v_blocks_quote_hide_on" USING btree ("parent_id");
  CREATE INDEX "_gensek_v_blocks_quote_order_idx" ON "_gensek_v_blocks_quote" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_quote_parent_id_idx" ON "_gensek_v_blocks_quote" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_quote_path_idx" ON "_gensek_v_blocks_quote" USING btree ("_path");
  CREATE INDEX "_gensek_v_blocks_case_hide_on_order_idx" ON "_gensek_v_blocks_case_hide_on" USING btree ("order");
  CREATE INDEX "_gensek_v_blocks_case_hide_on_parent_idx" ON "_gensek_v_blocks_case_hide_on" USING btree ("parent_id");
  CREATE INDEX "_gensek_v_blocks_case_order_idx" ON "_gensek_v_blocks_case" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_case_parent_id_idx" ON "_gensek_v_blocks_case" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_case_path_idx" ON "_gensek_v_blocks_case" USING btree ("_path");
  CREATE INDEX "_gensek_v_blocks_case_fra_samling_idx" ON "_gensek_v_blocks_case" USING btree ("fra_samling_id");
  CREATE INDEX "_gensek_v_blocks_case_image_image_src_idx" ON "_gensek_v_blocks_case" USING btree ("image_src_id");
  CREATE INDEX "_gensek_v_blocks_case_list_items_order_idx" ON "_gensek_v_blocks_case_list_items" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_case_list_items_parent_id_idx" ON "_gensek_v_blocks_case_list_items" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_case_list_items_image_image_src_idx" ON "_gensek_v_blocks_case_list_items" USING btree ("image_src_id");
  CREATE INDEX "_gensek_v_blocks_case_list_hide_on_order_idx" ON "_gensek_v_blocks_case_list_hide_on" USING btree ("order");
  CREATE INDEX "_gensek_v_blocks_case_list_hide_on_parent_idx" ON "_gensek_v_blocks_case_list_hide_on" USING btree ("parent_id");
  CREATE INDEX "_gensek_v_blocks_case_list_order_idx" ON "_gensek_v_blocks_case_list" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_case_list_parent_id_idx" ON "_gensek_v_blocks_case_list" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_case_list_path_idx" ON "_gensek_v_blocks_case_list" USING btree ("_path");
  CREATE INDEX "_gensek_v_blocks_features_items_order_idx" ON "_gensek_v_blocks_features_items" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_features_items_parent_id_idx" ON "_gensek_v_blocks_features_items" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_features_hide_on_order_idx" ON "_gensek_v_blocks_features_hide_on" USING btree ("order");
  CREATE INDEX "_gensek_v_blocks_features_hide_on_parent_idx" ON "_gensek_v_blocks_features_hide_on" USING btree ("parent_id");
  CREATE INDEX "_gensek_v_blocks_features_order_idx" ON "_gensek_v_blocks_features" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_features_parent_id_idx" ON "_gensek_v_blocks_features" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_features_path_idx" ON "_gensek_v_blocks_features" USING btree ("_path");
  CREATE INDEX "_gensek_v_blocks_product_groups_body_order_idx" ON "_gensek_v_blocks_product_groups_body" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_product_groups_body_parent_id_idx" ON "_gensek_v_blocks_product_groups_body" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_product_groups_items_order_idx" ON "_gensek_v_blocks_product_groups_items" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_product_groups_items_parent_id_idx" ON "_gensek_v_blocks_product_groups_items" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_product_groups_items_image_image_src_idx" ON "_gensek_v_blocks_product_groups_items" USING btree ("image_src_id");
  CREATE INDEX "_gensek_v_blocks_product_groups_hide_on_order_idx" ON "_gensek_v_blocks_product_groups_hide_on" USING btree ("order");
  CREATE INDEX "_gensek_v_blocks_product_groups_hide_on_parent_idx" ON "_gensek_v_blocks_product_groups_hide_on" USING btree ("parent_id");
  CREATE INDEX "_gensek_v_blocks_product_groups_order_idx" ON "_gensek_v_blocks_product_groups" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_product_groups_parent_id_idx" ON "_gensek_v_blocks_product_groups" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_product_groups_path_idx" ON "_gensek_v_blocks_product_groups" USING btree ("_path");
  CREATE INDEX "_gensek_v_blocks_products_items_order_idx" ON "_gensek_v_blocks_products_items" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_products_items_parent_id_idx" ON "_gensek_v_blocks_products_items" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_products_items_image_image_src_idx" ON "_gensek_v_blocks_products_items" USING btree ("image_src_id");
  CREATE INDEX "_gensek_v_blocks_products_hide_on_order_idx" ON "_gensek_v_blocks_products_hide_on" USING btree ("order");
  CREATE INDEX "_gensek_v_blocks_products_hide_on_parent_idx" ON "_gensek_v_blocks_products_hide_on" USING btree ("parent_id");
  CREATE INDEX "_gensek_v_blocks_products_order_idx" ON "_gensek_v_blocks_products" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_products_parent_id_idx" ON "_gensek_v_blocks_products" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_products_path_idx" ON "_gensek_v_blocks_products" USING btree ("_path");
  CREATE INDEX "_gensek_v_blocks_products_tag_idx" ON "_gensek_v_blocks_products" USING btree ("tag_id");
  CREATE INDEX "_gensek_v_blocks_split_cards_order_idx" ON "_gensek_v_blocks_split_cards" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_split_cards_parent_id_idx" ON "_gensek_v_blocks_split_cards" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_split_hide_on_order_idx" ON "_gensek_v_blocks_split_hide_on" USING btree ("order");
  CREATE INDEX "_gensek_v_blocks_split_hide_on_parent_idx" ON "_gensek_v_blocks_split_hide_on" USING btree ("parent_id");
  CREATE INDEX "_gensek_v_blocks_split_order_idx" ON "_gensek_v_blocks_split" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_split_parent_id_idx" ON "_gensek_v_blocks_split" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_split_path_idx" ON "_gensek_v_blocks_split" USING btree ("_path");
  CREATE INDEX "_gensek_v_blocks_values_steps_order_idx" ON "_gensek_v_blocks_values_steps" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_values_steps_parent_id_idx" ON "_gensek_v_blocks_values_steps" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_values_hide_on_order_idx" ON "_gensek_v_blocks_values_hide_on" USING btree ("order");
  CREATE INDEX "_gensek_v_blocks_values_hide_on_parent_idx" ON "_gensek_v_blocks_values_hide_on" USING btree ("parent_id");
  CREATE INDEX "_gensek_v_blocks_values_order_idx" ON "_gensek_v_blocks_values" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_values_parent_id_idx" ON "_gensek_v_blocks_values" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_values_path_idx" ON "_gensek_v_blocks_values" USING btree ("_path");
  CREATE INDEX "_gensek_v_blocks_team_members_order_idx" ON "_gensek_v_blocks_team_members" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_team_members_parent_id_idx" ON "_gensek_v_blocks_team_members" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_team_members_photo_photo_src_idx" ON "_gensek_v_blocks_team_members" USING btree ("photo_src_id");
  CREATE INDEX "_gensek_v_blocks_team_hide_on_order_idx" ON "_gensek_v_blocks_team_hide_on" USING btree ("order");
  CREATE INDEX "_gensek_v_blocks_team_hide_on_parent_idx" ON "_gensek_v_blocks_team_hide_on" USING btree ("parent_id");
  CREATE INDEX "_gensek_v_blocks_team_order_idx" ON "_gensek_v_blocks_team" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_team_parent_id_idx" ON "_gensek_v_blocks_team" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_team_path_idx" ON "_gensek_v_blocks_team" USING btree ("_path");
  CREATE INDEX "_gensek_v_blocks_staff_hide_on_order_idx" ON "_gensek_v_blocks_staff_hide_on" USING btree ("order");
  CREATE INDEX "_gensek_v_blocks_staff_hide_on_parent_idx" ON "_gensek_v_blocks_staff_hide_on" USING btree ("parent_id");
  CREATE INDEX "_gensek_v_blocks_staff_order_idx" ON "_gensek_v_blocks_staff" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_staff_parent_id_idx" ON "_gensek_v_blocks_staff" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_staff_path_idx" ON "_gensek_v_blocks_staff" USING btree ("_path");
  CREATE INDEX "_gensek_v_blocks_info_cards_links_order_idx" ON "_gensek_v_blocks_info_cards_links" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_info_cards_links_parent_id_idx" ON "_gensek_v_blocks_info_cards_links" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_info_cards_order_idx" ON "_gensek_v_blocks_info_cards" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_info_cards_parent_id_idx" ON "_gensek_v_blocks_info_cards" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_info_gallery_order_idx" ON "_gensek_v_blocks_info_gallery" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_info_gallery_parent_id_idx" ON "_gensek_v_blocks_info_gallery" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_info_gallery_src_idx" ON "_gensek_v_blocks_info_gallery" USING btree ("src_id");
  CREATE INDEX "_gensek_v_blocks_info_hide_on_order_idx" ON "_gensek_v_blocks_info_hide_on" USING btree ("order");
  CREATE INDEX "_gensek_v_blocks_info_hide_on_parent_idx" ON "_gensek_v_blocks_info_hide_on" USING btree ("parent_id");
  CREATE INDEX "_gensek_v_blocks_info_order_idx" ON "_gensek_v_blocks_info" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_info_parent_id_idx" ON "_gensek_v_blocks_info" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_info_path_idx" ON "_gensek_v_blocks_info" USING btree ("_path");
  CREATE INDEX "_gensek_v_blocks_quote_form_channels_order_idx" ON "_gensek_v_blocks_quote_form_channels" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_quote_form_channels_parent_id_idx" ON "_gensek_v_blocks_quote_form_channels" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_quote_form_needs_order_idx" ON "_gensek_v_blocks_quote_form_needs" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_quote_form_needs_parent_id_idx" ON "_gensek_v_blocks_quote_form_needs" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_quote_form_hide_on_order_idx" ON "_gensek_v_blocks_quote_form_hide_on" USING btree ("order");
  CREATE INDEX "_gensek_v_blocks_quote_form_hide_on_parent_idx" ON "_gensek_v_blocks_quote_form_hide_on" USING btree ("parent_id");
  CREATE INDEX "_gensek_v_blocks_quote_form_order_idx" ON "_gensek_v_blocks_quote_form" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_quote_form_parent_id_idx" ON "_gensek_v_blocks_quote_form" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_quote_form_path_idx" ON "_gensek_v_blocks_quote_form" USING btree ("_path");
  CREATE INDEX "_gensek_v_blocks_locations_items_lines_order_idx" ON "_gensek_v_blocks_locations_items_lines" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_locations_items_lines_parent_id_idx" ON "_gensek_v_blocks_locations_items_lines" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_locations_items_order_idx" ON "_gensek_v_blocks_locations_items" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_locations_items_parent_id_idx" ON "_gensek_v_blocks_locations_items" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_locations_hide_on_order_idx" ON "_gensek_v_blocks_locations_hide_on" USING btree ("order");
  CREATE INDEX "_gensek_v_blocks_locations_hide_on_parent_idx" ON "_gensek_v_blocks_locations_hide_on" USING btree ("parent_id");
  CREATE INDEX "_gensek_v_blocks_locations_order_idx" ON "_gensek_v_blocks_locations" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_locations_parent_id_idx" ON "_gensek_v_blocks_locations" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_locations_path_idx" ON "_gensek_v_blocks_locations" USING btree ("_path");
  CREATE INDEX "_gensek_v_blocks_product_gallery_order_idx" ON "_gensek_v_blocks_product_gallery" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_product_gallery_parent_id_idx" ON "_gensek_v_blocks_product_gallery" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_product_gallery_src_idx" ON "_gensek_v_blocks_product_gallery" USING btree ("src_id");
  CREATE INDEX "_gensek_v_blocks_product_facts_order_idx" ON "_gensek_v_blocks_product_facts" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_product_facts_parent_id_idx" ON "_gensek_v_blocks_product_facts" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_product_hide_on_order_idx" ON "_gensek_v_blocks_product_hide_on" USING btree ("order");
  CREATE INDEX "_gensek_v_blocks_product_hide_on_parent_idx" ON "_gensek_v_blocks_product_hide_on" USING btree ("parent_id");
  CREATE INDEX "_gensek_v_blocks_product_order_idx" ON "_gensek_v_blocks_product" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_product_parent_id_idx" ON "_gensek_v_blocks_product" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_product_path_idx" ON "_gensek_v_blocks_product" USING btree ("_path");
  CREATE INDEX "_gensek_v_blocks_faq_items_answer_order_idx" ON "_gensek_v_blocks_faq_items_answer" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_faq_items_answer_parent_id_idx" ON "_gensek_v_blocks_faq_items_answer" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_faq_items_order_idx" ON "_gensek_v_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_faq_items_parent_id_idx" ON "_gensek_v_blocks_faq_items" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_faq_hide_on_order_idx" ON "_gensek_v_blocks_faq_hide_on" USING btree ("order");
  CREATE INDEX "_gensek_v_blocks_faq_hide_on_parent_idx" ON "_gensek_v_blocks_faq_hide_on" USING btree ("parent_id");
  CREATE INDEX "_gensek_v_blocks_faq_order_idx" ON "_gensek_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_faq_parent_id_idx" ON "_gensek_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_faq_path_idx" ON "_gensek_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_gensek_v_blocks_next_items_order_idx" ON "_gensek_v_blocks_next_items" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_next_items_parent_id_idx" ON "_gensek_v_blocks_next_items" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_next_hide_on_order_idx" ON "_gensek_v_blocks_next_hide_on" USING btree ("order");
  CREATE INDEX "_gensek_v_blocks_next_hide_on_parent_idx" ON "_gensek_v_blocks_next_hide_on" USING btree ("parent_id");
  CREATE INDEX "_gensek_v_blocks_next_order_idx" ON "_gensek_v_blocks_next" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_next_parent_id_idx" ON "_gensek_v_blocks_next" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_next_path_idx" ON "_gensek_v_blocks_next" USING btree ("_path");
  CREATE INDEX "_gensek_v_blocks_carousel_body_order_idx" ON "_gensek_v_blocks_carousel_body" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_carousel_body_parent_id_idx" ON "_gensek_v_blocks_carousel_body" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_carousel_items_order_idx" ON "_gensek_v_blocks_carousel_items" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_carousel_items_parent_id_idx" ON "_gensek_v_blocks_carousel_items" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_carousel_items_image_image_src_idx" ON "_gensek_v_blocks_carousel_items" USING btree ("image_src_id");
  CREATE INDEX "_gensek_v_blocks_carousel_hide_on_order_idx" ON "_gensek_v_blocks_carousel_hide_on" USING btree ("order");
  CREATE INDEX "_gensek_v_blocks_carousel_hide_on_parent_idx" ON "_gensek_v_blocks_carousel_hide_on" USING btree ("parent_id");
  CREATE INDEX "_gensek_v_blocks_carousel_order_idx" ON "_gensek_v_blocks_carousel" USING btree ("_order");
  CREATE INDEX "_gensek_v_blocks_carousel_parent_id_idx" ON "_gensek_v_blocks_carousel" USING btree ("_parent_id");
  CREATE INDEX "_gensek_v_blocks_carousel_path_idx" ON "_gensek_v_blocks_carousel" USING btree ("_path");
  CREATE INDEX "_gensek_v_blocks_carousel_tag_idx" ON "_gensek_v_blocks_carousel" USING btree ("tag_id");
  CREATE INDEX "_gensek_v_parent_idx" ON "_gensek_v" USING btree ("parent_id");
  CREATE INDEX "_gensek_v_version_version_updated_at_idx" ON "_gensek_v" USING btree ("version_updated_at");
  CREATE INDEX "_gensek_v_version_version_created_at_idx" ON "_gensek_v" USING btree ("version_created_at");
  CREATE INDEX "_gensek_v_version_version__status_idx" ON "_gensek_v" USING btree ("version__status");
  CREATE INDEX "_gensek_v_created_at_idx" ON "_gensek_v" USING btree ("created_at");
  CREATE INDEX "_gensek_v_updated_at_idx" ON "_gensek_v" USING btree ("updated_at");
  CREATE INDEX "_gensek_v_latest_idx" ON "_gensek_v" USING btree ("latest");
  CREATE INDEX "_gensek_v_rels_order_idx" ON "_gensek_v_rels" USING btree ("order");
  CREATE INDEX "_gensek_v_rels_parent_idx" ON "_gensek_v_rels" USING btree ("parent_id");
  CREATE INDEX "_gensek_v_rels_path_idx" ON "_gensek_v_rels" USING btree ("path");
  CREATE INDEX "_gensek_v_rels_cases_id_idx" ON "_gensek_v_rels" USING btree ("cases_id");
  CREATE INDEX "_gensek_v_rels_medarbejdere_id_idx" ON "_gensek_v_rels" USING btree ("medarbejdere_id");
  CREATE INDEX "_gensek_v_rels_faq_spoergsmaal_id_idx" ON "_gensek_v_rels" USING btree ("faq_spoergsmaal_id");
  CREATE INDEX "skabeloner_blocks_hero_body_order_idx" ON "skabeloner_blocks_hero_body" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_hero_body_parent_id_idx" ON "skabeloner_blocks_hero_body" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_hero_ctas_order_idx" ON "skabeloner_blocks_hero_ctas" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_hero_ctas_parent_id_idx" ON "skabeloner_blocks_hero_ctas" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_hero_stats_order_idx" ON "skabeloner_blocks_hero_stats" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_hero_stats_parent_id_idx" ON "skabeloner_blocks_hero_stats" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_hero_image_hide_on_order_idx" ON "skabeloner_blocks_hero_image_hide_on" USING btree ("order");
  CREATE INDEX "skabeloner_blocks_hero_image_hide_on_parent_idx" ON "skabeloner_blocks_hero_image_hide_on" USING btree ("parent_id");
  CREATE INDEX "skabeloner_blocks_hero_image_order_idx" ON "skabeloner_blocks_hero_image" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_hero_image_parent_id_idx" ON "skabeloner_blocks_hero_image" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_hero_image_path_idx" ON "skabeloner_blocks_hero_image" USING btree ("_path");
  CREATE INDEX "skabeloner_blocks_hero_image_image_image_src_idx" ON "skabeloner_blocks_hero_image" USING btree ("image_src_id");
  CREATE INDEX "skabeloner_blocks_hero_swap_images_order_idx" ON "skabeloner_blocks_hero_swap_images" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_hero_swap_images_parent_id_idx" ON "skabeloner_blocks_hero_swap_images" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_hero_swap_images_billede_idx" ON "skabeloner_blocks_hero_swap_images" USING btree ("billede_id");
  CREATE INDEX "skabeloner_blocks_hero_swap_hide_on_order_idx" ON "skabeloner_blocks_hero_swap_hide_on" USING btree ("order");
  CREATE INDEX "skabeloner_blocks_hero_swap_hide_on_parent_idx" ON "skabeloner_blocks_hero_swap_hide_on" USING btree ("parent_id");
  CREATE INDEX "skabeloner_blocks_hero_swap_order_idx" ON "skabeloner_blocks_hero_swap" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_hero_swap_parent_id_idx" ON "skabeloner_blocks_hero_swap" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_hero_swap_path_idx" ON "skabeloner_blocks_hero_swap" USING btree ("_path");
  CREATE INDEX "skabeloner_blocks_hero_collage_images_order_idx" ON "skabeloner_blocks_hero_collage_images" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_hero_collage_images_parent_id_idx" ON "skabeloner_blocks_hero_collage_images" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_hero_collage_images_src_idx" ON "skabeloner_blocks_hero_collage_images" USING btree ("src_id");
  CREATE INDEX "skabeloner_blocks_hero_collage_hide_on_order_idx" ON "skabeloner_blocks_hero_collage_hide_on" USING btree ("order");
  CREATE INDEX "skabeloner_blocks_hero_collage_hide_on_parent_idx" ON "skabeloner_blocks_hero_collage_hide_on" USING btree ("parent_id");
  CREATE INDEX "skabeloner_blocks_hero_collage_order_idx" ON "skabeloner_blocks_hero_collage" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_hero_collage_parent_id_idx" ON "skabeloner_blocks_hero_collage" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_hero_collage_path_idx" ON "skabeloner_blocks_hero_collage" USING btree ("_path");
  CREATE INDEX "skabeloner_blocks_hero_pair_items_order_idx" ON "skabeloner_blocks_hero_pair_items" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_hero_pair_items_parent_id_idx" ON "skabeloner_blocks_hero_pair_items" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_hero_pair_items_image_image_src_idx" ON "skabeloner_blocks_hero_pair_items" USING btree ("image_src_id");
  CREATE INDEX "skabeloner_blocks_hero_pair_hide_on_order_idx" ON "skabeloner_blocks_hero_pair_hide_on" USING btree ("order");
  CREATE INDEX "skabeloner_blocks_hero_pair_hide_on_parent_idx" ON "skabeloner_blocks_hero_pair_hide_on" USING btree ("parent_id");
  CREATE INDEX "skabeloner_blocks_hero_pair_order_idx" ON "skabeloner_blocks_hero_pair" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_hero_pair_parent_id_idx" ON "skabeloner_blocks_hero_pair" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_hero_pair_path_idx" ON "skabeloner_blocks_hero_pair" USING btree ("_path");
  CREATE INDEX "skabeloner_blocks_hero_hide_on_order_idx" ON "skabeloner_blocks_hero_hide_on" USING btree ("order");
  CREATE INDEX "skabeloner_blocks_hero_hide_on_parent_idx" ON "skabeloner_blocks_hero_hide_on" USING btree ("parent_id");
  CREATE INDEX "skabeloner_blocks_hero_order_idx" ON "skabeloner_blocks_hero" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_hero_parent_id_idx" ON "skabeloner_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_hero_path_idx" ON "skabeloner_blocks_hero" USING btree ("_path");
  CREATE INDEX "skabeloner_blocks_cards_body_order_idx" ON "skabeloner_blocks_cards_body" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_cards_body_parent_id_idx" ON "skabeloner_blocks_cards_body" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_cards_cards_body_order_idx" ON "skabeloner_blocks_cards_cards_body" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_cards_cards_body_parent_id_idx" ON "skabeloner_blocks_cards_cards_body" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_cards_cards_order_idx" ON "skabeloner_blocks_cards_cards" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_cards_cards_parent_id_idx" ON "skabeloner_blocks_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_cards_cards_image_image_src_idx" ON "skabeloner_blocks_cards_cards" USING btree ("image_src_id");
  CREATE INDEX "skabeloner_blocks_cards_gallery_order_idx" ON "skabeloner_blocks_cards_gallery" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_cards_gallery_parent_id_idx" ON "skabeloner_blocks_cards_gallery" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_cards_gallery_src_idx" ON "skabeloner_blocks_cards_gallery" USING btree ("src_id");
  CREATE INDEX "skabeloner_blocks_cards_hide_on_order_idx" ON "skabeloner_blocks_cards_hide_on" USING btree ("order");
  CREATE INDEX "skabeloner_blocks_cards_hide_on_parent_idx" ON "skabeloner_blocks_cards_hide_on" USING btree ("parent_id");
  CREATE INDEX "skabeloner_blocks_cards_order_idx" ON "skabeloner_blocks_cards" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_cards_parent_id_idx" ON "skabeloner_blocks_cards" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_cards_path_idx" ON "skabeloner_blocks_cards" USING btree ("_path");
  CREATE INDEX "skabeloner_blocks_tiles_body_order_idx" ON "skabeloner_blocks_tiles_body" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_tiles_body_parent_id_idx" ON "skabeloner_blocks_tiles_body" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_tiles_tiles_swap_images_order_idx" ON "skabeloner_blocks_tiles_tiles_swap_images" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_tiles_tiles_swap_images_parent_id_idx" ON "skabeloner_blocks_tiles_tiles_swap_images" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_tiles_tiles_swap_images_billede_idx" ON "skabeloner_blocks_tiles_tiles_swap_images" USING btree ("billede_id");
  CREATE INDEX "skabeloner_blocks_tiles_tiles_order_idx" ON "skabeloner_blocks_tiles_tiles" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_tiles_tiles_parent_id_idx" ON "skabeloner_blocks_tiles_tiles" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_tiles_tiles_image_image_src_idx" ON "skabeloner_blocks_tiles_tiles" USING btree ("image_src_id");
  CREATE INDEX "skabeloner_blocks_tiles_hide_on_order_idx" ON "skabeloner_blocks_tiles_hide_on" USING btree ("order");
  CREATE INDEX "skabeloner_blocks_tiles_hide_on_parent_idx" ON "skabeloner_blocks_tiles_hide_on" USING btree ("parent_id");
  CREATE INDEX "skabeloner_blocks_tiles_order_idx" ON "skabeloner_blocks_tiles" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_tiles_parent_id_idx" ON "skabeloner_blocks_tiles" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_tiles_path_idx" ON "skabeloner_blocks_tiles" USING btree ("_path");
  CREATE INDEX "skabeloner_blocks_band_body_order_idx" ON "skabeloner_blocks_band_body" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_band_body_parent_id_idx" ON "skabeloner_blocks_band_body" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_band_steps_order_idx" ON "skabeloner_blocks_band_steps" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_band_steps_parent_id_idx" ON "skabeloner_blocks_band_steps" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_band_after_order_idx" ON "skabeloner_blocks_band_after" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_band_after_parent_id_idx" ON "skabeloner_blocks_band_after" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_band_links_order_idx" ON "skabeloner_blocks_band_links" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_band_links_parent_id_idx" ON "skabeloner_blocks_band_links" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_band_hide_on_order_idx" ON "skabeloner_blocks_band_hide_on" USING btree ("order");
  CREATE INDEX "skabeloner_blocks_band_hide_on_parent_idx" ON "skabeloner_blocks_band_hide_on" USING btree ("parent_id");
  CREATE INDEX "skabeloner_blocks_band_order_idx" ON "skabeloner_blocks_band" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_band_parent_id_idx" ON "skabeloner_blocks_band" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_band_path_idx" ON "skabeloner_blocks_band" USING btree ("_path");
  CREATE INDEX "skabeloner_blocks_categories_items_links_order_idx" ON "skabeloner_blocks_categories_items_links" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_categories_items_links_parent_id_idx" ON "skabeloner_blocks_categories_items_links" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_categories_items_order_idx" ON "skabeloner_blocks_categories_items" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_categories_items_parent_id_idx" ON "skabeloner_blocks_categories_items" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_categories_items_image_image_src_idx" ON "skabeloner_blocks_categories_items" USING btree ("image_src_id");
  CREATE INDEX "skabeloner_blocks_categories_audiences_order_idx" ON "skabeloner_blocks_categories_audiences" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_categories_audiences_parent_id_idx" ON "skabeloner_blocks_categories_audiences" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_categories_hide_on_order_idx" ON "skabeloner_blocks_categories_hide_on" USING btree ("order");
  CREATE INDEX "skabeloner_blocks_categories_hide_on_parent_idx" ON "skabeloner_blocks_categories_hide_on" USING btree ("parent_id");
  CREATE INDEX "skabeloner_blocks_categories_order_idx" ON "skabeloner_blocks_categories" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_categories_parent_id_idx" ON "skabeloner_blocks_categories" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_categories_path_idx" ON "skabeloner_blocks_categories" USING btree ("_path");
  CREATE INDEX "skabeloner_blocks_logos_names_order_idx" ON "skabeloner_blocks_logos_names" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_logos_names_parent_id_idx" ON "skabeloner_blocks_logos_names" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_logos_hide_on_order_idx" ON "skabeloner_blocks_logos_hide_on" USING btree ("order");
  CREATE INDEX "skabeloner_blocks_logos_hide_on_parent_idx" ON "skabeloner_blocks_logos_hide_on" USING btree ("parent_id");
  CREATE INDEX "skabeloner_blocks_logos_order_idx" ON "skabeloner_blocks_logos" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_logos_parent_id_idx" ON "skabeloner_blocks_logos" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_logos_path_idx" ON "skabeloner_blocks_logos" USING btree ("_path");
  CREATE INDEX "skabeloner_blocks_cases_items_order_idx" ON "skabeloner_blocks_cases_items" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_cases_items_parent_id_idx" ON "skabeloner_blocks_cases_items" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_cases_items_image_image_src_idx" ON "skabeloner_blocks_cases_items" USING btree ("image_src_id");
  CREATE INDEX "skabeloner_blocks_cases_hide_on_order_idx" ON "skabeloner_blocks_cases_hide_on" USING btree ("order");
  CREATE INDEX "skabeloner_blocks_cases_hide_on_parent_idx" ON "skabeloner_blocks_cases_hide_on" USING btree ("parent_id");
  CREATE INDEX "skabeloner_blocks_cases_order_idx" ON "skabeloner_blocks_cases" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_cases_parent_id_idx" ON "skabeloner_blocks_cases" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_cases_path_idx" ON "skabeloner_blocks_cases" USING btree ("_path");
  CREATE INDEX "skabeloner_blocks_quote_hide_on_order_idx" ON "skabeloner_blocks_quote_hide_on" USING btree ("order");
  CREATE INDEX "skabeloner_blocks_quote_hide_on_parent_idx" ON "skabeloner_blocks_quote_hide_on" USING btree ("parent_id");
  CREATE INDEX "skabeloner_blocks_quote_order_idx" ON "skabeloner_blocks_quote" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_quote_parent_id_idx" ON "skabeloner_blocks_quote" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_quote_path_idx" ON "skabeloner_blocks_quote" USING btree ("_path");
  CREATE INDEX "skabeloner_blocks_case_hide_on_order_idx" ON "skabeloner_blocks_case_hide_on" USING btree ("order");
  CREATE INDEX "skabeloner_blocks_case_hide_on_parent_idx" ON "skabeloner_blocks_case_hide_on" USING btree ("parent_id");
  CREATE INDEX "skabeloner_blocks_case_order_idx" ON "skabeloner_blocks_case" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_case_parent_id_idx" ON "skabeloner_blocks_case" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_case_path_idx" ON "skabeloner_blocks_case" USING btree ("_path");
  CREATE INDEX "skabeloner_blocks_case_fra_samling_idx" ON "skabeloner_blocks_case" USING btree ("fra_samling_id");
  CREATE INDEX "skabeloner_blocks_case_image_image_src_idx" ON "skabeloner_blocks_case" USING btree ("image_src_id");
  CREATE INDEX "skabeloner_blocks_case_list_items_order_idx" ON "skabeloner_blocks_case_list_items" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_case_list_items_parent_id_idx" ON "skabeloner_blocks_case_list_items" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_case_list_items_image_image_src_idx" ON "skabeloner_blocks_case_list_items" USING btree ("image_src_id");
  CREATE INDEX "skabeloner_blocks_case_list_hide_on_order_idx" ON "skabeloner_blocks_case_list_hide_on" USING btree ("order");
  CREATE INDEX "skabeloner_blocks_case_list_hide_on_parent_idx" ON "skabeloner_blocks_case_list_hide_on" USING btree ("parent_id");
  CREATE INDEX "skabeloner_blocks_case_list_order_idx" ON "skabeloner_blocks_case_list" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_case_list_parent_id_idx" ON "skabeloner_blocks_case_list" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_case_list_path_idx" ON "skabeloner_blocks_case_list" USING btree ("_path");
  CREATE INDEX "skabeloner_blocks_features_items_order_idx" ON "skabeloner_blocks_features_items" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_features_items_parent_id_idx" ON "skabeloner_blocks_features_items" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_features_hide_on_order_idx" ON "skabeloner_blocks_features_hide_on" USING btree ("order");
  CREATE INDEX "skabeloner_blocks_features_hide_on_parent_idx" ON "skabeloner_blocks_features_hide_on" USING btree ("parent_id");
  CREATE INDEX "skabeloner_blocks_features_order_idx" ON "skabeloner_blocks_features" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_features_parent_id_idx" ON "skabeloner_blocks_features" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_features_path_idx" ON "skabeloner_blocks_features" USING btree ("_path");
  CREATE INDEX "skabeloner_blocks_product_groups_body_order_idx" ON "skabeloner_blocks_product_groups_body" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_product_groups_body_parent_id_idx" ON "skabeloner_blocks_product_groups_body" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_product_groups_items_order_idx" ON "skabeloner_blocks_product_groups_items" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_product_groups_items_parent_id_idx" ON "skabeloner_blocks_product_groups_items" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_product_groups_items_image_image_src_idx" ON "skabeloner_blocks_product_groups_items" USING btree ("image_src_id");
  CREATE INDEX "skabeloner_blocks_product_groups_hide_on_order_idx" ON "skabeloner_blocks_product_groups_hide_on" USING btree ("order");
  CREATE INDEX "skabeloner_blocks_product_groups_hide_on_parent_idx" ON "skabeloner_blocks_product_groups_hide_on" USING btree ("parent_id");
  CREATE INDEX "skabeloner_blocks_product_groups_order_idx" ON "skabeloner_blocks_product_groups" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_product_groups_parent_id_idx" ON "skabeloner_blocks_product_groups" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_product_groups_path_idx" ON "skabeloner_blocks_product_groups" USING btree ("_path");
  CREATE INDEX "skabeloner_blocks_products_items_order_idx" ON "skabeloner_blocks_products_items" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_products_items_parent_id_idx" ON "skabeloner_blocks_products_items" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_products_items_image_image_src_idx" ON "skabeloner_blocks_products_items" USING btree ("image_src_id");
  CREATE INDEX "skabeloner_blocks_products_hide_on_order_idx" ON "skabeloner_blocks_products_hide_on" USING btree ("order");
  CREATE INDEX "skabeloner_blocks_products_hide_on_parent_idx" ON "skabeloner_blocks_products_hide_on" USING btree ("parent_id");
  CREATE INDEX "skabeloner_blocks_products_order_idx" ON "skabeloner_blocks_products" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_products_parent_id_idx" ON "skabeloner_blocks_products" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_products_path_idx" ON "skabeloner_blocks_products" USING btree ("_path");
  CREATE INDEX "skabeloner_blocks_products_tag_idx" ON "skabeloner_blocks_products" USING btree ("tag_id");
  CREATE INDEX "skabeloner_blocks_split_cards_order_idx" ON "skabeloner_blocks_split_cards" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_split_cards_parent_id_idx" ON "skabeloner_blocks_split_cards" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_split_hide_on_order_idx" ON "skabeloner_blocks_split_hide_on" USING btree ("order");
  CREATE INDEX "skabeloner_blocks_split_hide_on_parent_idx" ON "skabeloner_blocks_split_hide_on" USING btree ("parent_id");
  CREATE INDEX "skabeloner_blocks_split_order_idx" ON "skabeloner_blocks_split" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_split_parent_id_idx" ON "skabeloner_blocks_split" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_split_path_idx" ON "skabeloner_blocks_split" USING btree ("_path");
  CREATE INDEX "skabeloner_blocks_values_steps_order_idx" ON "skabeloner_blocks_values_steps" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_values_steps_parent_id_idx" ON "skabeloner_blocks_values_steps" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_values_hide_on_order_idx" ON "skabeloner_blocks_values_hide_on" USING btree ("order");
  CREATE INDEX "skabeloner_blocks_values_hide_on_parent_idx" ON "skabeloner_blocks_values_hide_on" USING btree ("parent_id");
  CREATE INDEX "skabeloner_blocks_values_order_idx" ON "skabeloner_blocks_values" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_values_parent_id_idx" ON "skabeloner_blocks_values" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_values_path_idx" ON "skabeloner_blocks_values" USING btree ("_path");
  CREATE INDEX "skabeloner_blocks_team_members_order_idx" ON "skabeloner_blocks_team_members" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_team_members_parent_id_idx" ON "skabeloner_blocks_team_members" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_team_members_photo_photo_src_idx" ON "skabeloner_blocks_team_members" USING btree ("photo_src_id");
  CREATE INDEX "skabeloner_blocks_team_hide_on_order_idx" ON "skabeloner_blocks_team_hide_on" USING btree ("order");
  CREATE INDEX "skabeloner_blocks_team_hide_on_parent_idx" ON "skabeloner_blocks_team_hide_on" USING btree ("parent_id");
  CREATE INDEX "skabeloner_blocks_team_order_idx" ON "skabeloner_blocks_team" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_team_parent_id_idx" ON "skabeloner_blocks_team" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_team_path_idx" ON "skabeloner_blocks_team" USING btree ("_path");
  CREATE INDEX "skabeloner_blocks_staff_hide_on_order_idx" ON "skabeloner_blocks_staff_hide_on" USING btree ("order");
  CREATE INDEX "skabeloner_blocks_staff_hide_on_parent_idx" ON "skabeloner_blocks_staff_hide_on" USING btree ("parent_id");
  CREATE INDEX "skabeloner_blocks_staff_order_idx" ON "skabeloner_blocks_staff" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_staff_parent_id_idx" ON "skabeloner_blocks_staff" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_staff_path_idx" ON "skabeloner_blocks_staff" USING btree ("_path");
  CREATE INDEX "skabeloner_blocks_info_cards_links_order_idx" ON "skabeloner_blocks_info_cards_links" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_info_cards_links_parent_id_idx" ON "skabeloner_blocks_info_cards_links" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_info_cards_order_idx" ON "skabeloner_blocks_info_cards" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_info_cards_parent_id_idx" ON "skabeloner_blocks_info_cards" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_info_gallery_order_idx" ON "skabeloner_blocks_info_gallery" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_info_gallery_parent_id_idx" ON "skabeloner_blocks_info_gallery" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_info_gallery_src_idx" ON "skabeloner_blocks_info_gallery" USING btree ("src_id");
  CREATE INDEX "skabeloner_blocks_info_hide_on_order_idx" ON "skabeloner_blocks_info_hide_on" USING btree ("order");
  CREATE INDEX "skabeloner_blocks_info_hide_on_parent_idx" ON "skabeloner_blocks_info_hide_on" USING btree ("parent_id");
  CREATE INDEX "skabeloner_blocks_info_order_idx" ON "skabeloner_blocks_info" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_info_parent_id_idx" ON "skabeloner_blocks_info" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_info_path_idx" ON "skabeloner_blocks_info" USING btree ("_path");
  CREATE INDEX "skabeloner_blocks_quote_form_channels_order_idx" ON "skabeloner_blocks_quote_form_channels" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_quote_form_channels_parent_id_idx" ON "skabeloner_blocks_quote_form_channels" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_quote_form_needs_order_idx" ON "skabeloner_blocks_quote_form_needs" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_quote_form_needs_parent_id_idx" ON "skabeloner_blocks_quote_form_needs" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_quote_form_hide_on_order_idx" ON "skabeloner_blocks_quote_form_hide_on" USING btree ("order");
  CREATE INDEX "skabeloner_blocks_quote_form_hide_on_parent_idx" ON "skabeloner_blocks_quote_form_hide_on" USING btree ("parent_id");
  CREATE INDEX "skabeloner_blocks_quote_form_order_idx" ON "skabeloner_blocks_quote_form" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_quote_form_parent_id_idx" ON "skabeloner_blocks_quote_form" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_quote_form_path_idx" ON "skabeloner_blocks_quote_form" USING btree ("_path");
  CREATE INDEX "skabeloner_blocks_locations_items_lines_order_idx" ON "skabeloner_blocks_locations_items_lines" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_locations_items_lines_parent_id_idx" ON "skabeloner_blocks_locations_items_lines" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_locations_items_order_idx" ON "skabeloner_blocks_locations_items" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_locations_items_parent_id_idx" ON "skabeloner_blocks_locations_items" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_locations_hide_on_order_idx" ON "skabeloner_blocks_locations_hide_on" USING btree ("order");
  CREATE INDEX "skabeloner_blocks_locations_hide_on_parent_idx" ON "skabeloner_blocks_locations_hide_on" USING btree ("parent_id");
  CREATE INDEX "skabeloner_blocks_locations_order_idx" ON "skabeloner_blocks_locations" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_locations_parent_id_idx" ON "skabeloner_blocks_locations" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_locations_path_idx" ON "skabeloner_blocks_locations" USING btree ("_path");
  CREATE INDEX "skabeloner_blocks_product_gallery_order_idx" ON "skabeloner_blocks_product_gallery" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_product_gallery_parent_id_idx" ON "skabeloner_blocks_product_gallery" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_product_gallery_src_idx" ON "skabeloner_blocks_product_gallery" USING btree ("src_id");
  CREATE INDEX "skabeloner_blocks_product_facts_order_idx" ON "skabeloner_blocks_product_facts" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_product_facts_parent_id_idx" ON "skabeloner_blocks_product_facts" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_product_hide_on_order_idx" ON "skabeloner_blocks_product_hide_on" USING btree ("order");
  CREATE INDEX "skabeloner_blocks_product_hide_on_parent_idx" ON "skabeloner_blocks_product_hide_on" USING btree ("parent_id");
  CREATE INDEX "skabeloner_blocks_product_order_idx" ON "skabeloner_blocks_product" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_product_parent_id_idx" ON "skabeloner_blocks_product" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_product_path_idx" ON "skabeloner_blocks_product" USING btree ("_path");
  CREATE INDEX "skabeloner_blocks_faq_items_answer_order_idx" ON "skabeloner_blocks_faq_items_answer" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_faq_items_answer_parent_id_idx" ON "skabeloner_blocks_faq_items_answer" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_faq_items_order_idx" ON "skabeloner_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_faq_items_parent_id_idx" ON "skabeloner_blocks_faq_items" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_faq_hide_on_order_idx" ON "skabeloner_blocks_faq_hide_on" USING btree ("order");
  CREATE INDEX "skabeloner_blocks_faq_hide_on_parent_idx" ON "skabeloner_blocks_faq_hide_on" USING btree ("parent_id");
  CREATE INDEX "skabeloner_blocks_faq_order_idx" ON "skabeloner_blocks_faq" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_faq_parent_id_idx" ON "skabeloner_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_faq_path_idx" ON "skabeloner_blocks_faq" USING btree ("_path");
  CREATE INDEX "skabeloner_blocks_next_items_order_idx" ON "skabeloner_blocks_next_items" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_next_items_parent_id_idx" ON "skabeloner_blocks_next_items" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_next_hide_on_order_idx" ON "skabeloner_blocks_next_hide_on" USING btree ("order");
  CREATE INDEX "skabeloner_blocks_next_hide_on_parent_idx" ON "skabeloner_blocks_next_hide_on" USING btree ("parent_id");
  CREATE INDEX "skabeloner_blocks_next_order_idx" ON "skabeloner_blocks_next" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_next_parent_id_idx" ON "skabeloner_blocks_next" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_next_path_idx" ON "skabeloner_blocks_next" USING btree ("_path");
  CREATE INDEX "skabeloner_blocks_carousel_body_order_idx" ON "skabeloner_blocks_carousel_body" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_carousel_body_parent_id_idx" ON "skabeloner_blocks_carousel_body" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_carousel_items_order_idx" ON "skabeloner_blocks_carousel_items" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_carousel_items_parent_id_idx" ON "skabeloner_blocks_carousel_items" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_carousel_items_image_image_src_idx" ON "skabeloner_blocks_carousel_items" USING btree ("image_src_id");
  CREATE INDEX "skabeloner_blocks_carousel_hide_on_order_idx" ON "skabeloner_blocks_carousel_hide_on" USING btree ("order");
  CREATE INDEX "skabeloner_blocks_carousel_hide_on_parent_idx" ON "skabeloner_blocks_carousel_hide_on" USING btree ("parent_id");
  CREATE INDEX "skabeloner_blocks_carousel_order_idx" ON "skabeloner_blocks_carousel" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_carousel_parent_id_idx" ON "skabeloner_blocks_carousel" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_carousel_path_idx" ON "skabeloner_blocks_carousel" USING btree ("_path");
  CREATE INDEX "skabeloner_blocks_carousel_tag_idx" ON "skabeloner_blocks_carousel" USING btree ("tag_id");
  CREATE INDEX "skabeloner_blocks_genbrugelig_order_idx" ON "skabeloner_blocks_genbrugelig" USING btree ("_order");
  CREATE INDEX "skabeloner_blocks_genbrugelig_parent_id_idx" ON "skabeloner_blocks_genbrugelig" USING btree ("_parent_id");
  CREATE INDEX "skabeloner_blocks_genbrugelig_path_idx" ON "skabeloner_blocks_genbrugelig" USING btree ("_path");
  CREATE INDEX "skabeloner_blocks_genbrugelig_sektion_idx" ON "skabeloner_blocks_genbrugelig" USING btree ("sektion_id");
  CREATE INDEX "skabeloner_updated_at_idx" ON "skabeloner" USING btree ("updated_at");
  CREATE INDEX "skabeloner_created_at_idx" ON "skabeloner" USING btree ("created_at");
  CREATE INDEX "skabeloner__status_idx" ON "skabeloner" USING btree ("_status");
  CREATE INDEX "skabeloner_rels_order_idx" ON "skabeloner_rels" USING btree ("order");
  CREATE INDEX "skabeloner_rels_parent_idx" ON "skabeloner_rels" USING btree ("parent_id");
  CREATE INDEX "skabeloner_rels_path_idx" ON "skabeloner_rels" USING btree ("path");
  CREATE INDEX "skabeloner_rels_cases_id_idx" ON "skabeloner_rels" USING btree ("cases_id");
  CREATE INDEX "skabeloner_rels_medarbejdere_id_idx" ON "skabeloner_rels" USING btree ("medarbejdere_id");
  CREATE INDEX "skabeloner_rels_faq_spoergsmaal_id_idx" ON "skabeloner_rels" USING btree ("faq_spoergsmaal_id");
  CREATE INDEX "_skabeloner_v_blocks_hero_body_order_idx" ON "_skabeloner_v_blocks_hero_body" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_hero_body_parent_id_idx" ON "_skabeloner_v_blocks_hero_body" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_hero_ctas_order_idx" ON "_skabeloner_v_blocks_hero_ctas" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_hero_ctas_parent_id_idx" ON "_skabeloner_v_blocks_hero_ctas" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_hero_stats_order_idx" ON "_skabeloner_v_blocks_hero_stats" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_hero_stats_parent_id_idx" ON "_skabeloner_v_blocks_hero_stats" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_hero_image_hide_on_order_idx" ON "_skabeloner_v_blocks_hero_image_hide_on" USING btree ("order");
  CREATE INDEX "_skabeloner_v_blocks_hero_image_hide_on_parent_idx" ON "_skabeloner_v_blocks_hero_image_hide_on" USING btree ("parent_id");
  CREATE INDEX "_skabeloner_v_blocks_hero_image_order_idx" ON "_skabeloner_v_blocks_hero_image" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_hero_image_parent_id_idx" ON "_skabeloner_v_blocks_hero_image" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_hero_image_path_idx" ON "_skabeloner_v_blocks_hero_image" USING btree ("_path");
  CREATE INDEX "_skabeloner_v_blocks_hero_image_image_image_src_idx" ON "_skabeloner_v_blocks_hero_image" USING btree ("image_src_id");
  CREATE INDEX "_skabeloner_v_blocks_hero_swap_images_order_idx" ON "_skabeloner_v_blocks_hero_swap_images" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_hero_swap_images_parent_id_idx" ON "_skabeloner_v_blocks_hero_swap_images" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_hero_swap_images_billede_idx" ON "_skabeloner_v_blocks_hero_swap_images" USING btree ("billede_id");
  CREATE INDEX "_skabeloner_v_blocks_hero_swap_hide_on_order_idx" ON "_skabeloner_v_blocks_hero_swap_hide_on" USING btree ("order");
  CREATE INDEX "_skabeloner_v_blocks_hero_swap_hide_on_parent_idx" ON "_skabeloner_v_blocks_hero_swap_hide_on" USING btree ("parent_id");
  CREATE INDEX "_skabeloner_v_blocks_hero_swap_order_idx" ON "_skabeloner_v_blocks_hero_swap" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_hero_swap_parent_id_idx" ON "_skabeloner_v_blocks_hero_swap" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_hero_swap_path_idx" ON "_skabeloner_v_blocks_hero_swap" USING btree ("_path");
  CREATE INDEX "_skabeloner_v_blocks_hero_collage_images_order_idx" ON "_skabeloner_v_blocks_hero_collage_images" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_hero_collage_images_parent_id_idx" ON "_skabeloner_v_blocks_hero_collage_images" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_hero_collage_images_src_idx" ON "_skabeloner_v_blocks_hero_collage_images" USING btree ("src_id");
  CREATE INDEX "_skabeloner_v_blocks_hero_collage_hide_on_order_idx" ON "_skabeloner_v_blocks_hero_collage_hide_on" USING btree ("order");
  CREATE INDEX "_skabeloner_v_blocks_hero_collage_hide_on_parent_idx" ON "_skabeloner_v_blocks_hero_collage_hide_on" USING btree ("parent_id");
  CREATE INDEX "_skabeloner_v_blocks_hero_collage_order_idx" ON "_skabeloner_v_blocks_hero_collage" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_hero_collage_parent_id_idx" ON "_skabeloner_v_blocks_hero_collage" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_hero_collage_path_idx" ON "_skabeloner_v_blocks_hero_collage" USING btree ("_path");
  CREATE INDEX "_skabeloner_v_blocks_hero_pair_items_order_idx" ON "_skabeloner_v_blocks_hero_pair_items" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_hero_pair_items_parent_id_idx" ON "_skabeloner_v_blocks_hero_pair_items" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_hero_pair_items_image_image_src_idx" ON "_skabeloner_v_blocks_hero_pair_items" USING btree ("image_src_id");
  CREATE INDEX "_skabeloner_v_blocks_hero_pair_hide_on_order_idx" ON "_skabeloner_v_blocks_hero_pair_hide_on" USING btree ("order");
  CREATE INDEX "_skabeloner_v_blocks_hero_pair_hide_on_parent_idx" ON "_skabeloner_v_blocks_hero_pair_hide_on" USING btree ("parent_id");
  CREATE INDEX "_skabeloner_v_blocks_hero_pair_order_idx" ON "_skabeloner_v_blocks_hero_pair" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_hero_pair_parent_id_idx" ON "_skabeloner_v_blocks_hero_pair" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_hero_pair_path_idx" ON "_skabeloner_v_blocks_hero_pair" USING btree ("_path");
  CREATE INDEX "_skabeloner_v_blocks_hero_hide_on_order_idx" ON "_skabeloner_v_blocks_hero_hide_on" USING btree ("order");
  CREATE INDEX "_skabeloner_v_blocks_hero_hide_on_parent_idx" ON "_skabeloner_v_blocks_hero_hide_on" USING btree ("parent_id");
  CREATE INDEX "_skabeloner_v_blocks_hero_order_idx" ON "_skabeloner_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_hero_parent_id_idx" ON "_skabeloner_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_hero_path_idx" ON "_skabeloner_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_skabeloner_v_blocks_cards_body_order_idx" ON "_skabeloner_v_blocks_cards_body" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_cards_body_parent_id_idx" ON "_skabeloner_v_blocks_cards_body" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_cards_cards_body_order_idx" ON "_skabeloner_v_blocks_cards_cards_body" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_cards_cards_body_parent_id_idx" ON "_skabeloner_v_blocks_cards_cards_body" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_cards_cards_order_idx" ON "_skabeloner_v_blocks_cards_cards" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_cards_cards_parent_id_idx" ON "_skabeloner_v_blocks_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_cards_cards_image_image_src_idx" ON "_skabeloner_v_blocks_cards_cards" USING btree ("image_src_id");
  CREATE INDEX "_skabeloner_v_blocks_cards_gallery_order_idx" ON "_skabeloner_v_blocks_cards_gallery" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_cards_gallery_parent_id_idx" ON "_skabeloner_v_blocks_cards_gallery" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_cards_gallery_src_idx" ON "_skabeloner_v_blocks_cards_gallery" USING btree ("src_id");
  CREATE INDEX "_skabeloner_v_blocks_cards_hide_on_order_idx" ON "_skabeloner_v_blocks_cards_hide_on" USING btree ("order");
  CREATE INDEX "_skabeloner_v_blocks_cards_hide_on_parent_idx" ON "_skabeloner_v_blocks_cards_hide_on" USING btree ("parent_id");
  CREATE INDEX "_skabeloner_v_blocks_cards_order_idx" ON "_skabeloner_v_blocks_cards" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_cards_parent_id_idx" ON "_skabeloner_v_blocks_cards" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_cards_path_idx" ON "_skabeloner_v_blocks_cards" USING btree ("_path");
  CREATE INDEX "_skabeloner_v_blocks_tiles_body_order_idx" ON "_skabeloner_v_blocks_tiles_body" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_tiles_body_parent_id_idx" ON "_skabeloner_v_blocks_tiles_body" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_tiles_tiles_swap_images_order_idx" ON "_skabeloner_v_blocks_tiles_tiles_swap_images" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_tiles_tiles_swap_images_parent_id_idx" ON "_skabeloner_v_blocks_tiles_tiles_swap_images" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_tiles_tiles_swap_images_billede_idx" ON "_skabeloner_v_blocks_tiles_tiles_swap_images" USING btree ("billede_id");
  CREATE INDEX "_skabeloner_v_blocks_tiles_tiles_order_idx" ON "_skabeloner_v_blocks_tiles_tiles" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_tiles_tiles_parent_id_idx" ON "_skabeloner_v_blocks_tiles_tiles" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_tiles_tiles_image_image_src_idx" ON "_skabeloner_v_blocks_tiles_tiles" USING btree ("image_src_id");
  CREATE INDEX "_skabeloner_v_blocks_tiles_hide_on_order_idx" ON "_skabeloner_v_blocks_tiles_hide_on" USING btree ("order");
  CREATE INDEX "_skabeloner_v_blocks_tiles_hide_on_parent_idx" ON "_skabeloner_v_blocks_tiles_hide_on" USING btree ("parent_id");
  CREATE INDEX "_skabeloner_v_blocks_tiles_order_idx" ON "_skabeloner_v_blocks_tiles" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_tiles_parent_id_idx" ON "_skabeloner_v_blocks_tiles" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_tiles_path_idx" ON "_skabeloner_v_blocks_tiles" USING btree ("_path");
  CREATE INDEX "_skabeloner_v_blocks_band_body_order_idx" ON "_skabeloner_v_blocks_band_body" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_band_body_parent_id_idx" ON "_skabeloner_v_blocks_band_body" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_band_steps_order_idx" ON "_skabeloner_v_blocks_band_steps" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_band_steps_parent_id_idx" ON "_skabeloner_v_blocks_band_steps" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_band_after_order_idx" ON "_skabeloner_v_blocks_band_after" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_band_after_parent_id_idx" ON "_skabeloner_v_blocks_band_after" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_band_links_order_idx" ON "_skabeloner_v_blocks_band_links" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_band_links_parent_id_idx" ON "_skabeloner_v_blocks_band_links" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_band_hide_on_order_idx" ON "_skabeloner_v_blocks_band_hide_on" USING btree ("order");
  CREATE INDEX "_skabeloner_v_blocks_band_hide_on_parent_idx" ON "_skabeloner_v_blocks_band_hide_on" USING btree ("parent_id");
  CREATE INDEX "_skabeloner_v_blocks_band_order_idx" ON "_skabeloner_v_blocks_band" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_band_parent_id_idx" ON "_skabeloner_v_blocks_band" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_band_path_idx" ON "_skabeloner_v_blocks_band" USING btree ("_path");
  CREATE INDEX "_skabeloner_v_blocks_categories_items_links_order_idx" ON "_skabeloner_v_blocks_categories_items_links" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_categories_items_links_parent_id_idx" ON "_skabeloner_v_blocks_categories_items_links" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_categories_items_order_idx" ON "_skabeloner_v_blocks_categories_items" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_categories_items_parent_id_idx" ON "_skabeloner_v_blocks_categories_items" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_categories_items_image_image_src_idx" ON "_skabeloner_v_blocks_categories_items" USING btree ("image_src_id");
  CREATE INDEX "_skabeloner_v_blocks_categories_audiences_order_idx" ON "_skabeloner_v_blocks_categories_audiences" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_categories_audiences_parent_id_idx" ON "_skabeloner_v_blocks_categories_audiences" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_categories_hide_on_order_idx" ON "_skabeloner_v_blocks_categories_hide_on" USING btree ("order");
  CREATE INDEX "_skabeloner_v_blocks_categories_hide_on_parent_idx" ON "_skabeloner_v_blocks_categories_hide_on" USING btree ("parent_id");
  CREATE INDEX "_skabeloner_v_blocks_categories_order_idx" ON "_skabeloner_v_blocks_categories" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_categories_parent_id_idx" ON "_skabeloner_v_blocks_categories" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_categories_path_idx" ON "_skabeloner_v_blocks_categories" USING btree ("_path");
  CREATE INDEX "_skabeloner_v_blocks_logos_names_order_idx" ON "_skabeloner_v_blocks_logos_names" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_logos_names_parent_id_idx" ON "_skabeloner_v_blocks_logos_names" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_logos_hide_on_order_idx" ON "_skabeloner_v_blocks_logos_hide_on" USING btree ("order");
  CREATE INDEX "_skabeloner_v_blocks_logos_hide_on_parent_idx" ON "_skabeloner_v_blocks_logos_hide_on" USING btree ("parent_id");
  CREATE INDEX "_skabeloner_v_blocks_logos_order_idx" ON "_skabeloner_v_blocks_logos" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_logos_parent_id_idx" ON "_skabeloner_v_blocks_logos" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_logos_path_idx" ON "_skabeloner_v_blocks_logos" USING btree ("_path");
  CREATE INDEX "_skabeloner_v_blocks_cases_items_order_idx" ON "_skabeloner_v_blocks_cases_items" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_cases_items_parent_id_idx" ON "_skabeloner_v_blocks_cases_items" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_cases_items_image_image_src_idx" ON "_skabeloner_v_blocks_cases_items" USING btree ("image_src_id");
  CREATE INDEX "_skabeloner_v_blocks_cases_hide_on_order_idx" ON "_skabeloner_v_blocks_cases_hide_on" USING btree ("order");
  CREATE INDEX "_skabeloner_v_blocks_cases_hide_on_parent_idx" ON "_skabeloner_v_blocks_cases_hide_on" USING btree ("parent_id");
  CREATE INDEX "_skabeloner_v_blocks_cases_order_idx" ON "_skabeloner_v_blocks_cases" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_cases_parent_id_idx" ON "_skabeloner_v_blocks_cases" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_cases_path_idx" ON "_skabeloner_v_blocks_cases" USING btree ("_path");
  CREATE INDEX "_skabeloner_v_blocks_quote_hide_on_order_idx" ON "_skabeloner_v_blocks_quote_hide_on" USING btree ("order");
  CREATE INDEX "_skabeloner_v_blocks_quote_hide_on_parent_idx" ON "_skabeloner_v_blocks_quote_hide_on" USING btree ("parent_id");
  CREATE INDEX "_skabeloner_v_blocks_quote_order_idx" ON "_skabeloner_v_blocks_quote" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_quote_parent_id_idx" ON "_skabeloner_v_blocks_quote" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_quote_path_idx" ON "_skabeloner_v_blocks_quote" USING btree ("_path");
  CREATE INDEX "_skabeloner_v_blocks_case_hide_on_order_idx" ON "_skabeloner_v_blocks_case_hide_on" USING btree ("order");
  CREATE INDEX "_skabeloner_v_blocks_case_hide_on_parent_idx" ON "_skabeloner_v_blocks_case_hide_on" USING btree ("parent_id");
  CREATE INDEX "_skabeloner_v_blocks_case_order_idx" ON "_skabeloner_v_blocks_case" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_case_parent_id_idx" ON "_skabeloner_v_blocks_case" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_case_path_idx" ON "_skabeloner_v_blocks_case" USING btree ("_path");
  CREATE INDEX "_skabeloner_v_blocks_case_fra_samling_idx" ON "_skabeloner_v_blocks_case" USING btree ("fra_samling_id");
  CREATE INDEX "_skabeloner_v_blocks_case_image_image_src_idx" ON "_skabeloner_v_blocks_case" USING btree ("image_src_id");
  CREATE INDEX "_skabeloner_v_blocks_case_list_items_order_idx" ON "_skabeloner_v_blocks_case_list_items" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_case_list_items_parent_id_idx" ON "_skabeloner_v_blocks_case_list_items" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_case_list_items_image_image_src_idx" ON "_skabeloner_v_blocks_case_list_items" USING btree ("image_src_id");
  CREATE INDEX "_skabeloner_v_blocks_case_list_hide_on_order_idx" ON "_skabeloner_v_blocks_case_list_hide_on" USING btree ("order");
  CREATE INDEX "_skabeloner_v_blocks_case_list_hide_on_parent_idx" ON "_skabeloner_v_blocks_case_list_hide_on" USING btree ("parent_id");
  CREATE INDEX "_skabeloner_v_blocks_case_list_order_idx" ON "_skabeloner_v_blocks_case_list" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_case_list_parent_id_idx" ON "_skabeloner_v_blocks_case_list" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_case_list_path_idx" ON "_skabeloner_v_blocks_case_list" USING btree ("_path");
  CREATE INDEX "_skabeloner_v_blocks_features_items_order_idx" ON "_skabeloner_v_blocks_features_items" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_features_items_parent_id_idx" ON "_skabeloner_v_blocks_features_items" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_features_hide_on_order_idx" ON "_skabeloner_v_blocks_features_hide_on" USING btree ("order");
  CREATE INDEX "_skabeloner_v_blocks_features_hide_on_parent_idx" ON "_skabeloner_v_blocks_features_hide_on" USING btree ("parent_id");
  CREATE INDEX "_skabeloner_v_blocks_features_order_idx" ON "_skabeloner_v_blocks_features" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_features_parent_id_idx" ON "_skabeloner_v_blocks_features" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_features_path_idx" ON "_skabeloner_v_blocks_features" USING btree ("_path");
  CREATE INDEX "_skabeloner_v_blocks_product_groups_body_order_idx" ON "_skabeloner_v_blocks_product_groups_body" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_product_groups_body_parent_id_idx" ON "_skabeloner_v_blocks_product_groups_body" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_product_groups_items_order_idx" ON "_skabeloner_v_blocks_product_groups_items" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_product_groups_items_parent_id_idx" ON "_skabeloner_v_blocks_product_groups_items" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_product_groups_items_image_image_sr_idx" ON "_skabeloner_v_blocks_product_groups_items" USING btree ("image_src_id");
  CREATE INDEX "_skabeloner_v_blocks_product_groups_hide_on_order_idx" ON "_skabeloner_v_blocks_product_groups_hide_on" USING btree ("order");
  CREATE INDEX "_skabeloner_v_blocks_product_groups_hide_on_parent_idx" ON "_skabeloner_v_blocks_product_groups_hide_on" USING btree ("parent_id");
  CREATE INDEX "_skabeloner_v_blocks_product_groups_order_idx" ON "_skabeloner_v_blocks_product_groups" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_product_groups_parent_id_idx" ON "_skabeloner_v_blocks_product_groups" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_product_groups_path_idx" ON "_skabeloner_v_blocks_product_groups" USING btree ("_path");
  CREATE INDEX "_skabeloner_v_blocks_products_items_order_idx" ON "_skabeloner_v_blocks_products_items" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_products_items_parent_id_idx" ON "_skabeloner_v_blocks_products_items" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_products_items_image_image_src_idx" ON "_skabeloner_v_blocks_products_items" USING btree ("image_src_id");
  CREATE INDEX "_skabeloner_v_blocks_products_hide_on_order_idx" ON "_skabeloner_v_blocks_products_hide_on" USING btree ("order");
  CREATE INDEX "_skabeloner_v_blocks_products_hide_on_parent_idx" ON "_skabeloner_v_blocks_products_hide_on" USING btree ("parent_id");
  CREATE INDEX "_skabeloner_v_blocks_products_order_idx" ON "_skabeloner_v_blocks_products" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_products_parent_id_idx" ON "_skabeloner_v_blocks_products" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_products_path_idx" ON "_skabeloner_v_blocks_products" USING btree ("_path");
  CREATE INDEX "_skabeloner_v_blocks_products_tag_idx" ON "_skabeloner_v_blocks_products" USING btree ("tag_id");
  CREATE INDEX "_skabeloner_v_blocks_split_cards_order_idx" ON "_skabeloner_v_blocks_split_cards" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_split_cards_parent_id_idx" ON "_skabeloner_v_blocks_split_cards" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_split_hide_on_order_idx" ON "_skabeloner_v_blocks_split_hide_on" USING btree ("order");
  CREATE INDEX "_skabeloner_v_blocks_split_hide_on_parent_idx" ON "_skabeloner_v_blocks_split_hide_on" USING btree ("parent_id");
  CREATE INDEX "_skabeloner_v_blocks_split_order_idx" ON "_skabeloner_v_blocks_split" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_split_parent_id_idx" ON "_skabeloner_v_blocks_split" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_split_path_idx" ON "_skabeloner_v_blocks_split" USING btree ("_path");
  CREATE INDEX "_skabeloner_v_blocks_values_steps_order_idx" ON "_skabeloner_v_blocks_values_steps" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_values_steps_parent_id_idx" ON "_skabeloner_v_blocks_values_steps" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_values_hide_on_order_idx" ON "_skabeloner_v_blocks_values_hide_on" USING btree ("order");
  CREATE INDEX "_skabeloner_v_blocks_values_hide_on_parent_idx" ON "_skabeloner_v_blocks_values_hide_on" USING btree ("parent_id");
  CREATE INDEX "_skabeloner_v_blocks_values_order_idx" ON "_skabeloner_v_blocks_values" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_values_parent_id_idx" ON "_skabeloner_v_blocks_values" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_values_path_idx" ON "_skabeloner_v_blocks_values" USING btree ("_path");
  CREATE INDEX "_skabeloner_v_blocks_team_members_order_idx" ON "_skabeloner_v_blocks_team_members" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_team_members_parent_id_idx" ON "_skabeloner_v_blocks_team_members" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_team_members_photo_photo_src_idx" ON "_skabeloner_v_blocks_team_members" USING btree ("photo_src_id");
  CREATE INDEX "_skabeloner_v_blocks_team_hide_on_order_idx" ON "_skabeloner_v_blocks_team_hide_on" USING btree ("order");
  CREATE INDEX "_skabeloner_v_blocks_team_hide_on_parent_idx" ON "_skabeloner_v_blocks_team_hide_on" USING btree ("parent_id");
  CREATE INDEX "_skabeloner_v_blocks_team_order_idx" ON "_skabeloner_v_blocks_team" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_team_parent_id_idx" ON "_skabeloner_v_blocks_team" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_team_path_idx" ON "_skabeloner_v_blocks_team" USING btree ("_path");
  CREATE INDEX "_skabeloner_v_blocks_staff_hide_on_order_idx" ON "_skabeloner_v_blocks_staff_hide_on" USING btree ("order");
  CREATE INDEX "_skabeloner_v_blocks_staff_hide_on_parent_idx" ON "_skabeloner_v_blocks_staff_hide_on" USING btree ("parent_id");
  CREATE INDEX "_skabeloner_v_blocks_staff_order_idx" ON "_skabeloner_v_blocks_staff" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_staff_parent_id_idx" ON "_skabeloner_v_blocks_staff" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_staff_path_idx" ON "_skabeloner_v_blocks_staff" USING btree ("_path");
  CREATE INDEX "_skabeloner_v_blocks_info_cards_links_order_idx" ON "_skabeloner_v_blocks_info_cards_links" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_info_cards_links_parent_id_idx" ON "_skabeloner_v_blocks_info_cards_links" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_info_cards_order_idx" ON "_skabeloner_v_blocks_info_cards" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_info_cards_parent_id_idx" ON "_skabeloner_v_blocks_info_cards" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_info_gallery_order_idx" ON "_skabeloner_v_blocks_info_gallery" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_info_gallery_parent_id_idx" ON "_skabeloner_v_blocks_info_gallery" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_info_gallery_src_idx" ON "_skabeloner_v_blocks_info_gallery" USING btree ("src_id");
  CREATE INDEX "_skabeloner_v_blocks_info_hide_on_order_idx" ON "_skabeloner_v_blocks_info_hide_on" USING btree ("order");
  CREATE INDEX "_skabeloner_v_blocks_info_hide_on_parent_idx" ON "_skabeloner_v_blocks_info_hide_on" USING btree ("parent_id");
  CREATE INDEX "_skabeloner_v_blocks_info_order_idx" ON "_skabeloner_v_blocks_info" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_info_parent_id_idx" ON "_skabeloner_v_blocks_info" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_info_path_idx" ON "_skabeloner_v_blocks_info" USING btree ("_path");
  CREATE INDEX "_skabeloner_v_blocks_quote_form_channels_order_idx" ON "_skabeloner_v_blocks_quote_form_channels" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_quote_form_channels_parent_id_idx" ON "_skabeloner_v_blocks_quote_form_channels" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_quote_form_needs_order_idx" ON "_skabeloner_v_blocks_quote_form_needs" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_quote_form_needs_parent_id_idx" ON "_skabeloner_v_blocks_quote_form_needs" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_quote_form_hide_on_order_idx" ON "_skabeloner_v_blocks_quote_form_hide_on" USING btree ("order");
  CREATE INDEX "_skabeloner_v_blocks_quote_form_hide_on_parent_idx" ON "_skabeloner_v_blocks_quote_form_hide_on" USING btree ("parent_id");
  CREATE INDEX "_skabeloner_v_blocks_quote_form_order_idx" ON "_skabeloner_v_blocks_quote_form" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_quote_form_parent_id_idx" ON "_skabeloner_v_blocks_quote_form" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_quote_form_path_idx" ON "_skabeloner_v_blocks_quote_form" USING btree ("_path");
  CREATE INDEX "_skabeloner_v_blocks_locations_items_lines_order_idx" ON "_skabeloner_v_blocks_locations_items_lines" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_locations_items_lines_parent_id_idx" ON "_skabeloner_v_blocks_locations_items_lines" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_locations_items_order_idx" ON "_skabeloner_v_blocks_locations_items" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_locations_items_parent_id_idx" ON "_skabeloner_v_blocks_locations_items" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_locations_hide_on_order_idx" ON "_skabeloner_v_blocks_locations_hide_on" USING btree ("order");
  CREATE INDEX "_skabeloner_v_blocks_locations_hide_on_parent_idx" ON "_skabeloner_v_blocks_locations_hide_on" USING btree ("parent_id");
  CREATE INDEX "_skabeloner_v_blocks_locations_order_idx" ON "_skabeloner_v_blocks_locations" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_locations_parent_id_idx" ON "_skabeloner_v_blocks_locations" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_locations_path_idx" ON "_skabeloner_v_blocks_locations" USING btree ("_path");
  CREATE INDEX "_skabeloner_v_blocks_product_gallery_order_idx" ON "_skabeloner_v_blocks_product_gallery" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_product_gallery_parent_id_idx" ON "_skabeloner_v_blocks_product_gallery" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_product_gallery_src_idx" ON "_skabeloner_v_blocks_product_gallery" USING btree ("src_id");
  CREATE INDEX "_skabeloner_v_blocks_product_facts_order_idx" ON "_skabeloner_v_blocks_product_facts" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_product_facts_parent_id_idx" ON "_skabeloner_v_blocks_product_facts" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_product_hide_on_order_idx" ON "_skabeloner_v_blocks_product_hide_on" USING btree ("order");
  CREATE INDEX "_skabeloner_v_blocks_product_hide_on_parent_idx" ON "_skabeloner_v_blocks_product_hide_on" USING btree ("parent_id");
  CREATE INDEX "_skabeloner_v_blocks_product_order_idx" ON "_skabeloner_v_blocks_product" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_product_parent_id_idx" ON "_skabeloner_v_blocks_product" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_product_path_idx" ON "_skabeloner_v_blocks_product" USING btree ("_path");
  CREATE INDEX "_skabeloner_v_blocks_faq_items_answer_order_idx" ON "_skabeloner_v_blocks_faq_items_answer" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_faq_items_answer_parent_id_idx" ON "_skabeloner_v_blocks_faq_items_answer" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_faq_items_order_idx" ON "_skabeloner_v_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_faq_items_parent_id_idx" ON "_skabeloner_v_blocks_faq_items" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_faq_hide_on_order_idx" ON "_skabeloner_v_blocks_faq_hide_on" USING btree ("order");
  CREATE INDEX "_skabeloner_v_blocks_faq_hide_on_parent_idx" ON "_skabeloner_v_blocks_faq_hide_on" USING btree ("parent_id");
  CREATE INDEX "_skabeloner_v_blocks_faq_order_idx" ON "_skabeloner_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_faq_parent_id_idx" ON "_skabeloner_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_faq_path_idx" ON "_skabeloner_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_skabeloner_v_blocks_next_items_order_idx" ON "_skabeloner_v_blocks_next_items" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_next_items_parent_id_idx" ON "_skabeloner_v_blocks_next_items" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_next_hide_on_order_idx" ON "_skabeloner_v_blocks_next_hide_on" USING btree ("order");
  CREATE INDEX "_skabeloner_v_blocks_next_hide_on_parent_idx" ON "_skabeloner_v_blocks_next_hide_on" USING btree ("parent_id");
  CREATE INDEX "_skabeloner_v_blocks_next_order_idx" ON "_skabeloner_v_blocks_next" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_next_parent_id_idx" ON "_skabeloner_v_blocks_next" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_next_path_idx" ON "_skabeloner_v_blocks_next" USING btree ("_path");
  CREATE INDEX "_skabeloner_v_blocks_carousel_body_order_idx" ON "_skabeloner_v_blocks_carousel_body" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_carousel_body_parent_id_idx" ON "_skabeloner_v_blocks_carousel_body" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_carousel_items_order_idx" ON "_skabeloner_v_blocks_carousel_items" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_carousel_items_parent_id_idx" ON "_skabeloner_v_blocks_carousel_items" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_carousel_items_image_image_src_idx" ON "_skabeloner_v_blocks_carousel_items" USING btree ("image_src_id");
  CREATE INDEX "_skabeloner_v_blocks_carousel_hide_on_order_idx" ON "_skabeloner_v_blocks_carousel_hide_on" USING btree ("order");
  CREATE INDEX "_skabeloner_v_blocks_carousel_hide_on_parent_idx" ON "_skabeloner_v_blocks_carousel_hide_on" USING btree ("parent_id");
  CREATE INDEX "_skabeloner_v_blocks_carousel_order_idx" ON "_skabeloner_v_blocks_carousel" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_carousel_parent_id_idx" ON "_skabeloner_v_blocks_carousel" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_carousel_path_idx" ON "_skabeloner_v_blocks_carousel" USING btree ("_path");
  CREATE INDEX "_skabeloner_v_blocks_carousel_tag_idx" ON "_skabeloner_v_blocks_carousel" USING btree ("tag_id");
  CREATE INDEX "_skabeloner_v_blocks_genbrugelig_order_idx" ON "_skabeloner_v_blocks_genbrugelig" USING btree ("_order");
  CREATE INDEX "_skabeloner_v_blocks_genbrugelig_parent_id_idx" ON "_skabeloner_v_blocks_genbrugelig" USING btree ("_parent_id");
  CREATE INDEX "_skabeloner_v_blocks_genbrugelig_path_idx" ON "_skabeloner_v_blocks_genbrugelig" USING btree ("_path");
  CREATE INDEX "_skabeloner_v_blocks_genbrugelig_sektion_idx" ON "_skabeloner_v_blocks_genbrugelig" USING btree ("sektion_id");
  CREATE INDEX "_skabeloner_v_parent_idx" ON "_skabeloner_v" USING btree ("parent_id");
  CREATE INDEX "_skabeloner_v_version_version_updated_at_idx" ON "_skabeloner_v" USING btree ("version_updated_at");
  CREATE INDEX "_skabeloner_v_version_version_created_at_idx" ON "_skabeloner_v" USING btree ("version_created_at");
  CREATE INDEX "_skabeloner_v_version_version__status_idx" ON "_skabeloner_v" USING btree ("version__status");
  CREATE INDEX "_skabeloner_v_created_at_idx" ON "_skabeloner_v" USING btree ("created_at");
  CREATE INDEX "_skabeloner_v_updated_at_idx" ON "_skabeloner_v" USING btree ("updated_at");
  CREATE INDEX "_skabeloner_v_latest_idx" ON "_skabeloner_v" USING btree ("latest");
  CREATE INDEX "_skabeloner_v_rels_order_idx" ON "_skabeloner_v_rels" USING btree ("order");
  CREATE INDEX "_skabeloner_v_rels_parent_idx" ON "_skabeloner_v_rels" USING btree ("parent_id");
  CREATE INDEX "_skabeloner_v_rels_path_idx" ON "_skabeloner_v_rels" USING btree ("path");
  CREATE INDEX "_skabeloner_v_rels_cases_id_idx" ON "_skabeloner_v_rels" USING btree ("cases_id");
  CREATE INDEX "_skabeloner_v_rels_medarbejdere_id_idx" ON "_skabeloner_v_rels" USING btree ("medarbejdere_id");
  CREATE INDEX "_skabeloner_v_rels_faq_spoergsmaal_id_idx" ON "_skabeloner_v_rels" USING btree ("faq_spoergsmaal_id");
  CREATE INDEX "cases_image_image_src_idx" ON "cases" USING btree ("image_src_id");
  CREATE INDEX "cases_updated_at_idx" ON "cases" USING btree ("updated_at");
  CREATE INDEX "cases_created_at_idx" ON "cases" USING btree ("created_at");
  CREATE INDEX "medarbejdere_gruppe_idx" ON "medarbejdere" USING btree ("gruppe");
  CREATE INDEX "medarbejdere_photo_photo_src_idx" ON "medarbejdere" USING btree ("photo_src_id");
  CREATE INDEX "medarbejdere_updated_at_idx" ON "medarbejdere" USING btree ("updated_at");
  CREATE INDEX "medarbejdere_created_at_idx" ON "medarbejdere" USING btree ("created_at");
  CREATE INDEX "faq_spoergsmaal_answer_order_idx" ON "faq_spoergsmaal_answer" USING btree ("_order");
  CREATE INDEX "faq_spoergsmaal_answer_parent_id_idx" ON "faq_spoergsmaal_answer" USING btree ("_parent_id");
  CREATE INDEX "faq_spoergsmaal_emne_idx" ON "faq_spoergsmaal" USING btree ("emne");
  CREATE INDEX "faq_spoergsmaal_updated_at_idx" ON "faq_spoergsmaal" USING btree ("updated_at");
  CREATE INDEX "faq_spoergsmaal_created_at_idx" ON "faq_spoergsmaal" USING btree ("created_at");
  CREATE UNIQUE INDEX "tags_navn_idx" ON "tags" USING btree ("navn");
  CREATE UNIQUE INDEX "tags_slug_idx" ON "tags" USING btree ("slug");
  CREATE INDEX "tags_updated_at_idx" ON "tags" USING btree ("updated_at");
  CREATE INDEX "tags_created_at_idx" ON "tags" USING btree ("created_at");
  CREATE INDEX "faste_tekster_tekster_order_idx" ON "faste_tekster_tekster" USING btree ("_order");
  CREATE INDEX "faste_tekster_tekster_parent_id_idx" ON "faste_tekster_tekster" USING btree ("_parent_id");
  ALTER TABLE "sider_blocks_case" ADD CONSTRAINT "sider_blocks_case_fra_samling_id_cases_id_fk" FOREIGN KEY ("fra_samling_id") REFERENCES "public"."cases"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "sider_blocks_products" ADD CONSTRAINT "sider_blocks_products_tag_id_tags_id_fk" FOREIGN KEY ("tag_id") REFERENCES "public"."tags"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "sider_blocks_carousel" ADD CONSTRAINT "sider_blocks_carousel_tag_id_tags_id_fk" FOREIGN KEY ("tag_id") REFERENCES "public"."tags"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "sider" ADD CONSTRAINT "sider_skabelon_id_skabeloner_id_fk" FOREIGN KEY ("skabelon_id") REFERENCES "public"."skabeloner"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_case" ADD CONSTRAINT "_sider_v_blocks_case_fra_samling_id_cases_id_fk" FOREIGN KEY ("fra_samling_id") REFERENCES "public"."cases"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_products" ADD CONSTRAINT "_sider_v_blocks_products_tag_id_tags_id_fk" FOREIGN KEY ("tag_id") REFERENCES "public"."tags"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_sider_v_blocks_carousel" ADD CONSTRAINT "_sider_v_blocks_carousel_tag_id_tags_id_fk" FOREIGN KEY ("tag_id") REFERENCES "public"."tags"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_sider_v" ADD CONSTRAINT "_sider_v_version_skabelon_id_skabeloner_id_fk" FOREIGN KEY ("version_skabelon_id") REFERENCES "public"."skabeloner"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_genbrugelige_sektioner_fk" FOREIGN KEY ("gensek_id") REFERENCES "public"."gensek"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_sideskabeloner_fk" FOREIGN KEY ("skabeloner_id") REFERENCES "public"."skabeloner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_cases_fk" FOREIGN KEY ("cases_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_medarbejdere_fk" FOREIGN KEY ("medarbejdere_id") REFERENCES "public"."medarbejdere"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_faq_spoergsmaal_fk" FOREIGN KEY ("faq_spoergsmaal_id") REFERENCES "public"."faq_spoergsmaal"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_tags_fk" FOREIGN KEY ("tags_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "sider_blocks_case_fra_samling_idx" ON "sider_blocks_case" USING btree ("fra_samling_id");
  CREATE INDEX "sider_blocks_products_tag_idx" ON "sider_blocks_products" USING btree ("tag_id");
  CREATE INDEX "sider_blocks_carousel_tag_idx" ON "sider_blocks_carousel" USING btree ("tag_id");
  CREATE INDEX "sider_skabelon_idx" ON "sider" USING btree ("skabelon_id");
  CREATE INDEX "_sider_v_blocks_case_fra_samling_idx" ON "_sider_v_blocks_case" USING btree ("fra_samling_id");
  CREATE INDEX "_sider_v_blocks_products_tag_idx" ON "_sider_v_blocks_products" USING btree ("tag_id");
  CREATE INDEX "_sider_v_blocks_carousel_tag_idx" ON "_sider_v_blocks_carousel" USING btree ("tag_id");
  CREATE INDEX "_sider_v_version_version_skabelon_idx" ON "_sider_v" USING btree ("version_skabelon_id");
  CREATE INDEX "payload_locked_documents_rels_gensek_id_idx" ON "payload_locked_documents_rels" USING btree ("gensek_id");
  CREATE INDEX "payload_locked_documents_rels_skabeloner_id_idx" ON "payload_locked_documents_rels" USING btree ("skabeloner_id");
  CREATE INDEX "payload_locked_documents_rels_cases_id_idx" ON "payload_locked_documents_rels" USING btree ("cases_id");
  CREATE INDEX "payload_locked_documents_rels_medarbejdere_id_idx" ON "payload_locked_documents_rels" USING btree ("medarbejdere_id");
  CREATE INDEX "payload_locked_documents_rels_faq_spoergsmaal_id_idx" ON "payload_locked_documents_rels" USING btree ("faq_spoergsmaal_id");
  CREATE INDEX "payload_locked_documents_rels_tags_id_idx" ON "payload_locked_documents_rels" USING btree ("tags_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "sider_blocks_genbrugelig" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sider_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sider_v_blocks_genbrugelig" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sider_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_hero_body" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_hero_ctas" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_hero_stats" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_hero_image_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_hero_image" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_hero_swap_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_hero_swap_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_hero_swap" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_hero_collage_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_hero_collage_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_hero_collage" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_hero_pair_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_hero_pair_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_hero_pair" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_hero_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_cards_body" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_cards_cards_body" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_cards_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_cards_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_tiles_body" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_tiles_tiles_swap_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_tiles_tiles" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_tiles_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_tiles" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_band_body" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_band_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_band_after" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_band_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_band_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_band" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_categories_items_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_categories_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_categories_audiences" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_categories_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_categories" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_logos_names" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_logos_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_logos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_cases_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_cases_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_cases" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_quote_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_quote" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_case_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_case" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_case_list_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_case_list_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_case_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_features_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_features_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_features" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_product_groups_body" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_product_groups_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_product_groups_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_product_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_products_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_products_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_products" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_split_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_split_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_split" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_values_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_values_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_values" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_team_members" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_team_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_team" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_staff_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_staff" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_info_cards_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_info_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_info_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_info_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_info" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_quote_form_channels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_quote_form_needs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_quote_form_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_quote_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_locations_items_lines" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_locations_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_locations_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_locations" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_product_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_product_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_product_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_product" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_faq_items_answer" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_faq_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_faq_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_next_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_next_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_next" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_carousel_body" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_carousel_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_carousel_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_blocks_carousel" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gensek_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_hero_body" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_hero_ctas" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_hero_stats" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_hero_image_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_hero_image" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_hero_swap_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_hero_swap_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_hero_swap" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_hero_collage_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_hero_collage_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_hero_collage" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_hero_pair_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_hero_pair_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_hero_pair" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_hero_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_cards_body" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_cards_cards_body" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_cards_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_cards_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_tiles_body" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_tiles_tiles_swap_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_tiles_tiles" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_tiles_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_tiles" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_band_body" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_band_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_band_after" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_band_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_band_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_band" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_categories_items_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_categories_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_categories_audiences" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_categories_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_categories" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_logos_names" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_logos_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_logos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_cases_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_cases_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_cases" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_quote_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_quote" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_case_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_case" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_case_list_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_case_list_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_case_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_features_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_features_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_features" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_product_groups_body" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_product_groups_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_product_groups_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_product_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_products_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_products_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_products" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_split_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_split_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_split" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_values_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_values_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_values" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_team_members" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_team_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_team" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_staff_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_staff" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_info_cards_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_info_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_info_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_info_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_info" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_quote_form_channels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_quote_form_needs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_quote_form_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_quote_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_locations_items_lines" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_locations_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_locations_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_locations" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_product_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_product_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_product_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_product" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_faq_items_answer" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_faq_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_faq_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_next_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_next_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_next" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_carousel_body" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_carousel_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_carousel_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_blocks_carousel" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gensek_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_hero_body" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_hero_ctas" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_hero_stats" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_hero_image_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_hero_image" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_hero_swap_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_hero_swap_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_hero_swap" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_hero_collage_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_hero_collage_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_hero_collage" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_hero_pair_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_hero_pair_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_hero_pair" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_hero_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_cards_body" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_cards_cards_body" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_cards_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_cards_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_tiles_body" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_tiles_tiles_swap_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_tiles_tiles" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_tiles_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_tiles" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_band_body" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_band_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_band_after" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_band_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_band_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_band" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_categories_items_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_categories_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_categories_audiences" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_categories_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_categories" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_logos_names" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_logos_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_logos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_cases_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_cases_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_cases" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_quote_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_quote" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_case_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_case" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_case_list_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_case_list_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_case_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_features_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_features_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_features" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_product_groups_body" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_product_groups_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_product_groups_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_product_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_products_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_products_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_products" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_split_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_split_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_split" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_values_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_values_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_values" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_team_members" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_team_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_team" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_staff_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_staff" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_info_cards_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_info_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_info_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_info_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_info" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_quote_form_channels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_quote_form_needs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_quote_form_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_quote_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_locations_items_lines" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_locations_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_locations_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_locations" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_product_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_product_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_product_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_product" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_faq_items_answer" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_faq_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_faq_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_next_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_next_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_next" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_carousel_body" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_carousel_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_carousel_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_carousel" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_blocks_genbrugelig" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skabeloner_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_hero_body" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_hero_ctas" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_hero_stats" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_hero_image_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_hero_image" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_hero_swap_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_hero_swap_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_hero_swap" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_hero_collage_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_hero_collage_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_hero_collage" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_hero_pair_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_hero_pair_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_hero_pair" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_hero_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_cards_body" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_cards_cards_body" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_cards_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_cards_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_tiles_body" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_tiles_tiles_swap_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_tiles_tiles" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_tiles_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_tiles" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_band_body" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_band_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_band_after" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_band_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_band_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_band" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_categories_items_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_categories_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_categories_audiences" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_categories_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_categories" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_logos_names" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_logos_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_logos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_cases_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_cases_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_cases" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_quote_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_quote" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_case_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_case" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_case_list_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_case_list_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_case_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_features_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_features_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_features" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_product_groups_body" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_product_groups_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_product_groups_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_product_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_products_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_products_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_products" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_split_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_split_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_split" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_values_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_values_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_values" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_team_members" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_team_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_team" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_staff_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_staff" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_info_cards_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_info_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_info_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_info_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_info" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_quote_form_channels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_quote_form_needs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_quote_form_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_quote_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_locations_items_lines" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_locations_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_locations_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_locations" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_product_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_product_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_product_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_product" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_faq_items_answer" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_faq_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_faq_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_next_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_next_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_next" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_carousel_body" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_carousel_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_carousel_hide_on" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_carousel" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_blocks_genbrugelig" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_skabeloner_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "medarbejdere" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "faq_spoergsmaal_answer" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "faq_spoergsmaal" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "tags" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "faste_tekster_tekster" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "faste_tekster" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "sider_blocks_genbrugelig" CASCADE;
  DROP TABLE "sider_rels" CASCADE;
  DROP TABLE "_sider_v_blocks_genbrugelig" CASCADE;
  DROP TABLE "_sider_v_rels" CASCADE;
  DROP TABLE "gensek_blocks_hero_body" CASCADE;
  DROP TABLE "gensek_blocks_hero_ctas" CASCADE;
  DROP TABLE "gensek_blocks_hero_stats" CASCADE;
  DROP TABLE "gensek_blocks_hero_image_hide_on" CASCADE;
  DROP TABLE "gensek_blocks_hero_image" CASCADE;
  DROP TABLE "gensek_blocks_hero_swap_images" CASCADE;
  DROP TABLE "gensek_blocks_hero_swap_hide_on" CASCADE;
  DROP TABLE "gensek_blocks_hero_swap" CASCADE;
  DROP TABLE "gensek_blocks_hero_collage_images" CASCADE;
  DROP TABLE "gensek_blocks_hero_collage_hide_on" CASCADE;
  DROP TABLE "gensek_blocks_hero_collage" CASCADE;
  DROP TABLE "gensek_blocks_hero_pair_items" CASCADE;
  DROP TABLE "gensek_blocks_hero_pair_hide_on" CASCADE;
  DROP TABLE "gensek_blocks_hero_pair" CASCADE;
  DROP TABLE "gensek_blocks_hero_hide_on" CASCADE;
  DROP TABLE "gensek_blocks_hero" CASCADE;
  DROP TABLE "gensek_blocks_cards_body" CASCADE;
  DROP TABLE "gensek_blocks_cards_cards_body" CASCADE;
  DROP TABLE "gensek_blocks_cards_cards" CASCADE;
  DROP TABLE "gensek_blocks_cards_gallery" CASCADE;
  DROP TABLE "gensek_blocks_cards_hide_on" CASCADE;
  DROP TABLE "gensek_blocks_cards" CASCADE;
  DROP TABLE "gensek_blocks_tiles_body" CASCADE;
  DROP TABLE "gensek_blocks_tiles_tiles_swap_images" CASCADE;
  DROP TABLE "gensek_blocks_tiles_tiles" CASCADE;
  DROP TABLE "gensek_blocks_tiles_hide_on" CASCADE;
  DROP TABLE "gensek_blocks_tiles" CASCADE;
  DROP TABLE "gensek_blocks_band_body" CASCADE;
  DROP TABLE "gensek_blocks_band_steps" CASCADE;
  DROP TABLE "gensek_blocks_band_after" CASCADE;
  DROP TABLE "gensek_blocks_band_links" CASCADE;
  DROP TABLE "gensek_blocks_band_hide_on" CASCADE;
  DROP TABLE "gensek_blocks_band" CASCADE;
  DROP TABLE "gensek_blocks_categories_items_links" CASCADE;
  DROP TABLE "gensek_blocks_categories_items" CASCADE;
  DROP TABLE "gensek_blocks_categories_audiences" CASCADE;
  DROP TABLE "gensek_blocks_categories_hide_on" CASCADE;
  DROP TABLE "gensek_blocks_categories" CASCADE;
  DROP TABLE "gensek_blocks_logos_names" CASCADE;
  DROP TABLE "gensek_blocks_logos_hide_on" CASCADE;
  DROP TABLE "gensek_blocks_logos" CASCADE;
  DROP TABLE "gensek_blocks_cases_items" CASCADE;
  DROP TABLE "gensek_blocks_cases_hide_on" CASCADE;
  DROP TABLE "gensek_blocks_cases" CASCADE;
  DROP TABLE "gensek_blocks_quote_hide_on" CASCADE;
  DROP TABLE "gensek_blocks_quote" CASCADE;
  DROP TABLE "gensek_blocks_case_hide_on" CASCADE;
  DROP TABLE "gensek_blocks_case" CASCADE;
  DROP TABLE "gensek_blocks_case_list_items" CASCADE;
  DROP TABLE "gensek_blocks_case_list_hide_on" CASCADE;
  DROP TABLE "gensek_blocks_case_list" CASCADE;
  DROP TABLE "gensek_blocks_features_items" CASCADE;
  DROP TABLE "gensek_blocks_features_hide_on" CASCADE;
  DROP TABLE "gensek_blocks_features" CASCADE;
  DROP TABLE "gensek_blocks_product_groups_body" CASCADE;
  DROP TABLE "gensek_blocks_product_groups_items" CASCADE;
  DROP TABLE "gensek_blocks_product_groups_hide_on" CASCADE;
  DROP TABLE "gensek_blocks_product_groups" CASCADE;
  DROP TABLE "gensek_blocks_products_items" CASCADE;
  DROP TABLE "gensek_blocks_products_hide_on" CASCADE;
  DROP TABLE "gensek_blocks_products" CASCADE;
  DROP TABLE "gensek_blocks_split_cards" CASCADE;
  DROP TABLE "gensek_blocks_split_hide_on" CASCADE;
  DROP TABLE "gensek_blocks_split" CASCADE;
  DROP TABLE "gensek_blocks_values_steps" CASCADE;
  DROP TABLE "gensek_blocks_values_hide_on" CASCADE;
  DROP TABLE "gensek_blocks_values" CASCADE;
  DROP TABLE "gensek_blocks_team_members" CASCADE;
  DROP TABLE "gensek_blocks_team_hide_on" CASCADE;
  DROP TABLE "gensek_blocks_team" CASCADE;
  DROP TABLE "gensek_blocks_staff_hide_on" CASCADE;
  DROP TABLE "gensek_blocks_staff" CASCADE;
  DROP TABLE "gensek_blocks_info_cards_links" CASCADE;
  DROP TABLE "gensek_blocks_info_cards" CASCADE;
  DROP TABLE "gensek_blocks_info_gallery" CASCADE;
  DROP TABLE "gensek_blocks_info_hide_on" CASCADE;
  DROP TABLE "gensek_blocks_info" CASCADE;
  DROP TABLE "gensek_blocks_quote_form_channels" CASCADE;
  DROP TABLE "gensek_blocks_quote_form_needs" CASCADE;
  DROP TABLE "gensek_blocks_quote_form_hide_on" CASCADE;
  DROP TABLE "gensek_blocks_quote_form" CASCADE;
  DROP TABLE "gensek_blocks_locations_items_lines" CASCADE;
  DROP TABLE "gensek_blocks_locations_items" CASCADE;
  DROP TABLE "gensek_blocks_locations_hide_on" CASCADE;
  DROP TABLE "gensek_blocks_locations" CASCADE;
  DROP TABLE "gensek_blocks_product_gallery" CASCADE;
  DROP TABLE "gensek_blocks_product_facts" CASCADE;
  DROP TABLE "gensek_blocks_product_hide_on" CASCADE;
  DROP TABLE "gensek_blocks_product" CASCADE;
  DROP TABLE "gensek_blocks_faq_items_answer" CASCADE;
  DROP TABLE "gensek_blocks_faq_items" CASCADE;
  DROP TABLE "gensek_blocks_faq_hide_on" CASCADE;
  DROP TABLE "gensek_blocks_faq" CASCADE;
  DROP TABLE "gensek_blocks_next_items" CASCADE;
  DROP TABLE "gensek_blocks_next_hide_on" CASCADE;
  DROP TABLE "gensek_blocks_next" CASCADE;
  DROP TABLE "gensek_blocks_carousel_body" CASCADE;
  DROP TABLE "gensek_blocks_carousel_items" CASCADE;
  DROP TABLE "gensek_blocks_carousel_hide_on" CASCADE;
  DROP TABLE "gensek_blocks_carousel" CASCADE;
  DROP TABLE "gensek" CASCADE;
  DROP TABLE "gensek_rels" CASCADE;
  DROP TABLE "_gensek_v_blocks_hero_body" CASCADE;
  DROP TABLE "_gensek_v_blocks_hero_ctas" CASCADE;
  DROP TABLE "_gensek_v_blocks_hero_stats" CASCADE;
  DROP TABLE "_gensek_v_blocks_hero_image_hide_on" CASCADE;
  DROP TABLE "_gensek_v_blocks_hero_image" CASCADE;
  DROP TABLE "_gensek_v_blocks_hero_swap_images" CASCADE;
  DROP TABLE "_gensek_v_blocks_hero_swap_hide_on" CASCADE;
  DROP TABLE "_gensek_v_blocks_hero_swap" CASCADE;
  DROP TABLE "_gensek_v_blocks_hero_collage_images" CASCADE;
  DROP TABLE "_gensek_v_blocks_hero_collage_hide_on" CASCADE;
  DROP TABLE "_gensek_v_blocks_hero_collage" CASCADE;
  DROP TABLE "_gensek_v_blocks_hero_pair_items" CASCADE;
  DROP TABLE "_gensek_v_blocks_hero_pair_hide_on" CASCADE;
  DROP TABLE "_gensek_v_blocks_hero_pair" CASCADE;
  DROP TABLE "_gensek_v_blocks_hero_hide_on" CASCADE;
  DROP TABLE "_gensek_v_blocks_hero" CASCADE;
  DROP TABLE "_gensek_v_blocks_cards_body" CASCADE;
  DROP TABLE "_gensek_v_blocks_cards_cards_body" CASCADE;
  DROP TABLE "_gensek_v_blocks_cards_cards" CASCADE;
  DROP TABLE "_gensek_v_blocks_cards_gallery" CASCADE;
  DROP TABLE "_gensek_v_blocks_cards_hide_on" CASCADE;
  DROP TABLE "_gensek_v_blocks_cards" CASCADE;
  DROP TABLE "_gensek_v_blocks_tiles_body" CASCADE;
  DROP TABLE "_gensek_v_blocks_tiles_tiles_swap_images" CASCADE;
  DROP TABLE "_gensek_v_blocks_tiles_tiles" CASCADE;
  DROP TABLE "_gensek_v_blocks_tiles_hide_on" CASCADE;
  DROP TABLE "_gensek_v_blocks_tiles" CASCADE;
  DROP TABLE "_gensek_v_blocks_band_body" CASCADE;
  DROP TABLE "_gensek_v_blocks_band_steps" CASCADE;
  DROP TABLE "_gensek_v_blocks_band_after" CASCADE;
  DROP TABLE "_gensek_v_blocks_band_links" CASCADE;
  DROP TABLE "_gensek_v_blocks_band_hide_on" CASCADE;
  DROP TABLE "_gensek_v_blocks_band" CASCADE;
  DROP TABLE "_gensek_v_blocks_categories_items_links" CASCADE;
  DROP TABLE "_gensek_v_blocks_categories_items" CASCADE;
  DROP TABLE "_gensek_v_blocks_categories_audiences" CASCADE;
  DROP TABLE "_gensek_v_blocks_categories_hide_on" CASCADE;
  DROP TABLE "_gensek_v_blocks_categories" CASCADE;
  DROP TABLE "_gensek_v_blocks_logos_names" CASCADE;
  DROP TABLE "_gensek_v_blocks_logos_hide_on" CASCADE;
  DROP TABLE "_gensek_v_blocks_logos" CASCADE;
  DROP TABLE "_gensek_v_blocks_cases_items" CASCADE;
  DROP TABLE "_gensek_v_blocks_cases_hide_on" CASCADE;
  DROP TABLE "_gensek_v_blocks_cases" CASCADE;
  DROP TABLE "_gensek_v_blocks_quote_hide_on" CASCADE;
  DROP TABLE "_gensek_v_blocks_quote" CASCADE;
  DROP TABLE "_gensek_v_blocks_case_hide_on" CASCADE;
  DROP TABLE "_gensek_v_blocks_case" CASCADE;
  DROP TABLE "_gensek_v_blocks_case_list_items" CASCADE;
  DROP TABLE "_gensek_v_blocks_case_list_hide_on" CASCADE;
  DROP TABLE "_gensek_v_blocks_case_list" CASCADE;
  DROP TABLE "_gensek_v_blocks_features_items" CASCADE;
  DROP TABLE "_gensek_v_blocks_features_hide_on" CASCADE;
  DROP TABLE "_gensek_v_blocks_features" CASCADE;
  DROP TABLE "_gensek_v_blocks_product_groups_body" CASCADE;
  DROP TABLE "_gensek_v_blocks_product_groups_items" CASCADE;
  DROP TABLE "_gensek_v_blocks_product_groups_hide_on" CASCADE;
  DROP TABLE "_gensek_v_blocks_product_groups" CASCADE;
  DROP TABLE "_gensek_v_blocks_products_items" CASCADE;
  DROP TABLE "_gensek_v_blocks_products_hide_on" CASCADE;
  DROP TABLE "_gensek_v_blocks_products" CASCADE;
  DROP TABLE "_gensek_v_blocks_split_cards" CASCADE;
  DROP TABLE "_gensek_v_blocks_split_hide_on" CASCADE;
  DROP TABLE "_gensek_v_blocks_split" CASCADE;
  DROP TABLE "_gensek_v_blocks_values_steps" CASCADE;
  DROP TABLE "_gensek_v_blocks_values_hide_on" CASCADE;
  DROP TABLE "_gensek_v_blocks_values" CASCADE;
  DROP TABLE "_gensek_v_blocks_team_members" CASCADE;
  DROP TABLE "_gensek_v_blocks_team_hide_on" CASCADE;
  DROP TABLE "_gensek_v_blocks_team" CASCADE;
  DROP TABLE "_gensek_v_blocks_staff_hide_on" CASCADE;
  DROP TABLE "_gensek_v_blocks_staff" CASCADE;
  DROP TABLE "_gensek_v_blocks_info_cards_links" CASCADE;
  DROP TABLE "_gensek_v_blocks_info_cards" CASCADE;
  DROP TABLE "_gensek_v_blocks_info_gallery" CASCADE;
  DROP TABLE "_gensek_v_blocks_info_hide_on" CASCADE;
  DROP TABLE "_gensek_v_blocks_info" CASCADE;
  DROP TABLE "_gensek_v_blocks_quote_form_channels" CASCADE;
  DROP TABLE "_gensek_v_blocks_quote_form_needs" CASCADE;
  DROP TABLE "_gensek_v_blocks_quote_form_hide_on" CASCADE;
  DROP TABLE "_gensek_v_blocks_quote_form" CASCADE;
  DROP TABLE "_gensek_v_blocks_locations_items_lines" CASCADE;
  DROP TABLE "_gensek_v_blocks_locations_items" CASCADE;
  DROP TABLE "_gensek_v_blocks_locations_hide_on" CASCADE;
  DROP TABLE "_gensek_v_blocks_locations" CASCADE;
  DROP TABLE "_gensek_v_blocks_product_gallery" CASCADE;
  DROP TABLE "_gensek_v_blocks_product_facts" CASCADE;
  DROP TABLE "_gensek_v_blocks_product_hide_on" CASCADE;
  DROP TABLE "_gensek_v_blocks_product" CASCADE;
  DROP TABLE "_gensek_v_blocks_faq_items_answer" CASCADE;
  DROP TABLE "_gensek_v_blocks_faq_items" CASCADE;
  DROP TABLE "_gensek_v_blocks_faq_hide_on" CASCADE;
  DROP TABLE "_gensek_v_blocks_faq" CASCADE;
  DROP TABLE "_gensek_v_blocks_next_items" CASCADE;
  DROP TABLE "_gensek_v_blocks_next_hide_on" CASCADE;
  DROP TABLE "_gensek_v_blocks_next" CASCADE;
  DROP TABLE "_gensek_v_blocks_carousel_body" CASCADE;
  DROP TABLE "_gensek_v_blocks_carousel_items" CASCADE;
  DROP TABLE "_gensek_v_blocks_carousel_hide_on" CASCADE;
  DROP TABLE "_gensek_v_blocks_carousel" CASCADE;
  DROP TABLE "_gensek_v" CASCADE;
  DROP TABLE "_gensek_v_rels" CASCADE;
  DROP TABLE "skabeloner_blocks_hero_body" CASCADE;
  DROP TABLE "skabeloner_blocks_hero_ctas" CASCADE;
  DROP TABLE "skabeloner_blocks_hero_stats" CASCADE;
  DROP TABLE "skabeloner_blocks_hero_image_hide_on" CASCADE;
  DROP TABLE "skabeloner_blocks_hero_image" CASCADE;
  DROP TABLE "skabeloner_blocks_hero_swap_images" CASCADE;
  DROP TABLE "skabeloner_blocks_hero_swap_hide_on" CASCADE;
  DROP TABLE "skabeloner_blocks_hero_swap" CASCADE;
  DROP TABLE "skabeloner_blocks_hero_collage_images" CASCADE;
  DROP TABLE "skabeloner_blocks_hero_collage_hide_on" CASCADE;
  DROP TABLE "skabeloner_blocks_hero_collage" CASCADE;
  DROP TABLE "skabeloner_blocks_hero_pair_items" CASCADE;
  DROP TABLE "skabeloner_blocks_hero_pair_hide_on" CASCADE;
  DROP TABLE "skabeloner_blocks_hero_pair" CASCADE;
  DROP TABLE "skabeloner_blocks_hero_hide_on" CASCADE;
  DROP TABLE "skabeloner_blocks_hero" CASCADE;
  DROP TABLE "skabeloner_blocks_cards_body" CASCADE;
  DROP TABLE "skabeloner_blocks_cards_cards_body" CASCADE;
  DROP TABLE "skabeloner_blocks_cards_cards" CASCADE;
  DROP TABLE "skabeloner_blocks_cards_gallery" CASCADE;
  DROP TABLE "skabeloner_blocks_cards_hide_on" CASCADE;
  DROP TABLE "skabeloner_blocks_cards" CASCADE;
  DROP TABLE "skabeloner_blocks_tiles_body" CASCADE;
  DROP TABLE "skabeloner_blocks_tiles_tiles_swap_images" CASCADE;
  DROP TABLE "skabeloner_blocks_tiles_tiles" CASCADE;
  DROP TABLE "skabeloner_blocks_tiles_hide_on" CASCADE;
  DROP TABLE "skabeloner_blocks_tiles" CASCADE;
  DROP TABLE "skabeloner_blocks_band_body" CASCADE;
  DROP TABLE "skabeloner_blocks_band_steps" CASCADE;
  DROP TABLE "skabeloner_blocks_band_after" CASCADE;
  DROP TABLE "skabeloner_blocks_band_links" CASCADE;
  DROP TABLE "skabeloner_blocks_band_hide_on" CASCADE;
  DROP TABLE "skabeloner_blocks_band" CASCADE;
  DROP TABLE "skabeloner_blocks_categories_items_links" CASCADE;
  DROP TABLE "skabeloner_blocks_categories_items" CASCADE;
  DROP TABLE "skabeloner_blocks_categories_audiences" CASCADE;
  DROP TABLE "skabeloner_blocks_categories_hide_on" CASCADE;
  DROP TABLE "skabeloner_blocks_categories" CASCADE;
  DROP TABLE "skabeloner_blocks_logos_names" CASCADE;
  DROP TABLE "skabeloner_blocks_logos_hide_on" CASCADE;
  DROP TABLE "skabeloner_blocks_logos" CASCADE;
  DROP TABLE "skabeloner_blocks_cases_items" CASCADE;
  DROP TABLE "skabeloner_blocks_cases_hide_on" CASCADE;
  DROP TABLE "skabeloner_blocks_cases" CASCADE;
  DROP TABLE "skabeloner_blocks_quote_hide_on" CASCADE;
  DROP TABLE "skabeloner_blocks_quote" CASCADE;
  DROP TABLE "skabeloner_blocks_case_hide_on" CASCADE;
  DROP TABLE "skabeloner_blocks_case" CASCADE;
  DROP TABLE "skabeloner_blocks_case_list_items" CASCADE;
  DROP TABLE "skabeloner_blocks_case_list_hide_on" CASCADE;
  DROP TABLE "skabeloner_blocks_case_list" CASCADE;
  DROP TABLE "skabeloner_blocks_features_items" CASCADE;
  DROP TABLE "skabeloner_blocks_features_hide_on" CASCADE;
  DROP TABLE "skabeloner_blocks_features" CASCADE;
  DROP TABLE "skabeloner_blocks_product_groups_body" CASCADE;
  DROP TABLE "skabeloner_blocks_product_groups_items" CASCADE;
  DROP TABLE "skabeloner_blocks_product_groups_hide_on" CASCADE;
  DROP TABLE "skabeloner_blocks_product_groups" CASCADE;
  DROP TABLE "skabeloner_blocks_products_items" CASCADE;
  DROP TABLE "skabeloner_blocks_products_hide_on" CASCADE;
  DROP TABLE "skabeloner_blocks_products" CASCADE;
  DROP TABLE "skabeloner_blocks_split_cards" CASCADE;
  DROP TABLE "skabeloner_blocks_split_hide_on" CASCADE;
  DROP TABLE "skabeloner_blocks_split" CASCADE;
  DROP TABLE "skabeloner_blocks_values_steps" CASCADE;
  DROP TABLE "skabeloner_blocks_values_hide_on" CASCADE;
  DROP TABLE "skabeloner_blocks_values" CASCADE;
  DROP TABLE "skabeloner_blocks_team_members" CASCADE;
  DROP TABLE "skabeloner_blocks_team_hide_on" CASCADE;
  DROP TABLE "skabeloner_blocks_team" CASCADE;
  DROP TABLE "skabeloner_blocks_staff_hide_on" CASCADE;
  DROP TABLE "skabeloner_blocks_staff" CASCADE;
  DROP TABLE "skabeloner_blocks_info_cards_links" CASCADE;
  DROP TABLE "skabeloner_blocks_info_cards" CASCADE;
  DROP TABLE "skabeloner_blocks_info_gallery" CASCADE;
  DROP TABLE "skabeloner_blocks_info_hide_on" CASCADE;
  DROP TABLE "skabeloner_blocks_info" CASCADE;
  DROP TABLE "skabeloner_blocks_quote_form_channels" CASCADE;
  DROP TABLE "skabeloner_blocks_quote_form_needs" CASCADE;
  DROP TABLE "skabeloner_blocks_quote_form_hide_on" CASCADE;
  DROP TABLE "skabeloner_blocks_quote_form" CASCADE;
  DROP TABLE "skabeloner_blocks_locations_items_lines" CASCADE;
  DROP TABLE "skabeloner_blocks_locations_items" CASCADE;
  DROP TABLE "skabeloner_blocks_locations_hide_on" CASCADE;
  DROP TABLE "skabeloner_blocks_locations" CASCADE;
  DROP TABLE "skabeloner_blocks_product_gallery" CASCADE;
  DROP TABLE "skabeloner_blocks_product_facts" CASCADE;
  DROP TABLE "skabeloner_blocks_product_hide_on" CASCADE;
  DROP TABLE "skabeloner_blocks_product" CASCADE;
  DROP TABLE "skabeloner_blocks_faq_items_answer" CASCADE;
  DROP TABLE "skabeloner_blocks_faq_items" CASCADE;
  DROP TABLE "skabeloner_blocks_faq_hide_on" CASCADE;
  DROP TABLE "skabeloner_blocks_faq" CASCADE;
  DROP TABLE "skabeloner_blocks_next_items" CASCADE;
  DROP TABLE "skabeloner_blocks_next_hide_on" CASCADE;
  DROP TABLE "skabeloner_blocks_next" CASCADE;
  DROP TABLE "skabeloner_blocks_carousel_body" CASCADE;
  DROP TABLE "skabeloner_blocks_carousel_items" CASCADE;
  DROP TABLE "skabeloner_blocks_carousel_hide_on" CASCADE;
  DROP TABLE "skabeloner_blocks_carousel" CASCADE;
  DROP TABLE "skabeloner_blocks_genbrugelig" CASCADE;
  DROP TABLE "skabeloner" CASCADE;
  DROP TABLE "skabeloner_rels" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_hero_body" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_hero_ctas" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_hero_stats" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_hero_image_hide_on" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_hero_image" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_hero_swap_images" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_hero_swap_hide_on" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_hero_swap" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_hero_collage_images" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_hero_collage_hide_on" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_hero_collage" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_hero_pair_items" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_hero_pair_hide_on" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_hero_pair" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_hero_hide_on" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_hero" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_cards_body" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_cards_cards_body" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_cards_cards" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_cards_gallery" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_cards_hide_on" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_cards" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_tiles_body" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_tiles_tiles_swap_images" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_tiles_tiles" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_tiles_hide_on" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_tiles" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_band_body" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_band_steps" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_band_after" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_band_links" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_band_hide_on" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_band" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_categories_items_links" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_categories_items" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_categories_audiences" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_categories_hide_on" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_categories" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_logos_names" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_logos_hide_on" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_logos" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_cases_items" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_cases_hide_on" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_cases" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_quote_hide_on" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_quote" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_case_hide_on" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_case" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_case_list_items" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_case_list_hide_on" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_case_list" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_features_items" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_features_hide_on" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_features" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_product_groups_body" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_product_groups_items" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_product_groups_hide_on" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_product_groups" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_products_items" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_products_hide_on" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_products" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_split_cards" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_split_hide_on" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_split" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_values_steps" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_values_hide_on" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_values" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_team_members" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_team_hide_on" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_team" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_staff_hide_on" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_staff" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_info_cards_links" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_info_cards" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_info_gallery" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_info_hide_on" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_info" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_quote_form_channels" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_quote_form_needs" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_quote_form_hide_on" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_quote_form" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_locations_items_lines" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_locations_items" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_locations_hide_on" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_locations" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_product_gallery" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_product_facts" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_product_hide_on" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_product" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_faq_items_answer" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_faq_items" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_faq_hide_on" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_faq" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_next_items" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_next_hide_on" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_next" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_carousel_body" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_carousel_items" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_carousel_hide_on" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_carousel" CASCADE;
  DROP TABLE "_skabeloner_v_blocks_genbrugelig" CASCADE;
  DROP TABLE "_skabeloner_v" CASCADE;
  DROP TABLE "_skabeloner_v_rels" CASCADE;
  DROP TABLE "cases" CASCADE;
  DROP TABLE "medarbejdere" CASCADE;
  DROP TABLE "faq_spoergsmaal_answer" CASCADE;
  DROP TABLE "faq_spoergsmaal" CASCADE;
  DROP TABLE "tags" CASCADE;
  DROP TABLE "faste_tekster_tekster" CASCADE;
  DROP TABLE "faste_tekster" CASCADE;
  ALTER TABLE "sider_blocks_case" DROP CONSTRAINT IF EXISTS "sider_blocks_case_fra_samling_id_cases_id_fk";
  
  ALTER TABLE "sider_blocks_products" DROP CONSTRAINT IF EXISTS "sider_blocks_products_tag_id_tags_id_fk";
  
  ALTER TABLE "sider_blocks_carousel" DROP CONSTRAINT IF EXISTS "sider_blocks_carousel_tag_id_tags_id_fk";
  
  ALTER TABLE "sider" DROP CONSTRAINT IF EXISTS "sider_skabelon_id_skabeloner_id_fk";
  
  ALTER TABLE "_sider_v_blocks_case" DROP CONSTRAINT IF EXISTS "_sider_v_blocks_case_fra_samling_id_cases_id_fk";
  
  ALTER TABLE "_sider_v_blocks_products" DROP CONSTRAINT IF EXISTS "_sider_v_blocks_products_tag_id_tags_id_fk";
  
  ALTER TABLE "_sider_v_blocks_carousel" DROP CONSTRAINT IF EXISTS "_sider_v_blocks_carousel_tag_id_tags_id_fk";
  
  ALTER TABLE "_sider_v" DROP CONSTRAINT IF EXISTS "_sider_v_version_skabelon_id_skabeloner_id_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_genbrugelige_sektioner_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_sideskabeloner_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_cases_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_medarbejdere_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_faq_spoergsmaal_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_tags_fk";
  
  DROP INDEX IF EXISTS "sider_blocks_case_fra_samling_idx";
  DROP INDEX IF EXISTS "sider_blocks_products_tag_idx";
  DROP INDEX IF EXISTS "sider_blocks_carousel_tag_idx";
  DROP INDEX IF EXISTS "sider_skabelon_idx";
  DROP INDEX IF EXISTS "_sider_v_blocks_case_fra_samling_idx";
  DROP INDEX IF EXISTS "_sider_v_blocks_products_tag_idx";
  DROP INDEX IF EXISTS "_sider_v_blocks_carousel_tag_idx";
  DROP INDEX IF EXISTS "_sider_v_version_version_skabelon_idx";
  DROP INDEX IF EXISTS "payload_locked_documents_rels_gensek_id_idx";
  DROP INDEX IF EXISTS "payload_locked_documents_rels_skabeloner_id_idx";
  DROP INDEX IF EXISTS "payload_locked_documents_rels_cases_id_idx";
  DROP INDEX IF EXISTS "payload_locked_documents_rels_medarbejdere_id_idx";
  DROP INDEX IF EXISTS "payload_locked_documents_rels_faq_spoergsmaal_id_idx";
  DROP INDEX IF EXISTS "payload_locked_documents_rels_tags_id_idx";
  ALTER TABLE "sider_blocks_case" DROP COLUMN "fra_samling_id";
  ALTER TABLE "sider_blocks_products_items" DROP COLUMN "href";
  ALTER TABLE "sider_blocks_products_items" DROP COLUMN "link_label";
  ALTER TABLE "sider_blocks_products" DROP COLUMN "tag_id";
  ALTER TABLE "sider_blocks_products" DROP COLUMN "max_antal";
  ALTER TABLE "sider_blocks_carousel_items" DROP COLUMN "href";
  ALTER TABLE "sider_blocks_carousel_items" DROP COLUMN "link_label";
  ALTER TABLE "sider_blocks_carousel" DROP COLUMN "tag_id";
  ALTER TABLE "sider_blocks_carousel" DROP COLUMN "max_antal";
  ALTER TABLE "sider" DROP COLUMN "skabelon_id";
  ALTER TABLE "_sider_v_blocks_case" DROP COLUMN "fra_samling_id";
  ALTER TABLE "_sider_v_blocks_products_items" DROP COLUMN "href";
  ALTER TABLE "_sider_v_blocks_products_items" DROP COLUMN "link_label";
  ALTER TABLE "_sider_v_blocks_products" DROP COLUMN "tag_id";
  ALTER TABLE "_sider_v_blocks_products" DROP COLUMN "max_antal";
  ALTER TABLE "_sider_v_blocks_carousel_items" DROP COLUMN "href";
  ALTER TABLE "_sider_v_blocks_carousel_items" DROP COLUMN "link_label";
  ALTER TABLE "_sider_v_blocks_carousel" DROP COLUMN "tag_id";
  ALTER TABLE "_sider_v_blocks_carousel" DROP COLUMN "max_antal";
  ALTER TABLE "_sider_v" DROP COLUMN "version_skabelon_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "gensek_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "skabeloner_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "cases_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "medarbejdere_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "faq_spoergsmaal_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "tags_id";
  DROP TYPE "public"."enum_gensek_blocks_hero_image_hide_on";
  DROP TYPE "public"."enum_gensek_blocks_hero_image_image_background";
  DROP TYPE "public"."enum_gensek_blocks_hero_swap_hide_on";
  DROP TYPE "public"."enum_gensek_blocks_hero_collage_images_background";
  DROP TYPE "public"."enum_gensek_blocks_hero_collage_hide_on";
  DROP TYPE "public"."enum_gensek_blocks_hero_pair_items_image_background";
  DROP TYPE "public"."enum_gensek_blocks_hero_pair_items_shape";
  DROP TYPE "public"."enum_gensek_blocks_hero_pair_hide_on";
  DROP TYPE "public"."enum_gensek_blocks_hero_pair_align";
  DROP TYPE "public"."enum_gensek_blocks_hero_hide_on";
  DROP TYPE "public"."enum_gensek_blocks_hero_variant";
  DROP TYPE "public"."enum_gensek_blocks_hero_heading_level";
  DROP TYPE "public"."enum_gensek_blocks_cards_cards_image_background";
  DROP TYPE "public"."enum_gensek_blocks_cards_gallery_background";
  DROP TYPE "public"."enum_gensek_blocks_cards_hide_on";
  DROP TYPE "public"."enum_gensek_blocks_cards_variant";
  DROP TYPE "public"."enum_gensek_blocks_cards_heading_level";
  DROP TYPE "public"."enum_gensek_blocks_cards_subheading_level";
  DROP TYPE "public"."enum_gensek_blocks_tiles_tiles_image_background";
  DROP TYPE "public"."enum_gensek_blocks_tiles_hide_on";
  DROP TYPE "public"."enum_gensek_blocks_tiles_heading_level";
  DROP TYPE "public"."enum_gensek_blocks_tiles_subheading_level";
  DROP TYPE "public"."enum_gensek_blocks_band_hide_on";
  DROP TYPE "public"."enum_gensek_blocks_band_variant";
  DROP TYPE "public"."enum_gensek_blocks_band_heading_level";
  DROP TYPE "public"."enum_gensek_blocks_categories_items_image_background";
  DROP TYPE "public"."enum_gensek_blocks_categories_items_ratio";
  DROP TYPE "public"."enum_gensek_blocks_categories_items_pill";
  DROP TYPE "public"."enum_gensek_blocks_categories_hide_on";
  DROP TYPE "public"."enum_gensek_blocks_categories_heading_level";
  DROP TYPE "public"."enum_gensek_blocks_categories_subheading_level";
  DROP TYPE "public"."enum_gensek_blocks_logos_hide_on";
  DROP TYPE "public"."enum_gensek_blocks_cases_items_image_background";
  DROP TYPE "public"."enum_gensek_blocks_cases_items_size";
  DROP TYPE "public"."enum_gensek_blocks_cases_hide_on";
  DROP TYPE "public"."enum_gensek_blocks_cases_heading_level";
  DROP TYPE "public"."enum_gensek_blocks_quote_hide_on";
  DROP TYPE "public"."enum_gensek_blocks_case_hide_on";
  DROP TYPE "public"."enum_gensek_blocks_case_variant";
  DROP TYPE "public"."enum_gensek_blocks_case_image_background";
  DROP TYPE "public"."enum_gensek_blocks_case_list_items_image_background";
  DROP TYPE "public"."enum_gensek_blocks_case_list_hide_on";
  DROP TYPE "public"."enum_gensek_blocks_case_list_heading_level";
  DROP TYPE "public"."enum_gensek_blocks_features_hide_on";
  DROP TYPE "public"."enum_gensek_blocks_features_heading_level";
  DROP TYPE "public"."enum_gensek_blocks_features_subheading_level";
  DROP TYPE "public"."enum_gensek_blocks_product_groups_items_image_background";
  DROP TYPE "public"."enum_gensek_blocks_product_groups_hide_on";
  DROP TYPE "public"."enum_gensek_blocks_product_groups_heading_level";
  DROP TYPE "public"."enum_gensek_blocks_product_groups_subheading_level";
  DROP TYPE "public"."enum_gensek_blocks_products_items_image_background";
  DROP TYPE "public"."enum_gensek_blocks_products_hide_on";
  DROP TYPE "public"."enum_gensek_blocks_products_heading_level";
  DROP TYPE "public"."enum_gensek_blocks_products_subheading_level";
  DROP TYPE "public"."enum_gensek_blocks_split_hide_on";
  DROP TYPE "public"."enum_gensek_blocks_split_heading_level";
  DROP TYPE "public"."enum_gensek_blocks_values_hide_on";
  DROP TYPE "public"."enum_gensek_blocks_values_heading_level";
  DROP TYPE "public"."enum_gensek_blocks_values_subheading_level";
  DROP TYPE "public"."enum_gensek_blocks_team_members_photo_background";
  DROP TYPE "public"."enum_gensek_blocks_team_hide_on";
  DROP TYPE "public"."enum_gensek_blocks_team_heading_level";
  DROP TYPE "public"."enum_gensek_blocks_team_subheading_level";
  DROP TYPE "public"."enum_gensek_blocks_staff_hide_on";
  DROP TYPE "public"."enum_gensek_blocks_staff_heading_level";
  DROP TYPE "public"."enum_gensek_blocks_staff_subheading_level";
  DROP TYPE "public"."enum_gensek_blocks_info_gallery_background";
  DROP TYPE "public"."enum_gensek_blocks_info_hide_on";
  DROP TYPE "public"."enum_gensek_blocks_info_subheading_level";
  DROP TYPE "public"."enum_gensek_blocks_quote_form_channels_icon";
  DROP TYPE "public"."enum_gensek_blocks_quote_form_hide_on";
  DROP TYPE "public"."enum_gensek_blocks_quote_form_heading_level";
  DROP TYPE "public"."enum_gensek_blocks_locations_hide_on";
  DROP TYPE "public"."enum_gensek_blocks_locations_subheading_level";
  DROP TYPE "public"."enum_gensek_blocks_product_gallery_background";
  DROP TYPE "public"."enum_gensek_blocks_product_gallery_shape";
  DROP TYPE "public"."enum_gensek_blocks_product_hide_on";
  DROP TYPE "public"."enum_gensek_blocks_product_heading_level";
  DROP TYPE "public"."enum_gensek_blocks_faq_hide_on";
  DROP TYPE "public"."enum_gensek_blocks_faq_variant";
  DROP TYPE "public"."enum_gensek_blocks_faq_heading_level";
  DROP TYPE "public"."enum_gensek_blocks_faq_subheading_level";
  DROP TYPE "public"."enum_gensek_blocks_next_hide_on";
  DROP TYPE "public"."enum_gensek_blocks_next_variant";
  DROP TYPE "public"."enum_gensek_blocks_next_heading_level";
  DROP TYPE "public"."enum_gensek_blocks_carousel_items_image_background";
  DROP TYPE "public"."enum_gensek_blocks_carousel_hide_on";
  DROP TYPE "public"."enum_gensek_blocks_carousel_heading_level";
  DROP TYPE "public"."enum_gensek_blocks_carousel_subheading_level";
  DROP TYPE "public"."enum_gensek_status";
  DROP TYPE "public"."enum__gensek_v_blocks_hero_image_hide_on";
  DROP TYPE "public"."enum__gensek_v_blocks_hero_image_image_background";
  DROP TYPE "public"."enum__gensek_v_blocks_hero_swap_hide_on";
  DROP TYPE "public"."enum__gensek_v_blocks_hero_collage_images_background";
  DROP TYPE "public"."enum__gensek_v_blocks_hero_collage_hide_on";
  DROP TYPE "public"."enum__gensek_v_blocks_hero_pair_items_image_background";
  DROP TYPE "public"."enum__gensek_v_blocks_hero_pair_items_shape";
  DROP TYPE "public"."enum__gensek_v_blocks_hero_pair_hide_on";
  DROP TYPE "public"."enum__gensek_v_blocks_hero_pair_align";
  DROP TYPE "public"."enum__gensek_v_blocks_hero_hide_on";
  DROP TYPE "public"."enum__gensek_v_blocks_hero_variant";
  DROP TYPE "public"."enum__gensek_v_blocks_hero_heading_level";
  DROP TYPE "public"."enum__gensek_v_blocks_cards_cards_image_background";
  DROP TYPE "public"."enum__gensek_v_blocks_cards_gallery_background";
  DROP TYPE "public"."enum__gensek_v_blocks_cards_hide_on";
  DROP TYPE "public"."enum__gensek_v_blocks_cards_variant";
  DROP TYPE "public"."enum__gensek_v_blocks_cards_heading_level";
  DROP TYPE "public"."enum__gensek_v_blocks_cards_subheading_level";
  DROP TYPE "public"."enum__gensek_v_blocks_tiles_tiles_image_background";
  DROP TYPE "public"."enum__gensek_v_blocks_tiles_hide_on";
  DROP TYPE "public"."enum__gensek_v_blocks_tiles_heading_level";
  DROP TYPE "public"."enum__gensek_v_blocks_tiles_subheading_level";
  DROP TYPE "public"."enum__gensek_v_blocks_band_hide_on";
  DROP TYPE "public"."enum__gensek_v_blocks_band_variant";
  DROP TYPE "public"."enum__gensek_v_blocks_band_heading_level";
  DROP TYPE "public"."enum__gensek_v_blocks_categories_items_image_background";
  DROP TYPE "public"."enum__gensek_v_blocks_categories_items_ratio";
  DROP TYPE "public"."enum__gensek_v_blocks_categories_items_pill";
  DROP TYPE "public"."enum__gensek_v_blocks_categories_hide_on";
  DROP TYPE "public"."enum__gensek_v_blocks_categories_heading_level";
  DROP TYPE "public"."enum__gensek_v_blocks_categories_subheading_level";
  DROP TYPE "public"."enum__gensek_v_blocks_logos_hide_on";
  DROP TYPE "public"."enum__gensek_v_blocks_cases_items_image_background";
  DROP TYPE "public"."enum__gensek_v_blocks_cases_items_size";
  DROP TYPE "public"."enum__gensek_v_blocks_cases_hide_on";
  DROP TYPE "public"."enum__gensek_v_blocks_cases_heading_level";
  DROP TYPE "public"."enum__gensek_v_blocks_quote_hide_on";
  DROP TYPE "public"."enum__gensek_v_blocks_case_hide_on";
  DROP TYPE "public"."enum__gensek_v_blocks_case_variant";
  DROP TYPE "public"."enum__gensek_v_blocks_case_image_background";
  DROP TYPE "public"."enum__gensek_v_blocks_case_list_items_image_background";
  DROP TYPE "public"."enum__gensek_v_blocks_case_list_hide_on";
  DROP TYPE "public"."enum__gensek_v_blocks_case_list_heading_level";
  DROP TYPE "public"."enum__gensek_v_blocks_features_hide_on";
  DROP TYPE "public"."enum__gensek_v_blocks_features_heading_level";
  DROP TYPE "public"."enum__gensek_v_blocks_features_subheading_level";
  DROP TYPE "public"."enum__gensek_v_blocks_product_groups_items_image_background";
  DROP TYPE "public"."enum__gensek_v_blocks_product_groups_hide_on";
  DROP TYPE "public"."enum__gensek_v_blocks_product_groups_heading_level";
  DROP TYPE "public"."enum__gensek_v_blocks_product_groups_subheading_level";
  DROP TYPE "public"."enum__gensek_v_blocks_products_items_image_background";
  DROP TYPE "public"."enum__gensek_v_blocks_products_hide_on";
  DROP TYPE "public"."enum__gensek_v_blocks_products_heading_level";
  DROP TYPE "public"."enum__gensek_v_blocks_products_subheading_level";
  DROP TYPE "public"."enum__gensek_v_blocks_split_hide_on";
  DROP TYPE "public"."enum__gensek_v_blocks_split_heading_level";
  DROP TYPE "public"."enum__gensek_v_blocks_values_hide_on";
  DROP TYPE "public"."enum__gensek_v_blocks_values_heading_level";
  DROP TYPE "public"."enum__gensek_v_blocks_values_subheading_level";
  DROP TYPE "public"."enum__gensek_v_blocks_team_members_photo_background";
  DROP TYPE "public"."enum__gensek_v_blocks_team_hide_on";
  DROP TYPE "public"."enum__gensek_v_blocks_team_heading_level";
  DROP TYPE "public"."enum__gensek_v_blocks_team_subheading_level";
  DROP TYPE "public"."enum__gensek_v_blocks_staff_hide_on";
  DROP TYPE "public"."enum__gensek_v_blocks_staff_heading_level";
  DROP TYPE "public"."enum__gensek_v_blocks_staff_subheading_level";
  DROP TYPE "public"."enum__gensek_v_blocks_info_gallery_background";
  DROP TYPE "public"."enum__gensek_v_blocks_info_hide_on";
  DROP TYPE "public"."enum__gensek_v_blocks_info_subheading_level";
  DROP TYPE "public"."enum__gensek_v_blocks_quote_form_channels_icon";
  DROP TYPE "public"."enum__gensek_v_blocks_quote_form_hide_on";
  DROP TYPE "public"."enum__gensek_v_blocks_quote_form_heading_level";
  DROP TYPE "public"."enum__gensek_v_blocks_locations_hide_on";
  DROP TYPE "public"."enum__gensek_v_blocks_locations_subheading_level";
  DROP TYPE "public"."enum__gensek_v_blocks_product_gallery_background";
  DROP TYPE "public"."enum__gensek_v_blocks_product_gallery_shape";
  DROP TYPE "public"."enum__gensek_v_blocks_product_hide_on";
  DROP TYPE "public"."enum__gensek_v_blocks_product_heading_level";
  DROP TYPE "public"."enum__gensek_v_blocks_faq_hide_on";
  DROP TYPE "public"."enum__gensek_v_blocks_faq_variant";
  DROP TYPE "public"."enum__gensek_v_blocks_faq_heading_level";
  DROP TYPE "public"."enum__gensek_v_blocks_faq_subheading_level";
  DROP TYPE "public"."enum__gensek_v_blocks_next_hide_on";
  DROP TYPE "public"."enum__gensek_v_blocks_next_variant";
  DROP TYPE "public"."enum__gensek_v_blocks_next_heading_level";
  DROP TYPE "public"."enum__gensek_v_blocks_carousel_items_image_background";
  DROP TYPE "public"."enum__gensek_v_blocks_carousel_hide_on";
  DROP TYPE "public"."enum__gensek_v_blocks_carousel_heading_level";
  DROP TYPE "public"."enum__gensek_v_blocks_carousel_subheading_level";
  DROP TYPE "public"."enum__gensek_v_version_status";
  DROP TYPE "public"."enum_skabeloner_blocks_hero_image_hide_on";
  DROP TYPE "public"."enum_skabeloner_blocks_hero_image_image_background";
  DROP TYPE "public"."enum_skabeloner_blocks_hero_swap_hide_on";
  DROP TYPE "public"."enum_skabeloner_blocks_hero_collage_images_background";
  DROP TYPE "public"."enum_skabeloner_blocks_hero_collage_hide_on";
  DROP TYPE "public"."enum_skabeloner_blocks_hero_pair_items_image_background";
  DROP TYPE "public"."enum_skabeloner_blocks_hero_pair_items_shape";
  DROP TYPE "public"."enum_skabeloner_blocks_hero_pair_hide_on";
  DROP TYPE "public"."enum_skabeloner_blocks_hero_pair_align";
  DROP TYPE "public"."enum_skabeloner_blocks_hero_hide_on";
  DROP TYPE "public"."enum_skabeloner_blocks_hero_variant";
  DROP TYPE "public"."enum_skabeloner_blocks_hero_heading_level";
  DROP TYPE "public"."enum_skabeloner_blocks_cards_cards_image_background";
  DROP TYPE "public"."enum_skabeloner_blocks_cards_gallery_background";
  DROP TYPE "public"."enum_skabeloner_blocks_cards_hide_on";
  DROP TYPE "public"."enum_skabeloner_blocks_cards_variant";
  DROP TYPE "public"."enum_skabeloner_blocks_cards_heading_level";
  DROP TYPE "public"."enum_skabeloner_blocks_cards_subheading_level";
  DROP TYPE "public"."enum_skabeloner_blocks_tiles_tiles_image_background";
  DROP TYPE "public"."enum_skabeloner_blocks_tiles_hide_on";
  DROP TYPE "public"."enum_skabeloner_blocks_tiles_heading_level";
  DROP TYPE "public"."enum_skabeloner_blocks_tiles_subheading_level";
  DROP TYPE "public"."enum_skabeloner_blocks_band_hide_on";
  DROP TYPE "public"."enum_skabeloner_blocks_band_variant";
  DROP TYPE "public"."enum_skabeloner_blocks_band_heading_level";
  DROP TYPE "public"."enum_skabeloner_blocks_categories_items_image_background";
  DROP TYPE "public"."enum_skabeloner_blocks_categories_items_ratio";
  DROP TYPE "public"."enum_skabeloner_blocks_categories_items_pill";
  DROP TYPE "public"."enum_skabeloner_blocks_categories_hide_on";
  DROP TYPE "public"."enum_skabeloner_blocks_categories_heading_level";
  DROP TYPE "public"."enum_skabeloner_blocks_categories_subheading_level";
  DROP TYPE "public"."enum_skabeloner_blocks_logos_hide_on";
  DROP TYPE "public"."enum_skabeloner_blocks_cases_items_image_background";
  DROP TYPE "public"."enum_skabeloner_blocks_cases_items_size";
  DROP TYPE "public"."enum_skabeloner_blocks_cases_hide_on";
  DROP TYPE "public"."enum_skabeloner_blocks_cases_heading_level";
  DROP TYPE "public"."enum_skabeloner_blocks_quote_hide_on";
  DROP TYPE "public"."enum_skabeloner_blocks_case_hide_on";
  DROP TYPE "public"."enum_skabeloner_blocks_case_variant";
  DROP TYPE "public"."enum_skabeloner_blocks_case_image_background";
  DROP TYPE "public"."enum_skabeloner_blocks_case_list_items_image_background";
  DROP TYPE "public"."enum_skabeloner_blocks_case_list_hide_on";
  DROP TYPE "public"."enum_skabeloner_blocks_case_list_heading_level";
  DROP TYPE "public"."enum_skabeloner_blocks_features_hide_on";
  DROP TYPE "public"."enum_skabeloner_blocks_features_heading_level";
  DROP TYPE "public"."enum_skabeloner_blocks_features_subheading_level";
  DROP TYPE "public"."enum_skabeloner_blocks_product_groups_items_image_background";
  DROP TYPE "public"."enum_skabeloner_blocks_product_groups_hide_on";
  DROP TYPE "public"."enum_skabeloner_blocks_product_groups_heading_level";
  DROP TYPE "public"."enum_skabeloner_blocks_product_groups_subheading_level";
  DROP TYPE "public"."enum_skabeloner_blocks_products_items_image_background";
  DROP TYPE "public"."enum_skabeloner_blocks_products_hide_on";
  DROP TYPE "public"."enum_skabeloner_blocks_products_heading_level";
  DROP TYPE "public"."enum_skabeloner_blocks_products_subheading_level";
  DROP TYPE "public"."enum_skabeloner_blocks_split_hide_on";
  DROP TYPE "public"."enum_skabeloner_blocks_split_heading_level";
  DROP TYPE "public"."enum_skabeloner_blocks_values_hide_on";
  DROP TYPE "public"."enum_skabeloner_blocks_values_heading_level";
  DROP TYPE "public"."enum_skabeloner_blocks_values_subheading_level";
  DROP TYPE "public"."enum_skabeloner_blocks_team_members_photo_background";
  DROP TYPE "public"."enum_skabeloner_blocks_team_hide_on";
  DROP TYPE "public"."enum_skabeloner_blocks_team_heading_level";
  DROP TYPE "public"."enum_skabeloner_blocks_team_subheading_level";
  DROP TYPE "public"."enum_skabeloner_blocks_staff_hide_on";
  DROP TYPE "public"."enum_skabeloner_blocks_staff_heading_level";
  DROP TYPE "public"."enum_skabeloner_blocks_staff_subheading_level";
  DROP TYPE "public"."enum_skabeloner_blocks_info_gallery_background";
  DROP TYPE "public"."enum_skabeloner_blocks_info_hide_on";
  DROP TYPE "public"."enum_skabeloner_blocks_info_subheading_level";
  DROP TYPE "public"."enum_skabeloner_blocks_quote_form_channels_icon";
  DROP TYPE "public"."enum_skabeloner_blocks_quote_form_hide_on";
  DROP TYPE "public"."enum_skabeloner_blocks_quote_form_heading_level";
  DROP TYPE "public"."enum_skabeloner_blocks_locations_hide_on";
  DROP TYPE "public"."enum_skabeloner_blocks_locations_subheading_level";
  DROP TYPE "public"."enum_skabeloner_blocks_product_gallery_background";
  DROP TYPE "public"."enum_skabeloner_blocks_product_gallery_shape";
  DROP TYPE "public"."enum_skabeloner_blocks_product_hide_on";
  DROP TYPE "public"."enum_skabeloner_blocks_product_heading_level";
  DROP TYPE "public"."enum_skabeloner_blocks_faq_hide_on";
  DROP TYPE "public"."enum_skabeloner_blocks_faq_variant";
  DROP TYPE "public"."enum_skabeloner_blocks_faq_heading_level";
  DROP TYPE "public"."enum_skabeloner_blocks_faq_subheading_level";
  DROP TYPE "public"."enum_skabeloner_blocks_next_hide_on";
  DROP TYPE "public"."enum_skabeloner_blocks_next_variant";
  DROP TYPE "public"."enum_skabeloner_blocks_next_heading_level";
  DROP TYPE "public"."enum_skabeloner_blocks_carousel_items_image_background";
  DROP TYPE "public"."enum_skabeloner_blocks_carousel_hide_on";
  DROP TYPE "public"."enum_skabeloner_blocks_carousel_heading_level";
  DROP TYPE "public"."enum_skabeloner_blocks_carousel_subheading_level";
  DROP TYPE "public"."enum_skabeloner_status";
  DROP TYPE "public"."enum__skabeloner_v_blocks_hero_image_hide_on";
  DROP TYPE "public"."enum__skabeloner_v_blocks_hero_image_image_background";
  DROP TYPE "public"."enum__skabeloner_v_blocks_hero_swap_hide_on";
  DROP TYPE "public"."enum__skabeloner_v_blocks_hero_collage_images_background";
  DROP TYPE "public"."enum__skabeloner_v_blocks_hero_collage_hide_on";
  DROP TYPE "public"."enum__skabeloner_v_blocks_hero_pair_items_image_background";
  DROP TYPE "public"."enum__skabeloner_v_blocks_hero_pair_items_shape";
  DROP TYPE "public"."enum__skabeloner_v_blocks_hero_pair_hide_on";
  DROP TYPE "public"."enum__skabeloner_v_blocks_hero_pair_align";
  DROP TYPE "public"."enum__skabeloner_v_blocks_hero_hide_on";
  DROP TYPE "public"."enum__skabeloner_v_blocks_hero_variant";
  DROP TYPE "public"."enum__skabeloner_v_blocks_hero_heading_level";
  DROP TYPE "public"."enum__skabeloner_v_blocks_cards_cards_image_background";
  DROP TYPE "public"."enum__skabeloner_v_blocks_cards_gallery_background";
  DROP TYPE "public"."enum__skabeloner_v_blocks_cards_hide_on";
  DROP TYPE "public"."enum__skabeloner_v_blocks_cards_variant";
  DROP TYPE "public"."enum__skabeloner_v_blocks_cards_heading_level";
  DROP TYPE "public"."enum__skabeloner_v_blocks_cards_subheading_level";
  DROP TYPE "public"."enum__skabeloner_v_blocks_tiles_tiles_image_background";
  DROP TYPE "public"."enum__skabeloner_v_blocks_tiles_hide_on";
  DROP TYPE "public"."enum__skabeloner_v_blocks_tiles_heading_level";
  DROP TYPE "public"."enum__skabeloner_v_blocks_tiles_subheading_level";
  DROP TYPE "public"."enum__skabeloner_v_blocks_band_hide_on";
  DROP TYPE "public"."enum__skabeloner_v_blocks_band_variant";
  DROP TYPE "public"."enum__skabeloner_v_blocks_band_heading_level";
  DROP TYPE "public"."enum__skabeloner_v_blocks_categories_items_image_background";
  DROP TYPE "public"."enum__skabeloner_v_blocks_categories_items_ratio";
  DROP TYPE "public"."enum__skabeloner_v_blocks_categories_items_pill";
  DROP TYPE "public"."enum__skabeloner_v_blocks_categories_hide_on";
  DROP TYPE "public"."enum__skabeloner_v_blocks_categories_heading_level";
  DROP TYPE "public"."enum__skabeloner_v_blocks_categories_subheading_level";
  DROP TYPE "public"."enum__skabeloner_v_blocks_logos_hide_on";
  DROP TYPE "public"."enum__skabeloner_v_blocks_cases_items_image_background";
  DROP TYPE "public"."enum__skabeloner_v_blocks_cases_items_size";
  DROP TYPE "public"."enum__skabeloner_v_blocks_cases_hide_on";
  DROP TYPE "public"."enum__skabeloner_v_blocks_cases_heading_level";
  DROP TYPE "public"."enum__skabeloner_v_blocks_quote_hide_on";
  DROP TYPE "public"."enum__skabeloner_v_blocks_case_hide_on";
  DROP TYPE "public"."enum__skabeloner_v_blocks_case_variant";
  DROP TYPE "public"."enum__skabeloner_v_blocks_case_image_background";
  DROP TYPE "public"."enum__skabeloner_v_blocks_case_list_items_image_background";
  DROP TYPE "public"."enum__skabeloner_v_blocks_case_list_hide_on";
  DROP TYPE "public"."enum__skabeloner_v_blocks_case_list_heading_level";
  DROP TYPE "public"."enum__skabeloner_v_blocks_features_hide_on";
  DROP TYPE "public"."enum__skabeloner_v_blocks_features_heading_level";
  DROP TYPE "public"."enum__skabeloner_v_blocks_features_subheading_level";
  DROP TYPE "public"."enum__skabeloner_v_blocks_product_groups_items_image_background";
  DROP TYPE "public"."enum__skabeloner_v_blocks_product_groups_hide_on";
  DROP TYPE "public"."enum__skabeloner_v_blocks_product_groups_heading_level";
  DROP TYPE "public"."enum__skabeloner_v_blocks_product_groups_subheading_level";
  DROP TYPE "public"."enum__skabeloner_v_blocks_products_items_image_background";
  DROP TYPE "public"."enum__skabeloner_v_blocks_products_hide_on";
  DROP TYPE "public"."enum__skabeloner_v_blocks_products_heading_level";
  DROP TYPE "public"."enum__skabeloner_v_blocks_products_subheading_level";
  DROP TYPE "public"."enum__skabeloner_v_blocks_split_hide_on";
  DROP TYPE "public"."enum__skabeloner_v_blocks_split_heading_level";
  DROP TYPE "public"."enum__skabeloner_v_blocks_values_hide_on";
  DROP TYPE "public"."enum__skabeloner_v_blocks_values_heading_level";
  DROP TYPE "public"."enum__skabeloner_v_blocks_values_subheading_level";
  DROP TYPE "public"."enum__skabeloner_v_blocks_team_members_photo_background";
  DROP TYPE "public"."enum__skabeloner_v_blocks_team_hide_on";
  DROP TYPE "public"."enum__skabeloner_v_blocks_team_heading_level";
  DROP TYPE "public"."enum__skabeloner_v_blocks_team_subheading_level";
  DROP TYPE "public"."enum__skabeloner_v_blocks_staff_hide_on";
  DROP TYPE "public"."enum__skabeloner_v_blocks_staff_heading_level";
  DROP TYPE "public"."enum__skabeloner_v_blocks_staff_subheading_level";
  DROP TYPE "public"."enum__skabeloner_v_blocks_info_gallery_background";
  DROP TYPE "public"."enum__skabeloner_v_blocks_info_hide_on";
  DROP TYPE "public"."enum__skabeloner_v_blocks_info_subheading_level";
  DROP TYPE "public"."enum__skabeloner_v_blocks_quote_form_channels_icon";
  DROP TYPE "public"."enum__skabeloner_v_blocks_quote_form_hide_on";
  DROP TYPE "public"."enum__skabeloner_v_blocks_quote_form_heading_level";
  DROP TYPE "public"."enum__skabeloner_v_blocks_locations_hide_on";
  DROP TYPE "public"."enum__skabeloner_v_blocks_locations_subheading_level";
  DROP TYPE "public"."enum__skabeloner_v_blocks_product_gallery_background";
  DROP TYPE "public"."enum__skabeloner_v_blocks_product_gallery_shape";
  DROP TYPE "public"."enum__skabeloner_v_blocks_product_hide_on";
  DROP TYPE "public"."enum__skabeloner_v_blocks_product_heading_level";
  DROP TYPE "public"."enum__skabeloner_v_blocks_faq_hide_on";
  DROP TYPE "public"."enum__skabeloner_v_blocks_faq_variant";
  DROP TYPE "public"."enum__skabeloner_v_blocks_faq_heading_level";
  DROP TYPE "public"."enum__skabeloner_v_blocks_faq_subheading_level";
  DROP TYPE "public"."enum__skabeloner_v_blocks_next_hide_on";
  DROP TYPE "public"."enum__skabeloner_v_blocks_next_variant";
  DROP TYPE "public"."enum__skabeloner_v_blocks_next_heading_level";
  DROP TYPE "public"."enum__skabeloner_v_blocks_carousel_items_image_background";
  DROP TYPE "public"."enum__skabeloner_v_blocks_carousel_hide_on";
  DROP TYPE "public"."enum__skabeloner_v_blocks_carousel_heading_level";
  DROP TYPE "public"."enum__skabeloner_v_blocks_carousel_subheading_level";
  DROP TYPE "public"."enum__skabeloner_v_version_status";
  DROP TYPE "public"."enum_cases_image_background";`)
}
