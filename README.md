<a href="https://juancoloradov.github.io/portfolio/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/readme/banner-dark.png">
    <img alt="[jc_] Juan David Colorado — Senior Product Designer who ships the front-end too." src=".github/readme/banner-light.png">
  </picture>
</a>

<p>
  <a href="https://juancoloradov.github.io/portfolio/"><b>Live site</b></a> ·
  <a href="https://juancoloradov.github.io/portfolio/#work">Case studies</a> ·
  <a href="https://juancoloradov.github.io/portfolio/assets/Juan_David_Colorado_CV.pdf">Resume (PDF)</a> ·
  <a href="https://linkedin.com/in/juan-david-colorado-vargas-470b20122">LinkedIn</a> ·
  <a href="https://behance.net/juancolorado">Behance</a>
</p>

I design healthcare and AI products, and I build them too. This repository is the whole portfolio: every page, token, and interaction, written by hand. No framework, no bundler, no `package.json`. What you see here is what ships.

## The idea: every number opens

A portfolio full of percentages asks you to trust it. This one shows its work. Any quantitative claim renders as a **receipt**: open it and you get the evidence, the method, the sample, and a caveat. The caveat row is never optional.

```
CLAIM      Ten filters → one prompt
EVIDENCE   9 of 10 participants
METHOD     Unmoderated prototype test
SAMPLE     n = 10 · directional, not statistical
CAVEAT     The tenth never realised they could prompt at all
```

Receipts are built on `<details>`/`<summary>`, so they work with JavaScript off.

## Quality receipt

The site holds itself to the same rule as the cases: a number comes with its method and its caveat.

```
CLAIM      100 · 100 · 100 · 100
           performance · accessibility · best practices · SEO
EVIDENCE   Mobile: 100 on all four in 3 of 3 runs · desktop: 100 on all four
           LCP 0.9 s mobile / 0.3 s desktop · CLS 0 · TBT 0–30 ms
           37 requests · 1.7 MB transferred · 0 runtime dependencies
METHOD     Lighthouse 13.8, live home page, default mobile and desktop presets
SAMPLE     Home page only · 15 Dec 2026 · lab data, not field data
CAVEAT     Simulated throttling flatters real phones on slow networks, and
           most of the weight is the hero video. Desktop flagged one
           accessible-name mismatch on the logo link; fixed the same day.
```

## Selected work

| Case | What it shows |
|---|---|
| [Universal Login](https://juancoloradov.github.io/portfolio/case-universal-login.html) | One identity across every practice: five flows and an admin-led migration (Symplast) |
| [Symplast design system](https://juancoloradov.github.io/portfolio/case-symplast.html) | Figma variables → tokens → React, two brands from one switch |
| [AI Assistant](https://juancoloradov.github.io/portfolio/case-ai-recorder.html) | A 41-response survey turned into a redesign of a clinical note recorder |
| [HaloPT](https://juancoloradov.github.io/portfolio/case-halopt.html) | A clinical design system shipped as a real product ([reference](https://juancoloradov.github.io/portfolio/ds-halopt.html)) |
| [pd-design-team](https://juancoloradov.github.io/portfolio/case-pd-design-team.html) | A product-design team written as skills for AI agents |
| [Solving AI](https://juancoloradov.github.io/portfolio/case-solving-ai.html) | A validation culture for AI products: first, prove it |
| [Bruja Mística](https://juancoloradov.github.io/portfolio/case-bruja.html) | Identity from logo to label, plus the shop |

More on the [live site](https://juancoloradov.github.io/portfolio/#work): NVIDIA supply-chain AI, Bucket.io, YMA / Smartel, Recruiting Concierges and Arquimadera.

## The brand: [jc_]

The mark is the system. Brackets and the cursor are code syntax; the letters are design. One rule holds everywhere: **red is syntax, ink is letters, amber is evidence.**

| Token | Value | Use |
|---|---|---|
| `--jdc-ink` | `#17140F` | Dark surfaces, text on paper |
| `--jdc-paper` | `#F4EFE6` | Light surfaces, text on ink |
| `--jdc-colorado` | `#C23E22` | Brackets, cursor, CTAs (4.58:1 on paper) |
| `--jdc-colorado-on-ink` | `#E0674A` | Colorado on dark surfaces (5.4:1) |
| `--jdc-amber` | `#E9A23B` | Evidence markers only |

Type is **Geist** and **Geist Mono**: one family in two modes, design and code. Brackets are drawn with CSS borders (`.jdc-br`), so they scale with the text and never come from a font. The full system lives in [`css/jdc-tokens.css`](css/jdc-tokens.css), [`css/jdc-brackets.css`](css/jdc-brackets.css) and [`DESIGN.md`](DESIGN.md).

## How it is built

- **Zero dependencies.** Vanilla HTML, CSS and JavaScript. Open `index.html` and it runs.
- **Tokens first.** Every page loads the brand tokens before its own CSS, and older stylesheets alias them, so one change recolors the site.
- **Accessible by default.** Semantic landmarks, a skip link, visible focus, `aria-current` from a scroll-spy, WCAG AA contrast on every text pair, and `prefers-reduced-motion` respected throughout.
- **Fast.** WebP with fallbacks through `<picture>`, lazy media below the fold, explicit dimensions to keep layout shift near zero, animation on `transform` and `opacity` only.
- **Locked down.** Pages ship a Content Security Policy that allows only same-origin scripts, styles, fonts and media.
- **The resume is part of the system.** [`assets/Juan_David_Colorado_CV.pdf`](assets/Juan_David_Colorado_CV.pdf) is printed from the site's own styles by [`scripts/export_cv.py`](scripts/export_cv.py), not exported from a word processor.

## Structure

```
index.html              home: hero, selected work, experience, contact
case-*.html             one page per case study
ds-halopt.html          HaloPT design-system reference
note-first-prove-it.html
css/jdc-tokens.css      brand tokens + Geist faces
css/jdc-brackets.css    [ ] bracket and _ cursor components
css/preview.css         home page
css/case-v2.css         case-study layout
js/                     scroll-spy, hero reel, progressive enhancement
assets/brand/           logo, favicon, icons, OG image
DESIGN.md · PRODUCT.md  design system and product brief
```

## Run it locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

The site deploys to GitHub Pages from the `gh-pages` branch.

---

© Juan David Colorado Vargas. All rights reserved: case-study text and images are not licensed for reuse. Geist and Geist Mono are used under the [SIL Open Font License](assets/fonts/GEIST-OFL-LICENSE.txt).
