# Akash Miskar Photography — Next.js Website

Responsive photography portfolio & studio website with:
- **Dynamic category-wise photo gallery** (`/gallery` and `/gallery/[slug]`)
- **Private Admin Panel** (`/admin`) to create/rename/delete categories, drag-and-drop multiple photos, mark photos as featured on the homepage, and view enquiries
- **Contact Form Backend** (`/api/contact`) with spam protection, database storage (Supabase) and email notifications + client auto-reply (Resend)
- **SEO ready** (`sitemap.xml`, `robots.txt`, OpenGraph metadata, JSON-LD business schema)

---

## 1. Run Locally (Demo Mode)

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Without Supabase keys, the site runs in demo mode with sample photos.

---

## 2. Connect Supabase (Dynamic Categories, Photos & Admin Login)

1. Go to [supabase.com](https://supabase.com) and create a free project.
2. Open **SQL Editor → New Query**, paste the contents of `supabase/schema.sql`.
3. On the **last line** of `schema.sql`, replace `'you@example.com'` with your own email address, then click **Run**.
4. Go to **Authentication → Users → Add user** and create a login with that same email + a strong password.
5. Go to **Project Settings → API** and copy:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` secret → `SUPABASE_SERVICE_ROLE_KEY`
6. Copy `.env.example` to `.env.local` and paste those values.
7. Restart `npm run dev` and visit `http://localhost:3000/admin` to log in and upload photos!

---

## 3. Connect Resend (Contact Form Emails)

1. Create a free account at [resend.com](https://resend.com).
2. Create an API Key → paste into `RESEND_API_KEY` in `.env.local`.
3. Set `CONTACT_TO_EMAIL` to the inbox where you want enquiries delivered.
4. For testing, keep `CONTACT_FROM_EMAIL=Akash Miskar Photography <onboarding@resend.dev>`.
5. Once you have a domain, verify it in Resend → **Domains** and change `CONTACT_FROM_EMAIL` to `Akash Miskar Photography <hello@yourdomain.com>`.

---

## 4. Customize Business Details

Edit `lib/site.js` to update your phone, WhatsApp number, email, studio address, Google Maps link, social links, services, stats, and testimonials.

---

## 5. Go Live on Vercel (Free)

1. Push this project folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import your repo.
3. Under **Environment Variables**, add all the keys from `.env.local` (plus `NEXT_PUBLIC_SITE_URL=https://yourdomain.com`).
4. Click **Deploy**.
5. To connect your custom domain, go to Vercel → **Project Settings → Domains** and add the DNS records shown by Vercel at your domain registrar (GoDaddy / Hostinger / Namecheap).
