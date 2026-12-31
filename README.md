# Nederlands in reels

A swipeable feed of 778 short Dutch A2 clips. Made for Chrome on an iPhone 13.

- `npm run dev` runs it locally (no password), `npm run build` builds it.
- `public/v1/` holds the clips and thumbnails. The files are cached for a year, so put changed clips in a new folder (`v2`) and change the path in `src/main.js`.
- `scripts/wat-vindt-u/` makes the video and reels of the deck Wat vindt u? Waarom?: `script.json` holds the words, then run `audio.mjs`, `render.mjs` and `cut.mjs`. The voice is the Dutch voice of the Mac.
- `scripts/meer-werkwoorden/` holds the words (`script.json`) and pictures (`scenes.js`) of the deck Meer werkwoorden. It uses the same three scripts: give `audio.mjs` the deck name as third argument, the other two read it from the timeline.
- `scripts/situaties/` makes six decks from the Woordenkaart app (restaurant, kledingwinkel, taalles, weer, verhuizen, feest). `decks.mjs` holds the words and sentences, `export.mjs` copies the drawings from the app into `cards.js`, `move.js` makes them move. Use the same three scripts, with `situaties/weer` as the deck name for `audio.mjs`.
- `scripts/spreken/` makes the deck Spreken oefenen: 87 exam questions with a model answer. `reels/spreken-NN.js` holds the words and the drawings of one reel, `kit.js` the drawing box they share. A reel, step by step:
  1. Write or change `reels/spreken-NN.js`. In the answer `|` divides the parts that appear with the voice, `*...*` is a verb and `_..._` a linking word. `scenes` draws the pictures. A new file gets the next free number.
  2. `node scripts/spreken/still.mjs NN` shows it in a few seconds (`work/stills/`), `still.mjs kit` shows the drawing box, `check.mjs NN --draft` checks the words, the layout and the drawings.
  3. `node scripts/spreken/make.mjs NN` speaks, photographs and cuts it into `public/v1/` (about a minute). `check.mjs NN` checks the clip and looks for doubles.
  4. `node scripts/spreken/collect.mjs` puts every finished reel in `src/reels.json`. The deck stays out of the lists as long as it has no reels.
- The voice of Spreken oefenen is Ronnie, a free voice for Piper that runs on your own computer. It is not in this repo. Install it in `scripts/spreken/voice/`: `python3 -m venv venv`, `venv/bin/pip install piper-tts` and unpack `github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/vits-piper-nl_NL-ronnie-medium.tar.bz2` there. `PIPER` (the Python) and `VOICE` (the `.onnx` file) point to another place, `CHROME`, `FFMPEG` and `WORK` do the same for the browser, ffmpeg and the work folder.
- `src/reels.json` lists the reels in feed order, `src/decks.js` the themes. Every deck is a line with a number (its place in `DECKS`); its sections are the stations. The colour of a theme is `[data-line]` in `src/style.css`.
- The navigation has four places: Kijken (the feed), Thema's, Herhalen and Bewaard. The last three are one `<dialog>` that is not modal, filled by `openSheet()` in `src/main.js`.
- `scripts/tiles.mjs` makes the pictures for the lists (`public/v1/ID-t.jpg`) of questions and exercises, from a moment before the answer is on screen. Run it after adding a deck with those; `COVER` in `src/decks.js` picks the picture of a deck.
- `src/filter.js` is the Examen filter: level, number of pictures, not watched, saved. It reads `pics` and `hard` from `src/reels.json`.
- `src/review.js` is Herhalen: watched words come back with the word covered, after 1, 3, 7, 14, 30 and 60 days. A word you did not know starts again at one day. The cover (`.cover` in `src/style.css`) needs the word below 44.7% of the clip, so keep the picture above that line in new decks.
- `middleware.js` asks for a password. Set `SITE_PASSWORD` in Vercel; without it the site stays locked. Changing it logs every browser out. A login lasts 400 days and starts again on every visit.
- What you watched, saved and reviewed stays in the browser (`localStorage`). There is no database.
