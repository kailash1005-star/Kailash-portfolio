# Portfolio — Kailash Selvan

Static site. No build step, no dependencies.

## Files

    index.html            start page
    styles.css            design system + all styling
    app.js                nav, scroll reveal, counters, progress bar, logo fallbacks
    portrait.jpg          portrait used in the hero card
    cv.pdf                CV, linked from the "Download CV" button
    favicon.svg
    404.html
    impressum.html        legal notice (German law, § 5 DDG)
    datenschutz.html      privacy policy (GDPR)
    robots.txt
    sitemap.xml
    firebase.json         Firebase Hosting config
    work/                 five case study pages

## Design system

`styles.css` is organised as a token layer followed by components. Change the
palette in the `:root` block at the top and everything follows.

    --bg / --surface      near-white canvas, pure-white cards
    --ink / --body        text
    --accent  #B45309     deep amber, safe for text on white
    --accent-2 #E29B37    bright amber, graphics only
    --teal    #0F766E     deep teal, safe for text on white
    --teal-2  #14B8A6     bright teal, graphics only
    --sh-1..4             the four elevation steps

The bright brand colours are for SVG fills and strokes. They do **not** have
enough contrast for text on white, which is why the deep pair exists — keep
that split when adding anything new.

The inline SVG diagrams use the same palette as hard-coded values
(`#D98324`, `#0D9488`, `rgba(20,22,26,…)` hairlines). If you retheme, they
have to be updated with the CSS.

Page chrome (`.nav` and `.foot`) is duplicated across every page rather than
injected, so a change to either has to be made in all nine HTML files.

## Deploy to Firebase

    npm install -g firebase-tools
    firebase login
    firebase use --add          # pick or create the project
    firebase deploy

`firebase.json` is already set up: it serves this folder, uses `404.html`
for missing pages, and sets cache headers.

## Local preview

    python -m http.server 8765

Then open <http://127.0.0.1:8765>. Note that `404.html` is only served for
missing pages by Firebase Hosting, not by the Python server.

## Before you publish

1. `impressum.html` — fill in street address, tax number, VAT number.
   Required by German law for a business website. Publishing without a
   complete Impressum can draw a formal warning letter (Abmahnung).
2. `datenschutz.html` — name your hosting provider, add the date, and
   check the section on fonts.
3. `robots.txt` and `sitemap.xml` — replace REPLACE-WITH-YOUR-DOMAIN.
4. `cv.pdf` — replace whenever the CV changes.

## Note on external resources

Fonts load from Google Fonts and stack logos from a CDN. Both send the
visitor's IP address to a third party, which is why the privacy policy
mentions them. To avoid that entirely, download the font files and the
logo SVGs, host them in this folder, and update the references in
`styles.css` and `index.html`.

Logos that fail to load fall back to a monogram tile, so a blocked CDN
degrades cleanly rather than leaving gaps.
