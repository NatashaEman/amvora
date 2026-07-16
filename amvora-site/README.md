# AMVORA Site

A multi-page React storefront (Home, Shop, Collections, Product, About, Journal, Contact, FAQ, Cart, Checkout, 404) with an embedded AI shopping assistant.

⚠️ **Note on the name**: "AMVORA" was used as a working name during design exploration but was found to already belong to an active e-commerce business during a naming check. Swap it out before using this project for a real launch — search-and-replace "AMVORA" across `index.html`, `src/data/systemPrompt.js`, and the footer/header components.

## Project structure

```
amvora-site/
├── index.html              # Entry HTML — SEO meta tags live here
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx             # React root
    ├── App.jsx              # Page routing + top-level state (cart, page, etc.)
    ├── styles/
    │   ├── tokens.js         # Color palette
    │   └── global.css        # Fonts, resets, shared utility classes
    ├── data/
    │   ├── products.js        # Product catalog (placeholder data — replace with real products)
    │   ├── collections.js     # Category/room list
    │   ├── testimonials.js
    │   ├── journal.js         # Blog post placeholders
    │   ├── siteFaqs.js
    │   └── systemPrompt.js    # Brand voice + catalog context for the AI chat
    ├── components/
    │   ├── ui.jsx              # Shared building blocks: Container, Btn, H, Photo, Stars, Eyebrow
    │   ├── Header.jsx
    │   ├── Footer.jsx
    │   ├── ProductCard.jsx
    │   └── ChatWidget.jsx      # AI assistant, calls the Anthropic API directly
    └── pages/
        ├── Home.jsx
        ├── Shop.jsx
        ├── Collections.jsx
        ├── ProductPage.jsx
        ├── About.jsx
        ├── Journal.jsx
        ├── Contact.jsx
        ├── FAQPage.jsx
        ├── Cart.jsx
        ├── Checkout.jsx
        └── NotFound.jsx
```

## Running locally

```bash
npm install
npm run dev
```

## Before this goes live

1. **Swap the name** (see note above).
2. **Real product photography** — every image is currently a gradient placeholder built from `<Photo />` in `ui.jsx`. Replace with `<img>` tags once you have real photos.
3. **Payments** — `Checkout.jsx` is a concept page only. Wire in Stripe (or similar) to actually process orders.
4. **AI chat endpoint** — `ChatWidget.jsx` calls `https://api.anthropic.com/v1/messages` directly from the browser, which is fine for prototyping inside Claude's artifact environment but exposes no API key issue there specifically because that environment injects it server-side. If you deploy this outside that environment, you'll need to proxy this call through your own backend so you don't expose an API key in client-side code.
5. **SEO** — `index.html` has starter meta tags. Update `yourdomain.com` references once you have a real domain, and add a `sitemap.xml` + submit it to Google Search Console after deploying.
6. **Deploy** — Vercel, Netlify, or Cloudflare Pages all work well for a Vite project like this (`npm run build` outputs to `dist/`).
