/*
  Warnings:

  - The `id` column on the `userInfo` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "userInfo" DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "userInfo_pkey" PRIMARY KEY ("id");
