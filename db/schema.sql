CREATE TABLE merchants (
  id SERIAL PRIMARY KEY,
  name TEXT UNIQUE
);

CREATE TABLE transactions (
  id SERIAL PRIMARY KEY,
  txn_external_id TEXT UNIQUE,
  merchant_id INTEGER REFERENCES merchants(id),
  description TEXT,
  amount NUMERIC(10,2),
  currency CHAR(3),
  category TEXT,
  transaction_date TIMESTAMP
);
