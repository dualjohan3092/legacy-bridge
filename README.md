# Legacy Bridge -- Solutions Engineer Take-Home Challenge

## Overview

This project implements a **middleware integration** that bridges a
legacy financial system and a modern analytics dashboard.

The solution ingests **raw XML transaction data**, cleans and normalizes
it, stores it in a **relational PostgreSQL database**, applies a
**configurable rule engine** to categorize transactions, and exposes the
processed data via an **API** consumed by a simple frontend.

The focus of this implementation is **clean data flow, extensibility,
and separation of concerns**, rather than UI styling.

------------------------------------------------------------------------

## Architecture

Legacy XML\
→ Ingestion Layer (Node.js)\
→ Normalization + Rule Engine\
→ PostgreSQL (Normalized Schema)\
→ REST API (Express)\
→ Frontend (HTML + JS)

------------------------------------------------------------------------

## Database Schema

### Merchants

``` sql
CREATE TABLE merchants (
  id SERIAL PRIMARY KEY,
  name TEXT UNIQUE NOT NULL
);
```

### Transactions

``` sql
CREATE TABLE transactions (
  id SERIAL PRIMARY KEY,
  txn_external_id TEXT UNIQUE NOT NULL,
  merchant_id INTEGER REFERENCES merchants(id),
  description TEXT,
  amount NUMERIC(12,2),
  currency CHAR(3),
  category TEXT,
  transaction_date DATE
);
```

------------------------------------------------------------------------

## Rule Engine (Configurable Categorization)

The categorization logic is implemented as a rule-based engine defined
as data.

``` js
export const rules = [
  { category: "eCommerce", keywords: ["AMZN", "EBAY"] },
  { category: "Transport & Food", keywords: ["STARBUCKS", "UBER"] }
];
```

Rules can be extended without modifying ingestion logic.

------------------------------------------------------------------------

## API Endpoints

### Get Transactions

    GET /transactions
    GET /transactions?category=eCommerce
    GET /transactions?category=Transport%20%26%20Food

Supports robust filtering and real-world messy data.

------------------------------------------------------------------------

## Frontend

-   Plain HTML + JavaScript
-   Data-driven table and filters
-   Categories automatically adapt to backend rules

------------------------------------------------------------------------

## How to Run (WSL / Linux)

``` bash
npm install
sudo systemctl start postgresql
node ingestion/runIngestion.js
node backend/server.js
cd frontend && npx serve .
```

Open:

    http://localhost:3000

------------------------------------------------------------------------

## Error Handling

-   XML validation
-   Graceful ingestion failures
-   Logging-ready architecture

------------------------------------------------------------------------

## Improvements

-   Tests
-   Pagination
-   Docker
-   Auth
-   Monitoring

------------------------------------------------------------------------

## Final Notes

This solution demonstrates a real-world **Solutions Engineer mindset**:
clean architecture, extensibility, and resilience to legacy data.
