# Site content: kylejardine.me

Everything the site needs, in one place. Drop this in the repo root so Cursor can read it.

**Legend:** `[x]` decided, `[ ]` still needed from me, **DRAFT** means I wrote a starting point to edit.
Anything in `[square brackets]` is a blank to fill in. Don't invent facts to fill gaps.

---

## 1. The basics

| Item | Value |
|---|---|
| Name | Kyle Jardine |
| Domain | kylejardine.me (believed to be registered through Netlify, verify) |
| Purpose | A home for the things I'm making, shared while I'm making them. |
| Personality | Chunky, silly, warm. All in, nothing held back. |
| Sign-off (footer) | Cave adsum. Beware, I am here, `[rotating line]`. See section 10. |
| Palette | Ink and butter (default). Pickle jar kept in reserve. See BRAND.md. |
| Fonts | Permanent Marker (headlines only), DM Sans (everything else) |

- [x] Name, domain, purpose, palette, fonts
- [ ] Confirm the domain is on Netlify and the DNS is editable there

---

## 2. Site map and navigation

| Page | Route | Job |
|---|---|---|
| Home | `/` | Name, portrait, hook, latest clip, one button |
| Stuff | `/stuff` | Feed of small posts (clip, caption, date, tags) |
| Post | `/stuff/[slug]` | One post, optional longer write-up |
| Projects | `/projects` | The game and web work |
| Subscribe | `/subscribe` | The email signup on its own page, a link I can share |
| 404 | (automatic) | A joke and a way back |

**Nav labels (DRAFT):** Stuff, Projects (no About page, see section 5)
**Footer:** social links, the signup component (compact), rotating "Cave adsum. Beware, I am here, ..." sign-off, tiny candle skull

- [x] No Contact or Hire me link in the nav, at this time. Revisit if the site starts to be about client work.

---

## 3. Homepage copy

**Hook line, pick one (DRAFT):**
1. I make games and websites. Watch me figure it out.
2. Games, websites, and the mess in between.
3. Building in public, one clip at a time.
4. Cave adsum. I'm here, and I'm building.

**Intro line under the hook:** one short sentence about me (see section 5)
**Hero button:** See what I'm working on
**Hero caption under the clip:** `[caption of the latest post]` · `[date]`
**Section headings:** Latest stuff / Projects
**Empty page message (DRAFT):** No stuff yet. The jar's still full.

- [ ] Pick one hook line (or write my own)

---

## 4. Photo and media

**Portrait**
- Placeholder for now: `/public/placeholder-portrait.svg`
- Final: transparent PNG or WebP, about 1600 px tall, 3/4 shot in good even light
- Styling in the site: butter shape behind, 4 px cream sticker outline, name overlapping the bottom
- Wearing: green hoodie, blue jeans, tan canvas jacket
- [ ] Photos taken
- [ ] Background removed

**Clips (every post and the homepage hero)**
- Format: mp4 (H.264), 3 to 8 seconds, 720p max, under about 3 MB
- Play as muted, looping, `playsInline` video, never a raw gif
- Always add a poster image and a short alt text
- Respect reduced-motion settings (show the poster instead)

Convert a gif:

```bash
ffmpeg -i input.gif -movflags faststart -pix_fmt yuv420p \
  -vf "scale=trunc(iw/2)*2:trunc(ih/2)*2" output.mp4
```

---

## 5. Bits about me (no About page)

There's no About page. Short snippets live where they're relevant instead. Edit freely and fill the blanks.

| Snippet (DRAFT) | Where it goes |
|---|---|
| I'm Kyle Jardine, a web developer and indie game maker. | Home, right under the hook line |
| I'm making `[game name or "something I'm not ready to name yet"]`, and I build websites for `[who: clients, a day job, friends, all of the above]`. | Home, a short "what I'm up to" strip below the hero, or the top of Projects |
| I go all in on what I make. This site is where I share things while they're still unfinished. | Top of the Stuff page |
| Cave adsum. Beware, I am here, `[rotating line]`. | Footer (see section 10) |

