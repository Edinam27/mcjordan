/*
  Verify Neon DB contents via Prisma and information_schema
  Run: node scripts/verify-neon.js
*/

const path = require('path');
const dotenv = require('dotenv');
const { PrismaClient } = require('@prisma/client');

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const prisma = new PrismaClient();

async function main() {
  console.log('DATABASE_URL:', process.env.DATABASE_URL?.replace(/:[^:@/]+@/, ':[REDACTED]@'));

  const [dbInfo] = await prisma.$queryRawUnsafe(
    "SELECT current_database() as db, current_schema() as schema, current_user as user"
  );
  console.log('Connection info:', dbInfo);

  const [searchPathRow] = await prisma.$queryRawUnsafe('SHOW search_path');
  console.log('search_path:', searchPathRow.search_path || searchPathRow["search_path"]);

  const tables = await prisma.$queryRawUnsafe(`
    SELECT table_schema, table_name
    FROM information_schema.tables
    WHERE table_schema NOT IN ('pg_catalog', 'information_schema')
    ORDER BY table_schema, table_name;
  `);
  console.log('User tables:', tables);

  const counts = {};
  try { counts.Product = await prisma.product.count(); } catch (e) { counts.Product = `ERR: ${e.message}`; }
  try { counts.ProductImage = await prisma.productImage.count(); } catch (e) { counts.ProductImage = `ERR: ${e.message}`; }
  try { counts.Order = await prisma.order.count(); } catch (e) { counts.Order = `ERR: ${e.message}`; }
  try { counts.OrderItem = await prisma.orderItem.count(); } catch (e) { counts.OrderItem = `ERR: ${e.message}`; }
  try { counts.InstallmentApplication = await prisma.installmentApplication.count(); } catch (e) { counts.InstallmentApplication = `ERR: ${e.message}`; }
  try { counts.Admin = await prisma.admin.count(); } catch (e) { counts.Admin = `ERR: ${e.message}`; }

  console.log('Row counts per model:', counts);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
