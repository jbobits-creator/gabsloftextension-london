# Matilda Bouciguez — Spanish tutor

A one-page site for a Valencia-based Spanish tutor teaching English speakers.
The page is written in English, since that is the language its visitors read.
It follows the motion and layout language of the reference template: warm cream
ground, coral accent, deep navy contrast bands, oversized asymmetric corner
radii, and content that clips into place as you scroll.

```
index.html              the page
assets/css/styles.css   tokens, layout, motion
assets/js/main.js       reveals, nav, process rows, FAQ, form
tools/build-single.mjs  bundles all three into one self-contained file
dist/                   the bundled single-file build
```

Open `index.html` in a browser — there is no build step and no dependencies.
`node tools/build-single.mjs` regenerates `dist/` for hosts that only take a
single file.

## The animations

| Where | `data-anim` | What happens |
| --- | --- | --- |
| Hero, section headings | `slide` | Content sits shifted left behind a clip at the container's left edge, then slides right into place while fading up. |
| Rate panel, goals panel | `wipe` | The panel grows out of a vertical line, left to right. |
| Cards, stats, process rows | `rise` | Lift and fade, staggered down the group. |
| Photos and video | `zoom` | The frame unveils top to bottom while the image settles from a slight scale. |

Reveals fire once, on scroll, via `IntersectionObserver`. Stagger is set per
element with an inline `--d` custom property. Everything else — the navy sweep
on the process rows, the testimonial tints, button lifts, the FAQ chevron — is
CSS `:hover` / state.

Two things worth knowing if you edit the motion:

- **Never put a collapsing clip on the observed element.** Chromium's
  `IntersectionObserver` accounts for the target's own `clip-path`, so an
  element clipped to zero area reports a ratio of `0` forever and never
  reveals. `wipe` and `zoom` therefore clip a *child*; the observed box stays
  full size. `slide` clips only its left edge (`inset(-40px -100vw -40px 0)`),
  which keeps the box intact and lets button shadows escape.
- `prefers-reduced-motion: reduce` drops every transition and reveals
  everything immediately.

## Jump links and the sticky header

The header stays on screen, so an in-page link would otherwise park its target
underneath it. `main.js` measures the header and publishes the height as
`--header-h`; anchor targets subtract it through `scroll-margin-top`.

`#contact` needs more than that: its card is lifted above its own section with
a transform (`--card-lift`), so the anchor clears the header *and* the lift,
which is what puts the whole form in view. If you change the header's height or
the card's lift, both live in one place at the top of `styles.css`.

## Replacing the placeholders

Anything shown with a dotted underline or in `[square brackets]` is a
stand-in — real numbers, prices, reviews and contact details were not invented.
Search the markup for `class="ph` to find them all.

**Copy and facts**

- Years teaching, lessons taught, students, average rating (`Quick Stats`)
- All three package prices and the hourly rate
- Lesson length, video platform, and which exam you prepare people for
- Weekend availability and time zones
- Email, phone, and the three social links in the footer

**Testimonials** — three empty cards in `What Students Say`, each with a name,
a role and a quote to fill in. Please use real reviews from real students.

**Photos and video** — six slots, each marked in the markup with an HTML
comment showing exactly what to paste in. Replace the `<div class="slot">`
inside each `<figure class="media">`:

```html
<!-- photo -->
<img src="assets/img/hero.jpg" alt="Matilda teaching an online Spanish lesson"
     width="1200" height="900">

<!-- video -->
<video src="assets/img/intro.mp4" poster="assets/img/intro-poster.jpg"
       controls playsinline preload="metadata"></video>
```

The frames keep their aspect ratios, so nothing shifts when you swap the real
media in. Drop the files into `assets/img/`. The Package Options band only
darkens its backdrop once a real image is present, so the card stays readable.

**The contact form** posts nowhere. Point it at a form service (Formspree,
Netlify Forms, or similar) before the site goes live — until then it validates
and tells the visitor to email instead.
