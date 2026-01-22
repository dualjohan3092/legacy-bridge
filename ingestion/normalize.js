export function normalizeAmount(amount) {
  return parseFloat(amount.replace(/[^0-9.]/g, ""));
}

export function normalizeDate(date) {
  return new Date(date).toISOString();
}

export function extractMerchant(description) {
  return description.split(/[\*\d]/)[0].trim();
}


