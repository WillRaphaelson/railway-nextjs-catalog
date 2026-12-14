# Supply Room

A small Next.js App Router catalog. The product records live in lib/products.js. Next.js prerenders the homepage and each product detail page.

## Run locally

Use Node.js 24. Install with npm ci and start with npm run dev. Open http://localhost:3000.

## Build

Run npm run build. Next.js writes the static files to out/. Open the homepage and /products/field-notebook/ to check the export.

## Deploy on Railway

Connect the GitHub repository as a Railway Website. Railpack detects the Next.js static export in next.config.mjs and publishes out/. Use a Railway-generated domain and enable PR Environments to preview changes before merge.

The sample change adds a Desk Lamp record to lib/products.js. Check that the catalog lists it and that /products/desk-lamp/ has the title Desk Lamp | Supply Room.
