import fs from "fs/promises";

export async function fetchLegacyXML() {
  return fs.readFile("./data/sample-transactions.xml", "utf-8");
}


