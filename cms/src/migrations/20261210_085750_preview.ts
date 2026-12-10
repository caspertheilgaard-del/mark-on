import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_users_rolle" ADD VALUE 'preview';
  CREATE TABLE "preview_status" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"sidst_kaldt" timestamp(3) with time zone,
  	"venter" boolean DEFAULT false,
  	"grund" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "users" ADD COLUMN "enable_a_p_i_key" boolean;
  ALTER TABLE "users" ADD COLUMN "api_key" varchar;
  ALTER TABLE "users" ADD COLUMN "api_key_index" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "preview_status" CASCADE;
  ALTER TABLE "users" ALTER COLUMN "rolle" SET DATA TYPE text;
  DELETE FROM "users" WHERE "rolle" = 'preview';
  ALTER TABLE "users" ALTER COLUMN "rolle" SET DEFAULT 'redaktoer'::text;
  DROP TYPE "public"."enum_users_rolle";
  CREATE TYPE "public"."enum_users_rolle" AS ENUM('admin', 'redaktoer');
  ALTER TABLE "users" ALTER COLUMN "rolle" SET DEFAULT 'redaktoer'::"public"."enum_users_rolle";
  ALTER TABLE "users" ALTER COLUMN "rolle" SET DATA TYPE "public"."enum_users_rolle" USING "rolle"::"public"."enum_users_rolle";
  ALTER TABLE "users" DROP COLUMN "enable_a_p_i_key";
  ALTER TABLE "users" DROP COLUMN "api_key";
  ALTER TABLE "users" DROP COLUMN "api_key_index";`)
}
