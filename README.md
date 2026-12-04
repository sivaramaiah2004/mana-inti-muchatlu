<<<<<<< HEAD
# Mana Inti Muchatlu

An Astro website for a Telugu bridal makeup and Mehendi studio serving Kadapa. The imagery is AI-generated editorial inspiration, not a client portfolio. Replace it with permission-cleared photographs when available. The testimonial and Instagram placeholders make no claims about reviews or accounts.

## Run locally

Use Node.js 22 LTS (22.19 or newer).

```sh
npm install
cp .env.example .env
npm run dev
npm run build
```

## Configure and deploy

- Set `SITE_URL` to the live HTTPS domain before building. It enables canonical URLs, Open Graph URLs, and the sitemap; previews without it disallow crawling in robots.txt.
- Set `PUBLIC_BUSINESS_EMAIL`, `PUBLIC_BUSINESS_PHONE`, and `PUBLIC_WHATSAPP_NUMBER` before building. Use international format for phone numbers and digits only (including country code) for WhatsApp. These values are public; missing or placeholder options are omitted. Configuration is centralized in `src/config/business.ts`.
- Set `RESEND_API_KEY` as a **server runtime secret** on your host and `ENQUIRY_FROM_EMAIL` to a sender on your verified Resend domain. The form sends to `PUBLIC_BUSINESS_EMAIL` and uses the visitor’s email as Reply-To. Without setup it returns an explicit unavailable response, not a false confirmation. Test real delivery before launch. Never commit `.env`; for production, prefer injecting the Resend secret at runtime rather than building with it.
- Deploy to a Node-capable host, not a static-only host. Build with `npm run build`, then start with `HOST=0.0.0.0 PORT=4321 node dist/server/entry.mjs` (or `npm run preview` with the same environment). Serve `dist/client` and `dist/server` together. Put a submission rate limit on `/api/enquiry` at your hosting edge or reverse proxy before public launch; the endpoint already has input limits and a honeypot.

Reusable Astro components are in `src/components`. Page copy is in `src/pages/index.astro`, CSS in `src/styles/global.css`, and lightweight interactions in `src/scripts.ts`.

## Celebration services

Edit catering services, categories, and enquiry options in `src/config/celebrations.ts`. Service-specific WhatsApp messages are in `src/config/business.ts`. The enquiry form requires an approximate guest count for catering and chef bookings; food preferences and wedding meal details are optional.

## Testimonials

Edit `src/data/testimonials.ts` to change names, services and messages, or add and remove cards. Give each entry a unique `id`. Keep `isSample: true` for placeholders; set it to `false` only for genuine feedback you have permission to publish. The section is omitted if the array is empty.
=======
# mana-inti-muchatlu
>>>>>>> eced091b7a09abce73ee06314ca80e6f6cca035d
