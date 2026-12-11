import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_sider_blocks_product_variant" ADD VALUE 'detaljer';
  ALTER TYPE "public"."enum__sider_v_blocks_product_variant" ADD VALUE 'detaljer';
  ALTER TYPE "public"."enum_gensek_blocks_product_variant" ADD VALUE 'detaljer';
  ALTER TYPE "public"."enum__gensek_v_blocks_product_variant" ADD VALUE 'detaljer';
  ALTER TYPE "public"."enum_skabeloner_blocks_product_variant" ADD VALUE 'detaljer';
  ALTER TYPE "public"."enum__skabeloner_v_blocks_product_variant" ADD VALUE 'detaljer';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "sider_blocks_product" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "sider_blocks_product" ALTER COLUMN "variant" SET DEFAULT 'standard'::text;
  DROP TYPE "public"."enum_sider_blocks_product_variant";
  CREATE TYPE "public"."enum_sider_blocks_product_variant" AS ENUM('standard', 'klassisk');
  ALTER TABLE "sider_blocks_product" ALTER COLUMN "variant" SET DEFAULT 'standard'::"public"."enum_sider_blocks_product_variant";
  ALTER TABLE "sider_blocks_product" ALTER COLUMN "variant" SET DATA TYPE "public"."enum_sider_blocks_product_variant" USING "variant"::"public"."enum_sider_blocks_product_variant";
  ALTER TABLE "_sider_v_blocks_product" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "_sider_v_blocks_product" ALTER COLUMN "variant" SET DEFAULT 'standard'::text;
  DROP TYPE "public"."enum__sider_v_blocks_product_variant";
  CREATE TYPE "public"."enum__sider_v_blocks_product_variant" AS ENUM('standard', 'klassisk');
  ALTER TABLE "_sider_v_blocks_product" ALTER COLUMN "variant" SET DEFAULT 'standard'::"public"."enum__sider_v_blocks_product_variant";
  ALTER TABLE "_sider_v_blocks_product" ALTER COLUMN "variant" SET DATA TYPE "public"."enum__sider_v_blocks_product_variant" USING "variant"::"public"."enum__sider_v_blocks_product_variant";
  ALTER TABLE "gensek_blocks_product" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "gensek_blocks_product" ALTER COLUMN "variant" SET DEFAULT 'standard'::text;
  DROP TYPE "public"."enum_gensek_blocks_product_variant";
  CREATE TYPE "public"."enum_gensek_blocks_product_variant" AS ENUM('standard', 'klassisk');
  ALTER TABLE "gensek_blocks_product" ALTER COLUMN "variant" SET DEFAULT 'standard'::"public"."enum_gensek_blocks_product_variant";
  ALTER TABLE "gensek_blocks_product" ALTER COLUMN "variant" SET DATA TYPE "public"."enum_gensek_blocks_product_variant" USING "variant"::"public"."enum_gensek_blocks_product_variant";
  ALTER TABLE "_gensek_v_blocks_product" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "_gensek_v_blocks_product" ALTER COLUMN "variant" SET DEFAULT 'standard'::text;
  DROP TYPE "public"."enum__gensek_v_blocks_product_variant";
  CREATE TYPE "public"."enum__gensek_v_blocks_product_variant" AS ENUM('standard', 'klassisk');
  ALTER TABLE "_gensek_v_blocks_product" ALTER COLUMN "variant" SET DEFAULT 'standard'::"public"."enum__gensek_v_blocks_product_variant";
  ALTER TABLE "_gensek_v_blocks_product" ALTER COLUMN "variant" SET DATA TYPE "public"."enum__gensek_v_blocks_product_variant" USING "variant"::"public"."enum__gensek_v_blocks_product_variant";
  ALTER TABLE "skabeloner_blocks_product" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "skabeloner_blocks_product" ALTER COLUMN "variant" SET DEFAULT 'standard'::text;
  DROP TYPE "public"."enum_skabeloner_blocks_product_variant";
  CREATE TYPE "public"."enum_skabeloner_blocks_product_variant" AS ENUM('standard', 'klassisk');
  ALTER TABLE "skabeloner_blocks_product" ALTER COLUMN "variant" SET DEFAULT 'standard'::"public"."enum_skabeloner_blocks_product_variant";
  ALTER TABLE "skabeloner_blocks_product" ALTER COLUMN "variant" SET DATA TYPE "public"."enum_skabeloner_blocks_product_variant" USING "variant"::"public"."enum_skabeloner_blocks_product_variant";
  ALTER TABLE "_skabeloner_v_blocks_product" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "_skabeloner_v_blocks_product" ALTER COLUMN "variant" SET DEFAULT 'standard'::text;
  DROP TYPE "public"."enum__skabeloner_v_blocks_product_variant";
  CREATE TYPE "public"."enum__skabeloner_v_blocks_product_variant" AS ENUM('standard', 'klassisk');
  ALTER TABLE "_skabeloner_v_blocks_product" ALTER COLUMN "variant" SET DEFAULT 'standard'::"public"."enum__skabeloner_v_blocks_product_variant";
  ALTER TABLE "_skabeloner_v_blocks_product" ALTER COLUMN "variant" SET DATA TYPE "public"."enum__skabeloner_v_blocks_product_variant" USING "variant"::"public"."enum__skabeloner_v_blocks_product_variant";`)
}
