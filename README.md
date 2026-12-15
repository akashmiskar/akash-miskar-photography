# Akash Miskar Photography — Next.js Website

Responsive photography portfolio & studio website with:
- **Dynamic category-wise photo gallery** (`/gallery` and `/gallery/[slug]`)
- **Embedded Sanity CMS Studio** (`/studio` or `/admin`) — **100% free, never pauses, 10 GB photo storage**, lets you create categories and upload photos anytime from laptop or mobile
- **Contact Form Backend** (`/api/contact`) with automatic WhatsApp fallback (`+91 99217 99008`) and optional email notifications via Resend
- **SEO ready** (`sitemap.xml`, `robots.txt`, OpenGraph metadata, JSON-LD business schema)

---

## 1. Connect Sanity CMS (Free, Never Pauses — 2 Minutes)

1. Sign up free at [sanity.io](https://www.sanity.io/) (no credit card needed) and create a new project (e.g. `Akash Miskar Photography`) with dataset `production`.
2. In Sanity Dashboard (`sanity.io/manage`) → your project → **API → CORS Origins → Add CORS origin**:
   - Add your live Vercel URL (e.g. `https://akash-miskar-photography.vercel.app`) and check **Allow credentials**.
   - *(Optional for local testing: also add `http://localhost:3005` with **Allow credentials**.)*
3. Copy your **Project ID** from the top of the Sanity dashboard.
4. In **Vercel → Project Settings → Environment Variables**, add:
   - `NEXT_PUBLIC_SANITY_PROJECT_ID` = `<your-project-id>`
   - `NEXT_PUBLIC_SANITY_DATASET` = `production`
5. Redeploy on Vercel.
6. Visit **`https://your-site.vercel.app/studio`** (or `/admin`), sign in with your Sanity account, create categories (*Wedding*, *Pre-Wedding*, *Maternity*, *Newborn*, etc.), and upload photos! Changes appear on your live website within ~60 seconds.

---

## 2. Optional: Email Enquiries via Resend (Free)

Without Resend, the contact form automatically opens WhatsApp to `+91 99217 99008`.
To also receive enquiries in `miskarakash@gmail.com`:
1. Create a free API key at [resend.com](https://resend.com).
2. Add `RESEND_API_KEY` and `CONTACT_TO_EMAIL=miskarakash@gmail.com` in Vercel → **Environment Variables**.

---

## 3. Customize Business Details

Edit `lib/site.js` to update phone, WhatsApp, email, address, social links, services, stats, and reviews.
