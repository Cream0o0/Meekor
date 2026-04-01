/*
  Warnings:

  - You are about to drop the column `payment_id` on the `Bill` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[bill_id]` on the table `Payment` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `bill_id` to the `Payment` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Bill" DROP CONSTRAINT "Bill_payment_id_fkey";

-- DropIndex
DROP INDEX "Bill_payment_id_key";

-- AlterTable
ALTER TABLE "Bill" DROP COLUMN "payment_id";

-- AlterTable
ALTER TABLE "Payment" ADD COLUMN     "bill_id" INTEGER NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Payment_bill_id_key" ON "Payment"("bill_id");

-- AddForeignKey
ALTER TABLE "Payment" ADD CONSTRAINT "Payment_bill_id_fkey" FOREIGN KEY ("bill_id") REFERENCES "Bill"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
