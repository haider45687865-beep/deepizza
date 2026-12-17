# Deepizza — Next.js static website

A responsive, single-page Next.js website themed around the supplied Deepizza logo.

## Brand palette
- Purple: `#733FBE`
- Deep purple: `#542A91`
- Light lavender: `#F3ECFC`
- White: `#FFFFFF`
- Dark text: `#23242A`

## Run locally
Requires Node.js 18.17+.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build static site
```bash
npm run build
```

Because `next.config.mjs` uses `output: "export"`, the production static website is generated in the `out/` directory.

## Deploy
Upload the `out/` directory to a static hosting provider, or connect this repository to Vercel/Netlify and use:
- Build command: `npm run build`
- Publish directory: `out`

## Content notes
The site uses the provided logo and a purple/white visual direction, scroll-triggered reveal animations, hover transitions and external food photography. The food photos are illustrative reference photography from third-party sources, not verified photographs of Deepizza menu items. Product names and business contact details are based on publicly surfaced information and should be confirmed with the restaurant before launch. Replace or update copy, menu items, phone number, address and social links as needed.

Food image sources used: Wix-hosted pizza photo, Blinkco crown-crust sample, Indolj chicken pizza sample, MyPortfolio cheese-pull photo, and The Indian Pizza House photo. These are remotely hosted image URLs; check image licensing and availability before commercial publication. The Deepizza Instagram post was found in a third-party public reel index, but its image could not be reliably downloaded for local bundling.
# deepizza
