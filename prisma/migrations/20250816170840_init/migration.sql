/*
  Warnings:

  - The values [MAIN_DPS,FLEX_DPS,MAIN_SUPPORT,FLEX_SUPPORT] on the enum `OWRole` will be removed. If these variants are still used in the database, this will fail.
  - A unique constraint covering the columns `[key]` on the table `Hero` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `key` to the `Hero` table without a default value. This is not possible if the table is not empty.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "public"."OWRole_new" AS ENUM ('TANK', 'DPS', 'SUPPORT');
ALTER TABLE "public"."Hero" ALTER COLUMN "role" TYPE "public"."OWRole_new" USING ("role"::text::"public"."OWRole_new");
ALTER TABLE "public"."SetupHero" ALTER COLUMN "role" TYPE "public"."OWRole_new" USING ("role"::text::"public"."OWRole_new");
ALTER TYPE "public"."OWRole" RENAME TO "OWRole_old";
ALTER TYPE "public"."OWRole_new" RENAME TO "OWRole";
DROP TYPE "public"."OWRole_old";
COMMIT;

-- AlterTable
ALTER TABLE "public"."Hero" ADD COLUMN     "key" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Hero_key_key" ON "public"."Hero"("key");