**Questions to answer before finalizing:**
- [ ] What is the game, in one sentence?
- [ ] What kind of web work do I do, and am I looking for more of it?
- [ ] Do I mention Empty Jar, the studio name? How?
- [ ] Is there one more true, specific detail I want on the home page?

---

## 6. Projects

Template for each project:

```md
### [Project name]
Status: [idea / in progress / released]
One line: [what it is]
Links: [store page, repo, live site]
Media: [clip or screenshot]
```

**Project 1:** The game
- [ ] Name, one-line description, status, a clip or screenshot

**Project 2:** Web work
- [ ] What to show: a case study, my own site, or a client project (with permission)

---

## 7. Stuff (how posts work)

**Voice:** short, plain, a little silly. Jokes go in captions. Clarity first.

**Caption examples (DRAFT, for tone only):**
- Today's progress: the jar character finally walks.
- Fixed the bug. Made two more.
- No idea why this works. Shipping it anyway.

**Post file format**, saved as `content/stuff/YYYY-MM-DD-slug.md`:

```md
---
date: 2026-12-13
caption: "Short caption goes here"
tags: [game, animation]
media: /stuff/example-clip.mp4
poster: /stuff/example-poster.jpg
alt: "Describe what's happening in the clip"
---
Optional longer write-up goes here. Most posts won't need it.
```

**Starting tags:** game, web, art, progress, wip
- [ ] First post (skipping for now, placeholder post is fine)

---

## 8. Email signup

**Provider:** `[ ]` pick one (Buttondown, Kit, MailerLite, Mailchimp). Compare current free limits.

**Built as a component, plus its own page**
- `<SignupForm />` is one reusable component. Variants: `compact` (field and button, for the footer and between sections) and `full` (heading, body, small print).
- It sits inline wherever it's useful: the footer, the bottom of Stuff, and the bottom of each post. A visitor never has to leave what they're looking at.
- Submitting happens in place: the form posts in the background, then the form is replaced by the success or error message. No redirect, no page change.
- `/subscribe` is the same component on its own page, with a short pitch. It's the link to put in socials, bios and messages.
- It still works with JavaScript off: the form posts to a Next.js route, which redirects to `/subscribe?status=ok` (or `error`).
- Add a hidden honeypot field to catch bots. Keep the API key in environment variables.

**Copy (DRAFT):**
- Heading: Get the stuff
- Body: Now and then, I'll send what I'm working on. No spam. Unsubscribe any time.
- Field placeholder: you@example.com
- Button: Sign me up
- Success: You're in. Check your inbox to confirm.
- Error: That didn't work. Try again?
- Small print: I only use your email to send the stuff. `[link to a short privacy note]`

- [ ] Decide how often I'll really send (be honest, it sets expectations)
- [ ] Keep the API key in environment variables only, never in the repo

---

## 9. Links

Undecided. Mark which ones I actually want, then add the URLs.

- [ ] Email: `[address]`
- [ ] GitHub: `[url]`
- [ ] Bluesky / X / Mastodon: `[url]`
- [ ] Instagram / TikTok: `[url]`
- [ ] YouTube: `[url]`
- [ ] itch.io or Steam page: `[url]`
- [ ] Empty Jar (studio): `emptyjargames.com`
- [ ] LinkedIn: `[url]`
- [ ] RSS feed: `/rss.xml` (build this in)

Rule of thumb: only link places I'll actually post. Three good links beat eight dead ones.

---

## 10. Microcopy and the 404

| Spot | Copy (DRAFT) |
|---|---|
| 404 headline | Nothing here. Daisy ate it. |
| 404 alternate | Nothing here. Not even in the jar. |
| 404 button | Take me home |
| Loading | Pouring… |
| Footer sign-off | Cave adsum. Beware, I am here, `[rotating line]`. |
| Back link on posts | Back to the stuff |
| Tag filter label | Filter by tag |

### Sign-off with a rotating line

