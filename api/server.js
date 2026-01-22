import express from "express";
import cors from "cors";
import { pool } from "../db/client.js";
import { rules } from "../rules/categorize.js";

const app = express();
app.use(cors());

app.get("/transactions", async (req, res) => {
  const { category } = req.query;

  const result = category
    ? await pool.query("SELECT * FROM transactions WHERE category=$1", [category])
    : await pool.query("SELECT * FROM transactions");

  res.json(result.rows);
});

app.get("/rules", (req, res) => {
  res.json(rules);
});

app.listen(3001, () => {
  console.log("API running on port 3001");
});
