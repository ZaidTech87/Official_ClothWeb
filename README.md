<div align="center">

<img src="public/logo-mark.png" alt="ClothMarket logo" width="96" height="96" />

# ClothMarket

**Buy and sell clothes and fabrics. Chat and video call before you buy. All in one Android app.**

[![Live website](https://img.shields.io/badge/Live-clothmarket.zitanvex.in-F97316?style=for-the-badge)](https://www.clothmarket.zitanvex.in)
[![Download APK](https://img.shields.io/badge/Download-Android%20APK-0F172A?style=for-the-badge&logo=android&logoColor=white)](../../releases/latest)

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-reviews-3ECF8E?logo=supabase&logoColor=white)
![Cloudflare Pages](https://img.shields.io/badge/Hosted_on-Cloudflare_Pages-F38020?logo=cloudflare&logoColor=white)

[Live site](https://www.clothmarket.zitanvex.in) · [Mirror](https://official-clothweb.pages.dev) · [Download the app](../../releases/latest)

</div>


**Live:** https://www.clothmarket.zitanvex.in
**Also on:** https://official-clothweb.pages.dev
---

## Table of contents

- [About](#about)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Configuration](#configuration)
- [App download (GitHub Releases)](#app-download-github-releases)
- [Reviews (Supabase)](#reviews-supabase)
- [Deployment](#deployment)
- [Project structure](#project-structure)
- [Customising](#customising)
- [Security](#security)
- [License](#license)

## About

This repository contains the **official website of ClothMarket**, a clothes marketplace for Android. People post what they sell, discover what they want to wear, then chat and video call the other person inside the app.

The website introduces the app, lets visitors download the latest APK, and collects public reviews. It is a static single-page site. It has no server of its own, and it is separate from the Android app, the backend and the admin dashboard.

## Features

| | |
|---|---|
| **Modern landing page** | Hero, features, how it works and an app preview with phone screens drawn in code |
| **Live reviews** | Visitors leave a review, and every review runs across the page as moving cards, right to left |
| **Category strip** | Scrolls by itself. Also supports drag, swipe and arrow buttons |
| **One-tap APK download** | Direct link to the latest release |
| **Responsive** | Built mobile first, from small phones to wide desktops |
| **Smooth motion** | Scroll-reveal and floating animations, switched off for visitors who prefer reduced motion |
| **Accessible** | Skip link, keyboard focus styles, labelled navigation and form fields |
| **Configurable** | Download link, contact email, legal links and reviews are all set with environment variables |

## Tech stack

- **React 18** and **Vite 5**
- **Tailwind CSS 3** with a custom navy and orange theme
- **lucide-react** icons
- **Supabase** (PostgreSQL) for reviews, reached from the browser with the public key
- **Cloudflare Pages** for hosting

## Getting started

Requirements: Node.js 18.18 or newer (20 recommended) and npm.

```bash
# 1. Install dependencies
npm install

# 2. Create your local settings file
cp .env.example .env          # Windows: copy .env.example .env

# 3. Start the dev server
npm run dev
```

Open http://localhost:5174.

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Serve the production build locally |

After editing `.env`, stop the dev server and start it again, because Vite reads `.env` only at start-up.

## Configuration

All settings are environment variables, read in one file: `src/config/site.js`. Only variables that start with `VITE_` reach the browser, so **never put a secret in `.env`**. Every value below is public.

| Variable | Purpose |
|---|---|
| `VITE_APK_URL` | Direct link to the APK (see below). Empty shows "APK coming soon" |
| `VITE_APK_VERSION` | Optional version label shown next to the download button |
| `VITE_SUPPORT_EMAIL` | Contact email in the footer (hidden if empty) |
| `VITE_PRIVACY_URL` | Privacy Policy link in the footer (hidden if empty) |
| `VITE_TERMS_URL` | Terms of Service link in the footer (hidden if empty) |
| `VITE_DELETE_ACCOUNT_URL` | Delete-account page link in the footer (hidden if empty) |
| `VITE_SUPABASE_URL` | Project URL of the reviews Supabase project |
| `VITE_SUPABASE_ANON_KEY` | The **publishable** (anon) key of that project |

Vite bakes these values in at build time, so after changing one on the hosting side, trigger a new deploy.

## App download (GitHub Releases)

The Android APK is published as an asset of a **GitHub Release**, and the website's download buttons link straight to it through `VITE_APK_URL`.

**Releasing a new version**

1. Build the signed release APK.
2. In GitHub, go to **Releases > Draft a new release**, create a new tag (for example `v1.1.0`) and attach the APK.
3. Update `VITE_APK_URL` (and `VITE_APK_VERSION`) in the hosting settings, then redeploy.

**Tip: a link that never changes.** If every release uses the **same APK file name**, you can point `VITE_APK_URL` at

```
https://github.com/<owner>/<repo>/releases/latest/download/<apk-file-name>.apk
```

GitHub always serves the newest release's file at that address, so future releases need no website change.

## Reviews (Supabase)

Reviews are stored in a small Supabase table. No backend code is needed.

**Set up**

1. Create a **new, separate** Supabase project used only for website reviews. Do not reuse a project that holds app data, because the website key is public.
2. In the SQL editor, run [`supabase/reviews.sql`](supabase/reviews.sql) once. It creates the `reviews` table, turns on Row Level Security so visitors can only read and add reviews, and adds a flood guard (at most 10 new reviews per minute in total).
3. In **Project Settings > API**, copy the **Project URL** and the **publishable (anon) key** into `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
4. Never put the secret / service-role key in this website.

**How it behaves**

- A review is public as soon as it is submitted. There is no approval step.
- Visitors cannot edit or delete reviews. To remove one, open the Supabase **Table Editor** and delete the row.
- Limits are enforced by the database: name 2 to 60 characters, review 10 to 500 characters, rating 1 to 5 (optional).
- If the two Supabase variables are empty, the form is disabled and clearly marked sample cards are shown.

## Deployment

The site is deployed on **Cloudflare Pages**.

| Setting | Value |
|---|---|
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | The folder that contains `package.json` |
| Environment variables | The `VITE_*` values from the table above |

The site is one page with in-page links, so no redirect rules are needed. The custom domain `www.clothmarket.zitanvex.in` is attached under **Custom domains** in the Pages project. Any static host that serves the `dist/` folder will also work.

## Project structure

```
index.html                    Fonts, SEO and social-share tags
public/                       Logo and favicon
supabase/reviews.sql          Reviews table, security rules, flood guard
src/
  main.jsx, App.jsx           Page assembly
  index.css                   Tailwind layers, animations, reduced-motion rules
  config/site.js              Every configurable value (from env)
  data/content.js             Nav links, categories, features, steps, sample reviews
  services/reviewsApi.js      Reads and writes reviews (Supabase REST)
  hooks/                      useScrolled, useReviews
  components/
    Navbar, Hero, CategoryMarquee, Features, HowItWorks, AppPreview,
    Testimonials, ReviewForm, ReviewCard, DownloadCTA, DownloadButton, Footer, Logo
    ui/                       Container, Button, Reveal, SectionHeading
    mockups/                  PhoneFrame, FeedScreen, ChatScreen, CallScreen
```

## Customising

| To change | Edit |
|---|---|
| Categories in the moving strip | `categories` in `src/data/content.js` |
| Strip speed | `SPEED` in `src/components/CategoryMarquee.jsx` |
| Review ticker speed | `SECONDS_PER_CARD` in `src/components/Testimonials.jsx` |
| Colours and fonts | `tailwind.config.js` |
| Features and steps text | `src/data/content.js` |
| Phone screen illustrations | `src/components/mockups/` |

## Security

- The Supabase publishable key is meant to be public. The data is protected by Row Level Security, set up by `supabase/reviews.sql`.
- `.env` is listed in `.gitignore`. Do not commit it, and do not put any secret key in it.
- Reviews appear immediately, so look at the reviews table now and then and delete anything abusive.
- Only install the app from the official download link on this site or this repository's Releases page.

## License

All rights reserved. Replace this line with the licence you choose.

<div align="center">

Made in India for people who love clothes.

</div>
