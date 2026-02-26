/*
  Migration script: SQLite (prisma/dev.db) -> Neon Postgres (DATABASE_URL)
  - Reads all rows from SQLite tables using better-sqlite3
  - Depopulates Neon tables (deleteMany in FK-safe order)
  - Inserts data into Neon in FK-safe order using Prisma createMany

  Run: node scripts/migrate-sqlite-to-neon.js
*/

const path = require('path');
const Database = require('better-sqlite3');
const { PrismaClient } = require('@prisma/client');
const dotenv = require('dotenv');
const { execSync } = require('child_process');

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const prisma = new PrismaClient();

const ROOT = path.join(__dirname, '..');
const SQLITE_PATH = path.join(ROOT, 'prisma', 'dev.db');

async function ensureSchema() {
  console.log('Ensuring Neon schema matches prisma/schema.prisma (db push)...');
  const attempts = Number(process.env.PRISMA_PUSH_RETRIES || 5);
  const delayMs = Number(process.env.PRISMA_PUSH_DELAY_MS || 5000);
  for (let i = 1; i <= attempts; i++) {
    try {
      execSync('npx prisma db push --skip-generate', { stdio: 'inherit', cwd: ROOT });
      return;
    } catch (e) {
      if (i === attempts) {
        console.error('Prisma db push failed. Aborting migration.');
        throw e;
      }
      console.warn(`prisma db push failed (attempt ${i}/${attempts}). Retrying in ${delayMs}ms...`);
      await new Promise((res) => setTimeout(res, delayMs));
    }
  }
}

function tableExists(db, name) {
  const stmt = db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name = ?");
  const row = stmt.get(name);
  return !!row;
}

function readAll(db, name) {
  const rows = db.prepare(`SELECT * FROM "${name}"`).all();
  return rows;
}

function chunk(arr, size) {
  const res = [];
  for (let i = 0; i < arr.length; i += size) res.push(arr.slice(i, i + size));
  return res;
}