The footer sign-off is one sentence in two parts: the fixed part, then a line that changes on every page load.

> Cave adsum. Beware, I am here, *and I'm making a game.*

- Fixed part: **Cave adsum. Beware, I am here,** (Latin family motto, then the translation)
- Rotating part: one line picked at random from the list below, each finishing the sentence

**Rotating lines (DRAFT, keep only the true ones or the obvious jokes):**
1. and I'm making a game.
2. and I'm building a website.
3. and the jar is empty. I put everything in.
4. and Daisy wants a treat.
5. and I swear it works on my machine.
6. and the gif is still rendering.
7. and I'm fixing a bug I made yesterday.
8. and the candle is still lit.
9. and I'm all in.
10. and I'm `[what I'm working on right now]`.

- [ ] Pick the lines I like and add a few of my own
- [ ] Update line 10 whenever my focus changes (or delete it)

**How it works (for Cursor):**
- Store the lines in `content/signoff.json` as an array of strings, so I can edit them without touching code.
- Render a fixed default line (the first one) on the server, then swap in a random one on the client after the page loads. This avoids hydration mismatches, and it still reads correctly with JavaScript off. A server-picked line would get cached on static pages and stop changing.
- Don't repeat the line from the previous page if easy to avoid (a value in `sessionStorage` works).
- Reserve the line's height so the footer doesn't jump when the text swaps.
- Style: small, letterspaced, Quiet color (`#857B6C`) on Ink only, with the tiny candle skull beside it. Let the line wrap on phones.

---

## 11. SEO and sharing

- **Title:** Kyle Jardine | Games and websites, in progress
- **Description:** Kyle Jardine is a web developer and indie game maker. Follow along as things get built.
- **Social preview image:** 1200 × 630, Ink background, name in Permanent Marker, butter accent
- **Favicon:** candle skull (placeholder: a butter dot on Ink until the doodle exists)
- **Per-post titles:** use the caption as the page title

---

## 12. Doodles and easter eggs

One-color SVGs (`currentColor`), thick marker lines, wobble kept.

- [ ] Candle skull (favicon and footer)
- [ ] Daisy the dog (404)
- [ ] Polar bear (click surprises)
- [ ] Ouroboros (loading spinner or portrait ring)
- [ ] Glasses (bullets, cursor)
- [ ] Water bearer with a jar (home page, near the portrait)
- [ ] Empty jar (quiet studio nod)

Placement: low opacity, margins only, two per phone screen at most.

---

## 13. Domain and hosting notes

- Domain: kylejardine.me, believed to be on Netlify. Check under Domains in the Netlify dashboard.
- Start a **new repo from scratch**. Leave the old one alone until the new site is live, then archive it (don't delete it).
- Deploy from the new repo to Netlify, then point kylejardine.me at it.
- Check Netlify's current docs for Next.js support and the recommended setup before building.
- Before switching the domain, note any old URLs worth redirecting.
- [ ] New repo created
- [ ] Netlify site connected
- [ ] Domain pointed at the new site
- [ ] HTTPS working

---

## 14. Open questions

1. **Who is this site for first?** Potential clients, game followers, or employers? (For now: no Hire me or Contact link, so the site leans toward followers and fellow makers.)
2. What is the game called, and how much am I ready to show?
3. Which links do I actually want public?
4. How often will I really post and email?
5. Do I want comments or reactions on posts? (My guess: no, for now.)

---

## 15. Later (not ready yet)

Parked until the pieces exist. Don't build these in the first version.

- [ ] **Daisy and Yu-Gi-Oh aside (DRAFT):** "Off the keyboard: my goldendoodle, Daisy, and way too much Yu-Gi-Oh." Placement: a small aside near the footer, or a caption on the portrait. Needs a decision on where it fits.
- [ ] **Water bearer easter egg (DRAFT):** "Aquarius, the water bearer. Jardine, the jar. It was always going to be this." Placement: hover or tap the water bearer doodle near the portrait. Needs the doodle first (see section 12).
