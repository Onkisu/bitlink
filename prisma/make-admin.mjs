import "dotenv/config";
import pg from "pg";

const email = process.argv[2];
if (!email) {
  console.error("Pakai: node prisma/make-admin.mjs email@kamu.com");
  process.exit(1);
}

const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
await client.connect();
try {
  const res = await client.query(
    'UPDATE "user" SET "role" = $1, "emailVerified" = true WHERE "email" = $2',
    ["admin", email]
  );
  console.log(res.rowCount ? `OK: ${email} sekarang admin dan emailnya terverifikasi.` : "Email tidak ditemukan. Daftar/login dulu.");
} finally {
  await client.end();
}