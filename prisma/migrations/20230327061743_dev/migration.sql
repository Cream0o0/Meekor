/*
  Warnings:

  - Made the column `bank_info` on table `Payment` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Payment" ALTER COLUMN "bank_info" SET NOT NULL;
