# Nederlands in reels

A swipeable feed of 409 short Dutch A2 clips. Made for Chrome on an iPhone 13.

- `npm run dev` runs it locally (no password), `npm run build` builds it.
- `public/v1/` holds the clips and thumbnails. The files are cached for a year, so put changed clips in a new folder (`v2`) and change the path in `src/main.js`.
- `src/reels.json` lists the reels in feed order, `src/decks.js` the themes.
- `middleware.js` asks for a password. Set `SITE_PASSWORD` in Vercel; without it the site stays locked. Changing it logs every browser out.
- What you watched and saved stays in the browser (`localStorage`). There is no database.
