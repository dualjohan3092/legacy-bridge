import { parseStringPromise } from "xml2js";

export async function parseXML(xml) {
  const parsed = await parseStringPromise(xml, {
    explicitArray: false
  });

  const txs = parsed.transactions.transaction;
  return Array.isArray(txs) ? txs : [txs];
}
