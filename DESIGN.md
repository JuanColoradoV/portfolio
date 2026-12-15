# DESIGN.md

Visual system for the evidence portfolio, now on the [jc_] brand. Register: brand. Risk budget: high.

## Brand: [jc_] (approved 2026-12-14)

Personal brand of Juan David Colorado: warm but sure, friendly, fair, loyal; builds trust. Source: Figma `wJAOjkHWyeIG3fAVkcESq7`, page "Manual de marca [jc_]". Assets and tokens live in `assets/brand/`, `assets/fonts/` (Geist, Geist Mono, OFL license) and `css/jdc-tokens.css` + `css/jdc-brackets.css`, which every page loads before its own CSS.

Rule: **red is code syntax (brackets, cursor, CTA) · ink is letters · amber is evidence only.**

| Token | Value | Use |
|---|---|---|
| `--jdc-ink` | `#17140F` | Dark surfaces, text on paper |
| `--jdc-paper` | `#F4EFE6` | Light surfaces, text on ink and on Colorado |
| `--jdc-colorado` | `#C23E22` | Fills, brackets, links on paper (4.58:1 with paper) |
| `--jdc-colorado-hover` | `#A8341C` | Hover on fills |
| `--jdc-colorado-on-ink` | `#E0674A` | Colorado text and nav brackets on ink (5.4:1) |
| `--jdc-text-soft` / `--jdc-on-ink-soft` | `#6B6358` / `#B8AFA2` | Secondary text on paper / on ink |
| `--jdc-amber`, `--jdc-amber-on-paper` | `#E9A23B`, `#8A5A12` | Evidence marker only |

`preview.css` (`--ink`, `--paper`, `--acid*`) and `case-v2.css` (`--case-*`) alias these tokens, so one change recolors the site. Text on a Colorado fill is paper, never ink (ink on Colorado is 3.4:1). Per-case accents stay: HaloPT sage, Bruja violet.

## Typography

- **Geist** for sans and display: 600, tracking `-0.04em`, line-height about 1.0 to 1.1.
- **Geist Mono** for labels, eyebrows, nav, buttons and data.
- **Brygada 1918** is kept only for the long testimonial quote (`.voice--lead`).
- Exception: `ds-halopt.html` specimens keep Newsreader, HaloPT's product serif.

## Brackets `[ ]`

`<span class="jdc-br">...</span>` draws brackets with borders (they scale with the font). Use with restraint, at most one per reading line:

1. the active nav item (`aria-current` on the home page, `nav__link--active` on cases);
2. `[Case 01]` labels on Selected work;
3. one hero word, `[build]`, followed by the `.jdc-cursor` underscore (blinks twice, then stays);
4. the proof number on a card (`[9 of 10]`).

Never decoration, never long phrases, never amber. Reduced motion removes the animations.

## The receipt — signature component

The one element the whole site is built around. Any quantitative claim renders as a receipt.

```
CLAIM        Ten filters → one prompt          ← display, large
─────────────────────────────────────────
EVIDENCE     9 of 10 participants              ← mono label, Geist value
METHOD       Unmoderated prototype test, Maze
SAMPLE       n = 10 · directional, not statistical
CAVEAT       The tenth never realised they      ← always present
             could prompt at all
```

Rules:

1. **Every receipt carries a CAVEAT row.** No exceptions. A receipt without a caveat is marketing.
2. Numbers appear as ratios (`9 of 10`), never as derived percentages that hide the sample.
3. Built on `<details>`/`<summary>` so it works without JavaScript. Open transition animates `grid-template-rows`, never `height`.
4. The amber marker sits on the trigger. Amber anywhere means openable.

## Layout

- Asymmetric. 70/30 and 62/38 splits. Never centered stacks.
- Display type is allowed to break its container and bleed past the grid edge.
- Ink sections are full-bleed, edge to edge, no rounded outer corners.
- Rhythm through variation: 140px between movements, 16px inside a receipt.
- Cards only where they are genuinely the right affordance. Receipts are not cards.

## Motion

- Entrance: staggered reveal, 60ms between siblings, `cubic-bezier(0.22, 1, 0.36, 1)`.
- Receipts open on `grid-template-rows: 0fr → 1fr`.
- No bounce, no elastic, no parallax on text.
- Everything collapses under `prefers-reduced-motion: reduce`.

## Bans, specific to this site

- No stat strip. Big-number-small-label-three-across is the SaaS hero template and is rejected by name.
- No gradient text, no `background-clip: text`.
- No glassmorphism.
- No fabricated imagery. Real project artifacts, redacted diagrams, and honest data visualisation only. A generated product screenshot presented as work is disqualifying on a site whose entire premise is verifiability.
- No repeated tiny uppercase kickers above every section. Mono labels belong to receipts, where they carry meaning.
