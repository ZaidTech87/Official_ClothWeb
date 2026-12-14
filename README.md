# ClothMarket Official Website

The official one-page website of **ClothMarket**, a clothes marketplace app for Android where people post and discover clothes and fabrics, then chat and video call before they buy.

**Live:** https://www.clothmarket.zitanvex.in
**Also on:** https://official-clothweb.pages.dev

> This repository is the public website only. The Android app, the backend and the admin dashboard are separate projects.

## Features

- **Navbar** with scroll blur and a mobile menu.
- **Hero** with an illustrated phone and floating cards.
- **Category strip** that scrolls by itself, right to left. You can also drag it, swipe it or use the arrow buttons.
- **Features**, **How it works** and **App preview** sections (phone screens drawn in code).
- **Reviews:** visitors can leave a review, and all reviews run across the page as moving cards, right to left.
- **Download section** with a configurable APK link.
- Footer with support email and legal links (Privacy Policy, Terms, Delete account).
- Responsive from small phones to wide desktops, smooth scroll-reveal animations, and reduced-motion support.

## Tech stack

React 18, Vite 5, Tailwind CSS 3, lucide-react. Reviews are stored in Supabase and reached from the browser with the public (publishable) key. There is no server of our own.

## Run locally

Requirements: Node.js 18.18+ (20 recommended) and npm.

```bash
npm install
cp .env.example .env        # Windows: copy .env.example .env
npm run dev
```

Open http://localhost:5174.

```bash
npm run build      # production build in dist/
npm run preview    # serve the production build locally
```

After editing `.env`, stop the dev server and start it again. Vite reads `.env` only at start.

## Configuration

Everything configurable is set with environment variables, read in one file: `src/config/site.js`. Only `VITE_*` values reach the browser, so **never put a secret in `.env`**. The values below are all public.

| Variable | What it does |
|---|---|
| `VITE_APK_URL` | Direct link to the Android APK. Empty means the buttons show "APK coming soon". Must start with `https://` |
| `VITE_APK_VERSION` | Optional version label next to the download button |
| `VITE_SUPPORT_EMAIL` | Footer contact email (hidden if empty) |
| `VITE_PRIVACY_URL`, `VITE_TERMS_URL`, `VITE_DELETE_ACCOUNT_URL` | Footer legal links. Each one is hidden if empty |
| `VITE_SUPABASE_URL` | Project URL of the reviews Supabase project |
| `VITE_SUPABASE_ANON_KEY` | The **publishable** (anon) key of that project |

Vite bakes these in at build time. After changing a value on the hosting side, trigger a new deploy.

## Reviews setup (Supabase)

Reviews need a small database table. No backend code is needed.

1. Create a **new, separate** Supabase project used only for website reviews. Do not reuse the project that holds app data, because the website key is public.
2. Open the SQL editor and run [`supabase/reviews.sql`](supabase/reviews.sql) once. It creates the `reviews` table, turns on Row Level Security, lets visitors only read and add reviews, and adds a flood guard (at most 10 new reviews per minute in total).
3. In Project Settings > API, copy the **Project URL** and the **publishable / anon key** into `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
4. Never use the secret / service-role key in this website.

How it behaves:

- A review appears for everyone right after it is submitted. There is no approval step.
- Visitors cannot edit or delete reviews. To remove one, open the Supabase Table Editor and delete the row.
- If the two Supabase variables are empty, the review form is disabled and clearly marked sample cards are shown instead.

## APK download link

The website only needs one URL, `VITE_APK_URL`.

1. Build a **signed release** APK.
2. Put it somewhere public: GitHub Releases, or a public Cloudflare R2 bucket (keep it separate from any private media bucket).
3. Set `VITE_APK_URL` to the file's direct link and redeploy.

To ship a new version later, upload the new file and change `VITE_APK_URL` and `VITE_APK_VERSION`.

## Deploy (Cloudflare Pages)

| Setting | Value |
|---|---|
| Framework preset | Vite (or none) |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | the folder that contains `package.json` |
| Environment variables | the `VITE_*` values above |

The site is a single page with in-page links, so no redirect rules are needed. The custom domain `www.clothmarket.zitanvex.in` is attached in the Pages project under Custom domains.

## Project structure

```
index.html                    fonts, SEO and social tags
public/                       logo-mark.png, favicon.png
supabase/reviews.sql          reviews table, security rules, flood guard
src/
  main.jsx, App.jsx           page assembly
  index.css                   Tailwind layers, animations, reduced-motion rules
  config/site.js              every configurable value (env)
  data/content.js             nav links, categories, features, steps, sample reviews
  services/reviewsApi.js      reads and writes reviews (Supabase REST)
  hooks/                      useScrolled, useReviews
  components/
    Navbar, Hero, CategoryMarquee, Features, HowItWorks, AppPreview,
    Testimonials, ReviewForm, ReviewCard, DownloadCTA, DownloadButton, Footer, Logo
    ui/                       Container, Button, Reveal, SectionHeading
    mockups/                  PhoneFrame, FeedScreen, ChatScreen, CallScreen
```

## Customising

- **Categories in the moving strip:** edit the `categories` list in `src/data/content.js`.
- **Strip and review speed:** `SPEED` in `src/components/CategoryMarquee.jsx` and `SECONDS_PER_CARD` in `src/components/Testimonials.jsx`.
- **Colours and fonts:** `tailwind.config.js` (navy and orange palette, Bricolage Grotesque and Inter).
- **Text:** the section components in `src/components/`, and the lists in `src/data/content.js`.

## Security notes

- The Supabase publishable key is meant to be public. What protects the data is Row Level Security, set up by `supabase/reviews.sql`.
- Do not commit `.env`. It is already in `.gitignore`.
- Reviews are public the moment they are posted, so check the table now and then and remove anything abusive.

## License

All rights reserved. Replace this section with the licence you choose.
