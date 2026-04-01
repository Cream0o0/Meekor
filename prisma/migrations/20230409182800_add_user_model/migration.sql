/*
  Warnings:

  - You are about to drop the column `users` on the `Group` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Debt" ADD COLUMN     "slip" TEXT NOT NULL DEFAULT '';

-- AlterTable
ALTER TABLE "Group" DROP COLUMN "users";

-- CreateTable
CREATE TABLE "User" (
    "user_id" TEXT NOT NULL,
    "display_name" TEXT NOT NULL,
    "picture_url" TEXT NOT NULL DEFAULT '',
    "groupId" TEXT,

    CONSTRAINT "User_pkey" PRIMARY KEY ("user_id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_user_id_key" ON "User"("user_id");

-- AddForeignKey
ALTER TABLE "User" ADD CONSTRAINT "User_groupId_fkey" FOREIGN KEY ("groupId") REFERENCES "Group"("id") ON DELETE SET NULL ON UPDATE CASCADE;
