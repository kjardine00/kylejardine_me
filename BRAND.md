# Kyle Jardine — personal brand guide

Version 1. The work is the star. The brand is the frame around it.

## Purpose

A home for the things I'm making, shared while I'm making them.

## Personality

Chunky. Silly. Warm.

All in, nothing held back. Imperfect on purpose, confident, never corporate.

## Voice

Short, plain, a little bossy-funny.

Jokes live in small spots: captions, buttons, the 404.

Clarity first. Never joke at the cost of the point.

Hook: "I make games and websites. Watch me figure it out."

## Sign-off

Cave adsum.

Family motto: "beware, I am here." Footer only, Quiet on Ink, letterspaced, with a tiny candle skull beside it.

## Color

| Name | Hex | Use |
| --- | --- | --- |
| Ink | `#16130F` | Page background |
| Cream | `#F4EBDD` | Text and outlines |
| Butter | `#FFC531` | Main accent, one per screen |
| Tomato | `#FF6B4A` | Small pops: tags, hovers |
| Raised | `#231E18` | Cards and panels |
| Muted | `#A89F90` | Secondary text |
| Quiet | `#857B6C` | Sign-off, only on Ink |

Hairline and sticker edge: `#3A342B`.

In reserve, pickle jar: `#14120E` `#F2EBD9` `#B5D44A` `#FF8A5C`.

```css
--ink: #16130F;    --cream: #F4EBDD;
--butter: #FFC531; --tomato: #FF6B4A;
--raised: #231E18; --muted: #A89F90;
--quiet: #857B6C;  --radius: 8px; 12px;
```

DaisyUI theme `emptyjar0` maps Ink, Raised, and `#3A342B` to base 100–300, Cream to base content and accent, Butter to primary, and Tomato to secondary. The theme block lives in `app/globals.css`. Source copy: `emptyjar0-theme.md`.

## Type

Permanent Marker, display. Name, section titles, big moments only. Uppercase. Swappable for hand lettering later.

DM Sans 400, 600, and 800, body. Captions, posts, buttons, UI. Sentence case. Clean and easy to read beside the marker.

| Role | Size |
| --- | --- |
| Display | 56 to 120 px |
| Section title | 32 to 40 px |
| Body | 16 to 18 px |
| Caption | 13 to 14 px |

Sample caption: "Today's progress: the jar character finally walks. Next up, making him fall over on purpose."

Loaded with `next/font` in `app/layout.tsx`.

## Layout and components

Portrait: a big transparent cutout, 4 px cream sticker outline, butter shape behind, name overlapping the bottom.

Actions: "See what I'm working on" and "Read the log". Tags: `game`, `web`, `wip`.

Buttons and tags: 2 px cream borders, 8 px radius, 44 px tall minimum. Butter is the one main action. Cards use 12 px radius and a hairline border.

Rules:

- Mobile first. One column, desktop rearranges the same pieces.
- Gifs become muted, looping mp4 or webm.
- Body text 16 px or larger on phones.
- Gifs and galleries are the loud part. Keep the frame simple.
- A post is media, caption, date, and tags. Write-ups are optional.

## Easter eggs

| Mark | Where |
| --- | --- |
| Candle skull | Favicon and sign-off |
| Daisy the dog | 404 page |
| Polar bear | Small click surprises |
| Ouroboros | Loading spinner, photo ring |
| Glasses | Bullets, cursor |
| Water bearer with a jar | About page (Aquarius, Jardine) |
| Empty jar | Quiet nod to the studio |

Thick marker, traced to one-color SVG with `currentColor`. Keep the wobble. Low opacity, margins only, two per phone screen at most.

## Build notes

- Next.js (App Router) with Tailwind and the custom DaisyUI theme.
- Posts as markdown in `/content/log`, with media, caption, date, and tags.
- Hosted on Vercel. A posting form can come later.
