# Supply Room

A static product catalog built with the Next.js App Router. The homepage and each product page are generated at build time from the records in `lib/products.js`.

[Open the live catalog](https://nextjs-catalog-guide-demo-production.up.railway.app/)

## Run locally

Use Node.js 24.

```bash
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

## Build and deploy

Run `npm run build` to generate `out/`. The export includes `out/index.html` and `out/products/field-notebook/index.html`.

Fork this repository and connect your fork as a [Railway Website](https://docs.railway.com/websites). Railpack detects the Next.js static export and publishes the `out/` directory. Open the generated domain, then check that `/products/field-notebook/` loads directly.

You can also deploy the [Supply Room template](https://railway.com/new/template/eQc6gv). In the deployed service's **Deployments** tab, choose **Switch to Website** to serve the export from Railway's static CDN.

## Try a change

Add a Desk Lamp record to `lib/products.js` using `/products/desk-lamp.webp`. Confirm the catalog lists it and `/products/desk-lamp/` has the browser title `Desk Lamp | Supply Room`. With Railway [PR Environments](https://docs.railway.com/environments) enabled, open the pull request's Railway URL to preview the change.

The product photos in `public/products/` were made with OpenAI image generation for this demo.