function coerceNumber(v) {
  if (v === null || v === undefined || v === '' || v === 'null') return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

function coerceBoolean(v) {
  if (v === null || v === undefined) return null;
  if (typeof v === 'boolean') return v;
  if (typeof v === 'number') return v !== 0;
  if (typeof v === 'string') {
    const s = v.toLowerCase();
    if (s === 'true') return true;
    if (s === 'false') return false;
    if (s === '1') return true;
    if (s === '0') return false;
  }
  return Boolean(v);
}

function coerceDate(v) {
  if (v === null || v === undefined || v === '') return null;
  const d = new Date(v);
  return isNaN(d.getTime()) ? null : d;
}

(async () => {
  console.log('Opening SQLite db at', SQLITE_PATH);
  const db = new Database(SQLITE_PATH, { readonly: true });

  const tableNames = [
    'Product',
    'ProductImage',
    'Order',
    'OrderItem',
    'InstallmentApplication',
    'Admin',
  ];

  const available = tableNames.filter((t) => tableExists(db, t));
  console.log('Found tables in SQLite:', available.join(', ') || '(none)');

  // Read datasets (if a table is missing, treat as empty)
  const products = available.includes('Product') ? readAll(db, 'Product') : [];
  const productImages = available.includes('ProductImage') ? readAll(db, 'ProductImage') : [];
  const orders = available.includes('Order') ? readAll(db, 'Order') : [];
  const orderItems = available.includes('OrderItem') ? readAll(db, 'OrderItem') : [];
  const apps = available.includes('InstallmentApplication') ? readAll(db, 'InstallmentApplication') : [];
  const admins = available.includes('Admin') ? readAll(db, 'Admin') : [];

  console.log('SQLite counts:', {
    products: products.length,
    productImages: productImages.length,
    orders: orders.length,
    orderItems: orderItems.length,
    installmentApplications: apps.length,
    admins: admins.length,
  });

  // Transform rows per model to match Prisma types
  const xProducts = products.map((r) => ({
    id: r.id,
    name: r.name,
    model: r.model,
    storage: r.storage,
    color: r.color,
    condition: r.condition,
    priceFull: coerceNumber(r.priceFull),
    stock: r.stock == null ? 0 : Number(r.stock),
    priceDown40: coerceNumber(r.priceDown40),
    priceWeekly40: coerceNumber(r.priceWeekly40),
    priceMonthly40: coerceNumber(r.priceMonthly40),
    priceDown60: coerceNumber(r.priceDown60),
    priceWeekly60: coerceNumber(r.priceWeekly60),
    priceMonthly60: coerceNumber(r.priceMonthly60),
    createdAt: coerceDate(r.createdAt) || undefined,
    updatedAt: coerceDate(r.updatedAt) || undefined,
  }));

  const xOrders = orders.map((r) => ({
    id: r.id,
    customerName: r.customerName,
    customerEmail: r.customerEmail,
    customerPhone: r.customerPhone,
    address: r.address,
    amount: coerceNumber(r.amount) ?? 0,
    status: r.status,
    paymentRef: r.paymentRef ?? null,
    paymentType: r.paymentType || 'FULL',
    initialPayment: coerceNumber(r.initialPayment) ?? 0,
    remainingBalance: coerceNumber(r.remainingBalance) ?? 0,
    createdAt: coerceDate(r.createdAt) || undefined,
    updatedAt: coerceDate(r.updatedAt) || undefined,
  }));

  const xOrderItems = orderItems.map((r) => ({
    id: r.id,
    orderId: r.orderId,
    productId: r.productId,
    quantity: r.quantity == null ? 1 : Number(r.quantity),
    price: coerceNumber(r.price) ?? 0,
  }));

  const xProductImages = productImages.map((r) => ({
    id: r.id,
    url: r.url,
    productId: r.productId,
  }));

  const xApps = apps.map((r) => ({
    id: r.id,
    customerName: r.customerName,
    customerEmail: r.customerEmail,
    customerPhone: r.customerPhone,
    address: r.address,
    productId: r.productId,
    planType: r.planType,
    ghanaCardFront: r.ghanaCardFront,
    ghanaCardBack: r.ghanaCardBack,
    selfie: r.selfie,
    paySlip: r.paySlip,
    shippingFeePaid: coerceBoolean(r.shippingFeePaid) ?? false,
    shippingFeeRef: r.shippingFeeRef ?? null,
    status: r.status,
    createdAt: coerceDate(r.createdAt) || undefined,
    updatedAt: coerceDate(r.updatedAt) || undefined,
  }));

  const xAdmins = admins.map((r) => ({
    id: r.id,
    email: r.email,
    password: r.password,
    createdAt: coerceDate(r.createdAt) || undefined,
  }));

  console.log('Connecting to Neon via Prisma...');

  // Ensure schema exists before modifying data
  await ensureSchema();

  // Depopulate Neon in FK-safe order
  console.log('Depopulating Neon...');
  await prisma.orderItem.deleteMany();
  await prisma.productImage.deleteMany();
  await prisma.order.deleteMany();
  await prisma.installmentApplication.deleteMany();
  await prisma.product.deleteMany();
  await prisma.admin.deleteMany();
  console.log('Neon depopulated.');

  // Insert data in FK-safe order
  async function insertMany(modelName, rows, createManyArgs = {}) {
    if (!rows.length) return;
    console.log(`Inserting ${rows.length} ${modelName}...`);
    const CHUNK = 500;
    for (const c of chunk(rows, CHUNK)) {
      await prisma[modelName].createMany({ data: c, skipDuplicates: false, ...createManyArgs });
    }
    console.log(`Inserted ${rows.length} ${modelName}.`);
  }

  // Parents first
  await insertMany('product', xProducts);
  await insertMany('order', xOrders);
  await insertMany('admin', xAdmins);
  await insertMany('installmentApplication', xApps);
  // Children last
  await insertMany('productImage', xProductImages);
  await insertMany('orderItem', xOrderItems);

  console.log('Migration completed successfully.');

  await prisma.$disconnect();
  db.close();
})().catch(async (e) => {
  console.error('Migration failed:', e);
  try { await prisma.$disconnect(); } catch {}
  process.exit(1);
});
