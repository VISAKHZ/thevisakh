# VISAKH — thevisakh.com (Phase 1)

A production-ready personal brand website for Visakh, built as the foundation for a
future global community platform for building controls and automation engineers
("Controls Community").

Brand: **VISAKH** — *Beyond the System.*
Positioning: Building Controls | Energy Performance | Smart Buildings

---

## 1. What's in Phase 1

- Marketing/portfolio site: Home, About, Expertise, Projects, Knowledge, Contact
- Controls Community foundation with demo content:
  - `/community` — overview + search UI
  - `/community/questions` and `/community/questions/[id]` — Q&A browsing and detail
  - `/community/ask` — demo "ask a question" form (UI only, does not persist data)
  - `/community/engineers` — sample engineer directory
  - `/community/tags` — trending tags
- Knowledge hub with sample technical articles (`/knowledge`, `/knowledge/[id]`)
- Contact page with a UI-only form (no email backend connected yet)
- SEO: per-page metadata, Open Graph tags, `sitemap.xml`, `robots.txt`
- Responsive, accessible (keyboard nav, focus states, semantic HTML, reduced-motion support)
- Component architecture designed so Phase 2 (auth, database, real Q&A, search,
  notifications) can be added without restructuring the app

All community/knowledge content is clearly **demo data** — no fake testimonials,
clients, awards, or statistics have been used, per the brief.

---

## 2. Project structure

```
thevisakh/
├── src/
│   ├── app/                     # Next.js App Router routes
│   │   ├── page.tsx              # Homepage
│   │   ├── about/
│   │   ├── expertise/
│   │   ├── projects/
│   │   ├── knowledge/
│   │   │   └── [id]/             # Article detail
│   │   ├── community/
│   │   │   ├── page.tsx
│   │   │   ├── questions/
│   │   │   │   └── [id]/         # Question detail
│   │   │   ├── ask/
│   │   │   ├── engineers/
│   │   │   └── tags/
│   │   ├── contact/
│   │   ├── sitemap.ts
│   │   ├── robots.ts
│   │   ├── not-found.tsx
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── components/               # Navbar, Footer, Hero, cards, search, CTA, etc.
│   └── data/                     # Demo content (questions, articles, engineers, projects)
├── .env.example
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.mjs
```

---

## 3. Local development

You'll need [Node.js](https://nodejs.org) version 18.18 or later installed.

1. Open a terminal and go into the project folder:
   ```
   cd thevisakh
   ```
2. Install dependencies:
   ```
   npm install
   ```
3. Copy the environment file:
   ```
   cp .env.example .env.local
   ```
4. Run the development server:
   ```
   npm run dev
   ```
5. Open **http://localhost:3000** in your browser.

To check the production build locally before deploying:
```
npm run build
npm run start
```

---

## 4. Deploy to GitHub

1. Create a free account at [github.com](https://github.com) if you don't have one.
2. Click **New repository** (top right → the **+** icon → *New repository*).
3. Name it `thevisakh` (or anything you like), leave it **Public** or **Private** —
   either works — and click **Create repository**. Do not initialize it with a README
   (you already have one).
4. Back in your terminal, from inside the `thevisakh` folder, run:
   ```
   git init
   git add .
   git commit -m "Initial commit — VISAKH Phase 1"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/thevisakh.git
   git push -u origin main
   ```
   Replace `YOUR-USERNAME` with your actual GitHub username, and `thevisakh` with
   whatever you named the repository.

---

## 5. Deploy to Vercel

1. Create a free account at [vercel.com](https://vercel.com) — you can sign up
   directly with your GitHub account, which makes the next steps easier.
2. From the Vercel dashboard, click **Add New… → Project**.
3. Choose **Import Git Repository** and select the `thevisakh` repository you just
   pushed to GitHub. (If you don't see it, click "Adjust GitHub App Permissions" and
   grant Vercel access to it.)
4. Vercel will auto-detect this as a Next.js project — leave the default build
   settings as they are.
5. Under **Environment Variables**, add the variables from `.env.example` that you
   want to set (at minimum `NEXT_PUBLIC_SITE_URL=https://www.thevisakh.com`).
6. Click **Deploy**. After a minute or two, Vercel will give you a live URL like
   `thevisakh.vercel.app` — confirm the site loads correctly there first.

---

## 6. Connect your GoDaddy domain (thevisakh.com)

This connects the domain you already own on GoDaddy to your new Vercel deployment.
Do this only after step 5 above is working.

1. **In Vercel:** open your project → **Settings → Domains**.
2. Type `thevisakh.com` and click **Add**. Then add `www.thevisakh.com` as well.
3. Vercel will show you DNS records to add — usually:
   - An **A record** for the root domain (`thevisakh.com`), pointing at an IP address
     Vercel provides.
   - A **CNAME record** for `www`, pointing at a value Vercel provides (something like
     `cname.vercel-dns.com`).

   **Important:** always use the exact values Vercel shows you on this screen — they
   can change over time, so don't copy values from anywhere else, including this
   README.

4. **In GoDaddy:** log in, go to **My Products → Domains**, find `thevisakh.com`, and
   click **DNS** (or **Manage DNS**).
5. In the DNS records table:
   - If there's already an **A record** with host `@`, edit it to match the value
     Vercel gave you (or delete it and add a new one).
   - If there's already a **CNAME record** with host `www`, edit it the same way (or
     delete and re-add).
   - Remove any conflicting records for `@` or `www` that GoDaddy added by default
     (e.g. a "Parked" forwarding record), since only one record per host/type can
     point anywhere.
6. Save your changes in GoDaddy.
7. **Wait for DNS propagation** — this can take anywhere from a few minutes to a few
   hours. Vercel's Domains page will show a green checkmark once it detects the
   records correctly.
8. Vercel automatically issues an **HTTPS certificate** once DNS is verified — no
   action needed from you.
9. Confirm both **https://thevisakh.com** and **https://www.thevisakh.com** load your
   site correctly. Vercel will typically redirect one to the other automatically
   (you can choose which is the "primary" domain in the Domains settings).

---

## 7. What remains for Phase 2

This Phase 1 build intentionally leaves these as UI-only or placeholder, structured
so they can be added without reworking the app:

- **Authentication** — user sign-up/login (e.g. Auth.js / NextAuth, Clerk, or
  Supabase Auth) for engineer profiles.
- **Database** — persistent storage (e.g. Vercel Postgres, Supabase, or Neon) for
  real questions, answers, comments, votes, and tags, replacing `src/data/*.ts`.
- **Real questions & answers** — wire the `/community/ask` form and question pages
  to the database instead of static demo data.
- **Profiles & reputation** — real engineer accounts, activity history, and a
  reputation system.
- **Search** — a real search backend (e.g. Algolia, Meilisearch, or Postgres full-text
  search) behind the existing `SearchBar` component.
- **Notifications** — email or in-app notifications for answers, comments, and votes.
- **Moderation** — reporting, flagging, and admin tools for community content.
- **Image uploads** — attachments on questions/answers (e.g. via Vercel Blob or S3).
- **Contact form backend** — connect `/contact` to a transactional email service
  (e.g. Resend) so messages are actually delivered.
- **Analytics** — plug a privacy-respecting analytics provider (e.g. Plausible) into
  the `NEXT_PUBLIC_ANALYTICS_ID` integration point already prepared in
  `.env.example`.

---

*Demo content throughout `/community` and `/knowledge` is for presentation only and
is clearly not real community data or statistics, per the Phase 1 brief.*
