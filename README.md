# Legacy Bridge – Solutions Engineer Take-Home Challenge

## Repository

This project is hosted on GitHub.

```bash
git clone https://github.com/dualjohan3092/legacy-bridge.git
cd legacy-bridge
```

---

## Overview

This project implements a **middleware integration** that bridges a legacy financial system and a modern analytics dashboard.

The solution ingests **raw XML transaction data**, cleans and normalizes it, stores it in a **relational PostgreSQL database**, applies a **configurable rule engine** to categorize transactions, and exposes the processed data via an **API** consumed by a simple frontend.

The focus of this implementation is **clean data flow, extensibility, resilience to messy data, and separation of concerns**, rather than UI styling.

---

## Architecture

```
Legacy XML
   ↓
Ingestion Layer (Node.js)
   ↓
Normalization + Rule Engine
   ↓
PostgreSQL (Dockerized)
   ↓
REST API (Express)
   ↓
Frontend (HTML + JS)
```

---

## Project Structure

```
legacy-bridge/
├── backend/
│   └── server.js
├── ingestion/
│   └── runIngestion.js
├── rules/
│   └── categorize.js
├── db/
│   ├── client.js
│   └── schema.sql
├── frontend/
│   ├── index.html
│   └── app.js
├── Dockerfile
├── docker-compose.yml
├── .env
├── .dockerignore
└── README.md
```

---

## Database Schema

### Merchants

```sql
CREATE TABLE merchants (
  id SERIAL PRIMARY KEY,
  name TEXT UNIQUE NOT NULL
);
```

### Transactions

```sql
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

---

## Rule Engine (Configurable Categorization)

Categorization is implemented using a **rule-based engine** defined as configuration.

```js
export const rules = [
  { category: "eCommerce", keywords: ["AMZN", "EBAY"] },
  { category: "Transport & Food", keywords: ["STARBUCKS", "UBER"] }
];
```

Rules can be extended without modifying ingestion logic.

---

## API

### Endpoints

```
GET /transactions
GET /transactions?category=eCommerce
GET /transactions?category=Transport%20%26%20Food
```

---

## Frontend

- Plain HTML + JavaScript
- Displays transactions and calculated categories
- Category filter is data-driven

---

## Environment Variables

All configuration is managed through environment variables.

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=legacy_user
DB_PASSWORD=legacy_password
DB_NAME=legacy_bridge
API_PORT=3001
```

---

## Running the Project with Docker (Recommended)

### 1. Build and start services

```bash
docker compose up --build
```

### 2. Create database schema (first run only)

```bash
docker compose exec db psql -U legacy_user -d legacy_bridge
```

Run the schema SQL.

### 3. Run ingestion

```bash
docker compose exec backend node ingestion/runIngestion.js
```

Expected output:
```
Ingestion completed
```

---

### 4. Access the application

- Frontend: http://localhost:3000
- API: http://localhost:3001/transactions

---

## Error Handling & Resilience

- Graceful XML parsing and normalization
- Robust backend filtering (handles casing, whitespace, special characters)
- Docker restart policies for service recovery

---

## Final Notes

The entire stack is **fully containerized**, configurable via environment variables, and deployable with a single command.

This implementation reflects real-world **Solutions Engineer responsibilities**:
bridging legacy systems, handling messy data, and delivering extensible, explainable solutions.
