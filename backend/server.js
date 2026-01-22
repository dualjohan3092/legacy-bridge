import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import { pool } from "../db/client.js";

const app = express();
app.use(cors());

app.get("/transactions", async (req, res) => {
  try {
    const { category } = req.query;

    let result;

    if (category) {
      
      result = await pool.query(
        `
        SELECT 
          t.transaction_date,
          m.name AS merchant,
          t.description,
          t.amount,
          t.currency,
          t.category
        FROM transactions t
        JOIN merchants m ON t.merchant_id = m.id
        WHERE TRIM(t.category) ILIKE TRIM($1)
        ORDER BY t.transaction_date DESC
        `,
        [category]
      );
    } else {
      result = await pool.query(
        `
        SELECT 
          t.transaction_date,
          m.name AS merchant,
          t.description,
          t.amount,
          t.currency,
          t.category
        FROM transactions t
        JOIN merchants m ON t.merchant_id = m.id
        ORDER BY t.transaction_date DESC
        `
      );
    }

    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching transactions:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

const PORT = process.env.API_PORT || 3001;

app.listen(PORT, () => {
  console.log(`API running on port ${PORT}`);
});
