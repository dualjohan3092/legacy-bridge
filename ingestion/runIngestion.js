import dotenv from "dotenv";
dotenv.config();

import { fetchLegacyXML } from "./fetchLegacyData.js";
import { parseXML } from "./parser.js";
import { normalizeAmount, normalizeDate, extractMerchant } from "./normalize.js";
import { categorize } from "../rules/categorize.js";
import { pool } from "../db/client.js";

async function run() {
  const xml = await fetchLegacyXML();
  const txs = await parseXML(xml);

  for (const tx of txs) {
    const merchant = extractMerchant(tx.description);
    const category = categorize(tx.description);

    const m = await pool.query(
      "INSERT INTO merchants (name) VALUES ($1) ON CONFLICT (name) DO UPDATE SET name=EXCLUDED.name RETURNING id",
      [merchant]
    );

    await pool.query(
      `INSERT INTO transactions
       (txn_external_id, merchant_id, description, amount, currency, category, transaction_date)
       VALUES ($1,$2,$3,$4,$5,$6,$7)
       ON CONFLICT (txn_external_id) DO NOTHING`,
      [
        tx.txn_id,
        m.rows[0].id,
        tx.description,
        normalizeAmount(tx.amount),
        tx.currency,
        category,
        normalizeDate(tx.date)
      ]
    );
  }

  console.log("Ingestion completed");
}

run();
