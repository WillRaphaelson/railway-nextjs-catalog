export const products = [
  {
    slug: "field-notebook",
    name: "Field Notebook",
    description: "A clothbound notebook with 120 dotted pages and a lay-flat spine.",
    category: "Paper",
    price: "$18",
    image: "/products/field-notebook.webp",
    imageAlt: "A rust-red clothbound notebook with cream page edges",
  },
  {
    slug: "trail-mug",
    name: "Trail Mug",
    description: "A durable enamel mug with a rolled rim for the desk or the trail.",
    category: "Kitchen",
    price: "$24",
    image: "/products/trail-mug.webp",
    imageAlt: "A moss-green enamel mug with a rolled metal rim",
  },
  {
    slug: "desk-lamp",
    name: "Desk Lamp",
    description: "A compact adjustable lamp for a reading nook or work surface.",
    category: "Lighting",
    price: "$68",
    image: "/products/desk-lamp.webp",
    imageAlt: "A butter-yellow desk lamp with an adjustable arm",
  },
];

export function findProduct(slug) {
  return products.find((product) => product.slug === slug);
}
