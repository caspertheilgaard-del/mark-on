import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_medier_ai" AS ENUM('nej', 'lavet', 'aendret');
  ALTER TABLE "medier" ADD COLUMN "ai" "enum_medier_ai" DEFAULT 'nej';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "medier" DROP COLUMN "ai";
  DROP TYPE "public"."enum_medier_ai";`)
}
