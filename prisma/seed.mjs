import "dotenv/config";
import pg from "pg";

const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
await client.connect();

try {
  await client.query(
    `INSERT INTO "area" ("id","slug","name","city","description","updatedAt")
     VALUES ($1,$2,$3,$4,$5,NOW())
     ON CONFLICT ("slug") DO NOTHING`,
    [
      "area-smkn-1-sumedang",
      "smkn-1-sumedang",
      "SMKN 1 Sumedang",
      "Sumedang, Jawa Barat",
      "WiFi voucher untuk area lingkungan SMKN 1 Sumedang.",
    ]
  );

  await client.query(
    `INSERT INTO "voucher" ("id","areaId","name","price","quota","startHour","durationHours","updatedAt")
     VALUES ($1,$2,$3,$4,$5,$6,$7,NOW())
     ON CONFLICT ("id") DO NOTHING`,
    ["smkn1-harian", "area-smkn-1-sumedang", "Harian", 2500, "Unlimited", 6, 12]
  );

  console.log("Seed selesai.");
} finally {
  await client.end();
}