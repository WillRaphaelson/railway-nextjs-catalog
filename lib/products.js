export const products = [
  {
    slug: "field-notebook",
    name: "Field Notebook",
    description: "A clothbound notebook with 120 dotted pages and a lay-flat spine.",
    category: "Paper",
    price: "$18",
    tone: "clay",
  },
  {
    slug: "trail-mug",
    name: "Trail Mug",
    description: "A durable enamel mug with a rolled rim for the desk or the trail.",
    category: "Kitchen",
    price: "$24",
    tone: "fern",
  },
];

export function findProduct(slug) {
  return products.find((product) => product.slug === slug);
}
