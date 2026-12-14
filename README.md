# ClothMarket Website

The official marketing website for ClothMarket: a one-page React + Vite site with Navbar, Hero, category strip, Features, How It Works, App Preview, Testimonials, Download CTA and Footer.

It is a **separate project** from the admin dashboard (`ClothMarket-Admin`) and from the Android app and backend. It shares no code with them and makes no API calls, so it needs no backend changes and no CORS settings.

## Tech stack

React 18, Vite 5, Tailwind CSS 3, lucide-react. No other runtime dependencies.

## Run locally

Requirements: Node.js 18.18+ (20 recommended) and npm.

```bash
cd ClothMarket-Website
npm install
cp .env.example .env        # Windows: copy .env.example .env
npm run dev
```

Open http://localhost:5174 (the admin dashboard uses 5173, so both can run together).

```bash
npm run build      # output in dist/
npm run preview    # serve the production build locally
```

## Configuration (all values are public)

Everything configurable lives in `.env` (see `.env.example`) and is read in one file, `src/config/site.js`. Only `VITE_*` values reach the browser, so never put secrets here.

| Variable | Purpose |
|---|---|
| `VITE_APK_URL` | Direct link to the Android APK. Empty = every Download button shows a disabled "APK coming soon" state. Must start with `http://` or `https://` (anything else is ignored) |
| `VITE_APK_VERSION` | Optional version label shown next to the button |
| `VITE_SUPPORT_EMAIL` | Footer contact email (hidden if empty) |
| `VITE_PRIVACY_URL`, `VITE_TERMS_URL`, `VITE_DELETE_ACCOUNT_URL` | Footer legal links, for example your backend's legal pages (each link is hidden if empty) |

Vite bakes these values in at build time. After changing one, rebuild or redeploy.

## APK download link (Cloudflare R2, later)

The website only needs one URL. When your APK is ready:

1. Upload the **signed release** APK to R2.
2. Make that file publicly downloadable. Your app media bucket is private on purpose, so use a **separate public bucket** (with a custom domain or the bucket's public development URL) just for the APK. Do not make the media bucket public.
3. Set `VITE_APK_URL` to that public file URL, for example `https://downloads.example.com/clothmarket-1.0.0.apk`.
4. Rebuild / redeploy the website.

Until step 3, the site shows "APK coming soon" and nothing is broken. To ship a new version later, upload the new file and change only this variable (and `VITE_APK_VERSION`).

## Deploy (Cloudflare Pages or any static host)

| Setting | Value |
|---|---|
| Root directory | `ClothMarket-Website` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Environment variables | the `VITE_*` values above |

It is a single page with in-page anchors, so no redirect rules are needed.

## Before you launch: testimonials

The three reviews in `src/data/content.js` are **sample text** so the layout can be seen. They are not from real users, and each card shows a "Sample" tag. Replace them with real feedback (and set `isSample` to `false`), or remove `<Testimonials />` from `src/App.jsx`. Do not publish invented reviews as real ones.

The phone screens in "App preview" are illustrations built in code (sample names and prices), not screenshots. You can swap them for real screenshots later.

## Project layout

```
index.html                    fonts, SEO and social tags
public/                       logo-mark.png, favicon.png
src/
  main.jsx, App.jsx           page assembly
  index.css                   Tailwind layers, animations, reduced-motion rules
  config/site.js              every configurable value (env)
  data/content.js             nav links, features, steps, testimonials
  hooks/useScrolled.js
  components/
    Navbar, Hero, CategoryMarquee, Features, HowItWorks,
    AppPreview, Testimonials, DownloadCTA, Footer
    DownloadButton.jsx        the one download button used everywhere
    ui/                       Container, Button, Reveal (scroll animation), SectionHeading
    mockups/                  PhoneFrame, FeedScreen, ChatScreen, CallScreen
```

## Design notes

- Palette and type: the app's navy and orange; Bricolage Grotesque for headings and Inter for text (loaded from Google Fonts).
- Motion: scroll reveals, floating cards, slow background blobs, a category marquee and a pulsing call ring. All motion is disabled for visitors who prefer reduced motion.
- Responsive: mobile-first layout, slide-down mobile menu (Escape closes it), app preview scrolls sideways on small screens.
- Accessibility: skip link, visible focus rings, labelled navigation, decorative icons hidden from screen readers.
