# Gabs Loft Extension — website design canvas

Two complete website directions for **Gabs Loft Extension** (loft conversions, London),
built on one shared sales-psychology structure so the client chooses a look, not a strategy.

Published canvas: <https://claude.ai/code/artifact/d6ca73e0-be40-4976-a911-b947de812269>

## Artboards

| File | What it is |
| --- | --- |
| `Main.dc.html` | Direction A — Bold Editorial, desktop 1440. Cream / ink / mustard, Space Grotesk + Archivo. |
| `MobileA.dc.html` | Direction A, mobile 390. |
| `DirectionB.dc.html` | Direction B — Warm Craft, desktop 1440. Parchment / espresso / orange, Saira Condensed + Karla, paper grain. |
| `MobileB.dc.html` | Direction B, mobile 390. |
| `Dormer.dc.html` | Service detail — rear dormer. The template for all five loft types. |
| `About.dc.html` | About & crew. |
| `Quote.dc.html` | Quote flow — working three-step form with reassurance rail. |
| `ThankYou.dc.html` | Post-conversion thank-you page. |
| `canvas.json` | Two-page canvas layout, artboard titles and the six briefing notes. |

The canvas has two pages: **Landing pages — A & B** (the four artboards above the line)
and **Subpages — Direction A** (the four below). The subpages are built in Direction A
only; re-skinning them to B is a palette-and-type swap, not a structural change.

Both landing-page artboards are interactive: the before/after comparison drags, the FAQ rows
open. The quote flow steps through its three stages and its house-type pills select. Every
artboard carries a brand-accent tweak; the landing pages add an on/off switch for the
scarcity band.

## Shared section order (the sales-psychology spine)

1. Hero — one offer, one CTA, risk reversal directly beneath it
2. Trust bar — guarantee, Building Control, Party Wall, liability cover
3. Before & after — draggable comparison, the strongest proof asset in this trade
4. Move vs extend — loss aversion and anchoring against stamp duty, agent fees, removals
5. Loft types — price-from anchoring, plus "we tell you if the answer is no"
6. Process — five named steps with durations, to kill ambiguity aversion
7. Reviews and crew — social proof plus a falsifiable offer of a reference address
8. Guarantee — risk reversal as its own block, immediately before the ask
9. FAQ — objection handling, so nobody has to phone to find out
10. Close — micro-conversion (postcode + phone), honest scarcity, contact details

## Subpage rationale

- **Service detail** disqualifies as loudly as it qualifies, and puts what the price excludes
  next to what it includes — the competing cheap quote is cheap for reasons that belong here.
- **About** answers the trade's real objection: who will be in my house for eight weeks.
- **Quote flow** asks cheap questions first and contact details last, after two steps of
  invested effort; email is explicitly optional.
- **Thank you** kills post-decision doubt with times attached and seeds the neighbour referral
  while goodwill is highest.

## Before this goes live

Every business-specific fact is a `[BRACKET]` placeholder — nothing was invented.
Photos are marked slots naming the exact crop and subject; the Facebook page was
unreachable from the build environment, so no images were pulled from it.
Testimonials are draft copy and are labelled as such on the page — replace them with
real reviews word for word, or remove the section.

## Rebuilding the canvas

Run `/design` in Claude Code to re-extract the canvas helper, then re-seed from these
sources and republish to the same artifact URL.

## Skills in this repo

`.claude/skills/gauntlet-loop/` — the **gauntlet loop** skill, vendored from
[robonuggets/gauntlet-loop](https://github.com/robonuggets/gauntlet-loop) (CC BY 4.0).

Run `/gauntlet-loop <goal>` in Claude Code. It offers two or three concrete quality bars —
named, fetchable, comparable — you pick one, and it hands back a single ~150-word prompt to
paste into a fresh session. That prompt splits the work into judgeable pieces and runs a
builder plus a separate harsh critic on each, comparing blind against the bar until the work
wins. Useful here for pushing an artboard against a specific real site rather than against
a rubric. See `.claude/skills/gauntlet-loop/ATTRIBUTION.md` for credit and licence.
