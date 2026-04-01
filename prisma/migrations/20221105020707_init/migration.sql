/*
  Warnings:

  - You are about to drop the column `bill_id` on the `Monthly` table. All the data in the column will be lost.
  - You are about to drop the column `bill_id` on the `Payment` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[monthly_id]` on the table `Bill` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[payment_id]` on the table `Bill` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[id]` on the table `Monthly` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `payment_id` to the `Bill` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Monthly" DROP CONSTRAINT "Monthly_bill_id_fkey";

-- DropForeignKey
ALTER TABLE "Payment" DROP CONSTRAINT "Payment_bill_id_fkey";

-- DropIndex
DROP INDEX "Monthly_bill_id_key";

-- DropIndex
DROP INDEX "Payment_bill_id_key";

-- AlterTable
ALTER TABLE "Bill" ADD COLUMN     "monthly_id" INTEGER,
ADD COLUMN     "payment_id" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "Monthly" DROP COLUMN "bill_id",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "Monthly_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "Payment" DROP COLUMN "bill_id";

-- CreateIndex
CREATE UNIQUE INDEX "Bill_monthly_id_key" ON "Bill"("monthly_id");

-- CreateIndex
CREATE UNIQUE INDEX "Bill_payment_id_key" ON "Bill"("payment_id");

-- CreateIndex
CREATE UNIQUE INDEX "Monthly_id_key" ON "Monthly"("id");

-- AddForeignKey
ALTER TABLE "Bill" ADD CONSTRAINT "Bill_monthly_id_fkey" FOREIGN KEY ("monthly_id") REFERENCES "Monthly"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Bill" ADD CONSTRAINT "Bill_payment_id_fkey" FOREIGN KEY ("payment_id") REFERENCES "Payment"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
