# Beloved 2D Café — website design canvas

Website for **2D Café Beloved**, Szent István krt. 4, Budapest — an Asian-inspired café whose
interior is drawn in black ink from floor to ceiling. The concept follows from that: the website
is a comic page.

Published canvas: <https://claude.ai/code/artifact/178ff5f0-cc2e-4637-87ed-1ced7a24ea9e>

## Artboards

| File | What it is |
| --- | --- |
| `Main.dc.html` | Landing page, desktop 1440. The full comic spread — hero, ticker, four signatures, the room gallery with lightbox, visit flow, speech-bubble reviews, short menu, find-us, footer. |
| `Mobile.dc.html` | The same page at 390. Stacked cards, 2-up gallery, 52px hit targets. |
| `Menu.dc.html` | Menu page, desktop 1440. Four working category tabs over one comic menu board. |
| `Palette.dc.html` | Colour direction, type ramp and the rules — plus two alternate directions with their trade-offs. |
| `canvas.json` | Single-page layout, artboard titles and the five briefing notes. |

## Visual system

Ink `#1A1510` on paper `#F7F5EC`, with `#EEEBE1` for alternating bands and `#D3D1CA` for
hairlines. Two accents share one lightness and one chroma and differ only in hue —
matcha `#95CA68` (oklch .78 .14 132) and soufflé `#FF937E` (oklch .78 .14 32) — with
butter `#ECD78A` as a tertiary. Colour is spot colour: it fills shapes, never body text.

Every panel carries a 3px ink border and a hard offset shadow; there are no soft shadows
anywhere. Illustration is line only, shaded with halftone dots. Type is Bricolage Grotesque 800
for headlines, Instrument Sans for body, Caveat for margin notes.

The structural vocabulary — split hero, pill CTAs, uppercase micro-labels, 26px rounded outer
card — is carried over from the Gabs Loft canvas at the repository root.

## What moves

- **On scroll** — every block fades and lifts in via `IntersectionObserver`; the hero line art
  draws itself with `pathLength="1"` stroke-dashoffset. The hidden state is gated behind a `js`
  class added on mount and a 2.8s safety sweep, so nothing can ever be left invisible.
- **On click** — a room panel opens as a comic lightbox: burst, pop-in, a sound-effect word.
  The overlay is positioned inside the gallery section rather than fixed, so it lands where the
  panel was.
- **Splash colour** — the nav toggle floods the flat panels with the accents and empties them
  again, which is the café's own black-and-white premise made interactive.
- Ticker strip, jiggling pancake and the blinking open-dot run continuously.
- All of it is switched off under `prefers-reduced-motion`.

## Before this goes live

Instagram was unreachable from the build environment, so **no real photo was pulled**. Every
illustration is an original line drawing sized to its slot; corner ticks mark the ones meant to
become photographs. The address and walk-ins-only policy are well corroborated. These are not:

- **Opening hours** — two public listings disagree on the weekend opening (09:00 vs 10:00).
  The page currently shows Mon–Thu 09:00–21:00, Fri–Sun 10:00–22:00.
- **Prices** — read off a public listing dated February 2026, not from the café. Every one needs
  confirming against the counter board.
- **Phone, email, Maps link, allergens** — bracketed throughout.
- **Reviews** — draft copy, labelled as such on the page. Replace word for word or delete the
  section.
- **Menu items** — only the confirmed items are written out. The rest are `[BRACKETED]` rows
  waiting on the real board.

Copy is in English, which is what the café's own bio and its audience use. A Hungarian version is
a copy pass, not a layout change.

## Rebuilding the canvas

Run `/design` in Claude Code to re-extract the canvas helper, then re-seed from these sources
and republish to the same artifact URL.
