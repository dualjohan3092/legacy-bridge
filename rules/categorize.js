export const rules = [
  {
    category: "eCommerce",
    keywords: ["AMZN", "EBAY"]
  },
  {
    category: "Transport & Food",
    keywords: ["STARBUCKS", "UBER"]
  }
];

export function categorize(description) {
  const text = description.toUpperCase();

  for (const rule of rules) {
    for (const keyword of rule.keywords) {
      if (text.includes(keyword)) {
        return rule.category;
      }
    }
  }

  return "Other";
}
