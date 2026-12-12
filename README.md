# Influencer Portfolio — React + Vite

Black-and-white editorial portfolio with separate routes: `/`, `/about`, `/photos`, `/videos`, `/collaborations`, `/contact`, plus a custom 404.

## Setup
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview
```

## Customize (almost everything lives in `src/data.js`)
- **Name, tagline, intro, Instagram, email:** `site` object.
- **About text, niches, statement, audience stats:** `site.about`. Stats are "—" placeholders; enter only real numbers.
- **Photos:** add `{ id, src, title, category }` to `photos`. Filters build themselves from the categories. Put images in `src/assets/` and import them, or use a URL.
- **Videos / Instagram Reels:** add entries to `videos`. `src` is a direct `.mp4` URL (or a file in `public/`, e.g. `/clip.mp4`); `externalUrl` is the link to the Reel or video page. The sample uses a public demo clip, so it needs internet access.
- **Collaborations:** edit `collabs` (placeholders, no real brands included).
- **Hero image:** the first photo in `photos`. **About portrait:** `site.portrait`.
- **Colors / fonts:** CSS variables at the top of `src/style.css`; fonts load from Google Fonts in `index.html`.

## Notes
- Animations use Framer Motion and respect `prefers-reduced-motion`.
- Deploying: `public/_redirects` (Netlify) and `vercel.json` make deep links like `/photos` work on refresh.
- The page title in `index.html` should be updated with your name.
