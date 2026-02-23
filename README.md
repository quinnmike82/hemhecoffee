# Hẻm Hè - Coffee + Photobooth Website

Production-ready static website for **Hẻm Hè** built with **Next.js (App Router) + TypeScript + TailwindCSS**.

## Why This Stack

- `Next.js App Router`: SEO-friendly metadata, clean routing, and static-ready deployment.
- `TypeScript`: safer maintenance for structured content (menu, gallery, config).
- `TailwindCSS`: fast, consistent UI system with reusable components.

No backend is used. All content is static and editable via config/data files.

## Features

- Mobile-first responsive layout
- Home, Menu, Photobooth, Gallery, Contact pages
- Data-driven menu with category filters + search
- Lightbox modal gallery (space + drinks/snacks + photobooth frames)
- Centralized brand/content config in one file
- SEO metadata + Open Graph image placeholder
- `robots.ts` + `sitemap.ts`
- Accessible semantic markup and alt text

## Prerequisites

- Node.js 18.18+ (or 20+)
- npm 9+

## Install and Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Production build:

```bash
npm run build
npm run start
```

## Project Structure

```text
app/
  contact/page.tsx
  gallery/page.tsx
  menu/page.tsx
  photobooth/page.tsx
  globals.css
  layout.tsx
  page.tsx
  robots.ts
  sitemap.ts
components/
  CTAButton.tsx
  Container.tsx
  Footer.tsx
  HighlightCards.tsx
  LightboxGallery.tsx
  MenuExplorer.tsx
  Navbar.tsx
  SectionHeader.tsx
  SocialProofStrip.tsx
data/
  galleries.ts
  menu.ts
  photobooth.ts
public/
  images/
    og-hem-he.svg
    space/
    drinks/
    snacks/
    photobooth/
site.config.ts
package.json
tailwind.config.ts
```

## Content Editing Guide

### 1) Brand info / links / address / hours

Edit:

- `site.config.ts`

You can change:

- brand name
- tagline
- address
- opening hours
- phone
- Facebook / Instagram / Maps links
- booking CTA link
- map embed URL
- SEO defaults

### 2) Menu items

Edit:

- `data/menu.ts`

Each item supports:

- `name`
- `price`
- `description`
- `category`
- `tags`
- `image` (optional)
- `mostLoved` (badge)

### 3) Photobooth flow/packages/frames

Edit:

- `data/photobooth.ts`

### 4) Gallery images

Edit:

- `data/galleries.ts`

### 5) Replace placeholder images

Drop your files into:

- `public/images/space`
- `public/images/drinks`
- `public/images/snacks`
- `public/images/photobooth`

Then update paths in the data files if filenames change.

## Deployment

### A) GitHub (repo init + commits)

```bash
git init
git add .
git commit -m "feat: initial Hem He cafe static site"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

### B) Vercel

Option 1: One-click (recommended)
1. Go to `https://vercel.com/new`
2. Import your GitHub repository
3. Framework preset: **Next.js** (auto-detected)
4. Click **Deploy**

Option 2: Vercel CLI

```bash
npm i -g vercel
vercel
```

For production:

```bash
vercel --prod
```

## Notes

- Update `metadataBase` in `app/layout.tsx` with your real domain after deploy.
- Update `baseUrl` in `app/sitemap.ts` and sitemap URL in `app/robots.ts`.
