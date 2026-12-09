# Technical checklist before going live

Internal notes, not published (the deploy workflow skips `_notes`).
Nothing here is urgent while the site lives on GitHub Pages - it all becomes
relevant when the site moves to the customer's hosting.

---

## Self-host the fonts -- **done 04/Dec/26**

The four pages used to load Inter from `fonts.googleapis.com`, so every visitor's
browser contacted Google and handed over its IP address. A Munich court
(LG München I, 2022) awarded damages over exactly this, and a wave of warning
letters followed in Germany.

Inter now lives in `assets/fonts/`: one variable woff2 per subset (weight 100-900),
wired up by `assets/fonts/inter.css` with the original `unicode-range` rules, plus
the OFL licence text the font's licence requires us to ship alongside it. No
external request remains, and the pages look exactly as before.

Nine static weights became seven subset files, 218 KB in the repository, of which a
German visitor downloads 48 KB and a Russian one 67 KB. Italic was dropped -- the
markup never used it.

Note: the frozen snapshots under `/v/` still carry the old Google link. They are
internal review copies and are deliberately never rewritten; the production site
will not contain them.

---

## Remove Google Analytics -- **done 09/Dec/26**

`G-YXCQMW2BWN` was added on our own initiative; the customer never asked for it.
Removed from every page together with the privacy policy, which now states that
the site sets no cookies and runs no tracking. If Hermann wants visitor numbers,
use the hosting's log statistics: anything that sets cookies would make the
policy wrong and bring back the consent banner.

---

## Build Tailwind instead of loading the CDN -- **before launch**

Both pages pull `cdn.tailwindcss.com`, which compiles styles in the visitor's
browser: ~300 KB of JavaScript, a delay before first paint, and a dependency on
someone else's service. Build a static stylesheet once (10-20 KB) and commit it.
1-2 hours.

---

## Move the remaining images off wirthsim.com -- **before launch**

The logo and the application screenshot still load from the old site. If it is
switched off, both disappear. Copy them into `assets/` like the video and the PDFs.

---

## SEO basics -- **before launch**

None of this exists yet: meta description, Open Graph tags (no link preview in
WhatsApp or LinkedIn today), favicon, `sitemap.xml`, `robots.txt`. 3-5 hours.

## Language URLs for search engines -- **deferred by Hermann 09/Dec/26**

All six languages share one address; the language is switched by script and kept
in localStorage. Search engines will only ever index the German version. Making
the other languages findable means separate paths (`/en/`, `/fr/`, …) plus
hreflang markup - an architecture change, 6-10 hours.

Hermann's answer: he will check a couple of months after launch how well Google
finds the site in the supported languages, and decide then. Two things follow:

- Set up Google Search Console at launch (part of the SEO basics), so there is
  data on queries and countries when he looks.
- Expect the result in advance: a search in English or French will mostly not
  find the site, because Google sees only German. That is the architecture, not
  a ranking problem, and the answer to it is this job.

---

## Redirects from the old addresses -- **before launch**

`produkt.html`, `dokumentation.html`, `download.html`, `wirthsim-68.html` and the
`home-news/*` pages are linked from outside and sit in Google's index. Without
redirects they all turn into 404s.

---

## Check the Web3Forms limits -- **before launch**

The download form runs on the free tier, capped at 250 submissions per month.
Fine for now; worth watching once the site is public. The contact page added on
08/Dec/26 draws on the same quota.

---

## Convert the MovieDoc videos to MP4 -- **during the move, confirmed by Hermann 09/Dec/26**

Hermann reported (slide 10 of his 08/Dec/26 changes) that the MovieDoc films no
longer open on Windows: error `0xC00D5212`, codec not supported.

Cause, checked on two archives: every film is Microsoft Video 1 (`CRAM`), a codec
from the early 1990s that the current Windows media player dropped. The files are
intact. Typical stream: 1436x848, 15 fps, no audio.

Scope: 16 archives on `wirthsim.com/files/theme-src/Moviedoc/`, 673 MiB together.
Zip squeezes CRAM about tenfold, so they unpack to roughly 7 GB of AVI, around
100 films.

Test on `1.WirthSim Basis/Erstes Layout.avi`: 48.6 MB became 2.0 MB, same size,
frame rate and length, UI text as sharp as the original at 2x zoom. About 20 s per
two-minute film. Expect roughly 300 MB for all of them.

    ffmpeg -i in.avi -c:v libx264 -preset slow -crf 20 -tune stillimage \
           -vf "scale=trunc(iw/2)*2:trunc(ih/2)*2" -pix_fmt yuv420p \
           -movflags +faststart out.mp4

The scale filter keeps both sides even, which yuv420p requires; the two films
checked were even already. Repack with the same archive names and folder layout,
keep the `.xml` example layouts, drop `Thumbs.db`. Hand one archive to Hermann to
open on Windows before running the rest, then update the sizes in `TOPICS` and
`BASE` in `tools/build-docs-page.js`.

Waits for the new hosting on purpose: 300 MB does not belong in git history, and
on Metanet the archives simply replace the old ones.

---

## Drop the "wirthsim.com" link from the footer -- **at launch**

The footer links to `https://wirthsim.com` as "the old site". Once the new site
lives on that domain the link points at itself.
