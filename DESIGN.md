---
name: J P T Tiling Illawarra
description: Architectural basalt-and-limestone tiling studio showcase for J P T (@jpt_tilingillawarra) across Illawarra & South Coast NSW.
colors:
  basalt-obsidian: "#0b0c0e"
  charcoal-honed: "#14161a"
  slate-thumb: "#2b2e35"
  limestone-raw: "#f2efe9"
  limestone-card: "#e8e3d9"
  travertine-muted: "#a9a49a"
  brass-trowel: "#c89b62"
  brass-bright: "#d8ae78"
  brass-on-light: "#8b6332"
  membrane-cobalt: "#1e7bc4"
  ink-on-light: "#121316"
typography:
  display:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "clamp(2.6rem, 6.1vw, 5.6rem)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "clamp(1.85rem, 3.6vw, 3.25rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  statement:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "clamp(1.5rem, 3vw, 2.85rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Manrope, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "normal"
  label:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.08em"
  micro:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "0.6875rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.14em"
  badge:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "0.625rem"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "0.14em"
  cursor:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "0.5625rem"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "0.16em"
rounded:
  none: "0px"
  xs: "2px"
  sm: "4px"
  pill: "9999px"
spacing:
  gutter: "16px"
  section-y: "96px"
components:
  button-primary:
    backgroundColor: "{colors.brass-trowel}"
    textColor: "{colors.basalt-obsidian}"
    rounded: "{rounded.xs}"
    padding: "16px 28px"
  button-primary-hover:
    backgroundColor: "{colors.brass-bright}"
---

# Design System: J P T Tiling Illawarra

## Overview

**Creative North Star: "The Honed Basalt & Grout-Grid Monograph"**

J P T Tiling Illawarra is presented as an architectural surface atelier rather than a generic trade directory. The interface pairs deep honed basalt (`#0b0c0e`) with alternating raw limestone (`#f2efe9`) chapters separated by calibrated 1px grout-line hairlines. Motion behaves like rectified stone slabs gliding into laser-true alignment under Lenis smooth scroll and GSAP ScrollTrigger.

**Key Characteristics:**
- Rectified architectural geometry (`0px–4px` sharp corners, zero bubbly SaaS cards)
- Contrast alternation between obsidian wet-area studio chapters and raw limestone portfolio galleries
- Burnished trowel-brass (`#c89b62`) reserved strictly for primary actions, active laser lines, and key craft markers
- Waterproofing membrane cobalt (`#1e7bc4`) reserved strictly for the technical AS 3740 wet-area cutaway

## Colors

Dark honed basalt anchors hero and technical waterproofing sections while raw limestone opens the daytime portfolio gallery for crisp architectural photography contrast.

## Typography

`Bricolage Grotesque` commands headlines with tight `-0.035em` architectural tracking (`clamp` scales capped at `5.75rem`); `Manrope` carries readable 65ch body copy; `JetBrains Mono` renders real site specifications (`1:80`, `AS 3740`, `0466 226 675`, NSW coordinates).

## Layout

12-column grout-grid discipline with generous section pacing (`py-24` to `py-36`), responsive mobile stacking (`< lg` disables horizontal pinning for effortless touch scrolling), and zero horizontal overflow.

## Elevation & Depth

Surfaces separate via tonal contrast (`#0b0c0e` vs `#14161a` vs `#f2efe9`) and crisp 1px mortar hairlines rather than heavy drop shadows.

## Shapes

Sharp rectified slab edges (`2px`–`4px`) on media frames and primary buttons; pill geometry reserved solely for compact filter chips and live indicator tags.

## Components

Magnetic brass CTA buttons, pinned 4-act discipline switcher, interactive Camden screed-to-tile before/after slider, exploded 4-layer waterproofing stack, horizontal project reel with modal inspector, and interactive site-measure quote builder.

## Do's and Don'ts

- **Do** preserve real `@jpt_tilingillawarra` photography with authentic Illawarra suburb labels (Thirroul, Shellharbour, Camden, Primbee).
- **Do** keep all scroll-revealed content visible by default if reduced motion is active or scripts fail.
- **Don't** scale images directly on hover (animate container/overlay or subtle frame contrast instead).
- **Don't** fabricate unverified testimonials, licence numbers, or fixed per-sqm pricing.
