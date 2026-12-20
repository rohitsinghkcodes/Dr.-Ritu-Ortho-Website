# Dr. Ritu Kumari, orthodontist

Single-page website for Dr. Ritu Kumari's orthodontic practice. [Next.js](https://nextjs.org) 16 (App Router) + React 19, plain CSS, no UI or styling libraries. A one-to-one conversion of the original static `index.html`: same layout, colours, fonts, text, images, animations and interactions.

Needs Node 20.9+.

## Scripts

| Command | What it does |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Dev server on [http://localhost:3000](http://localhost:3000) |
| `npm run build` | Production build into `.next/` (the page is prerendered as static HTML) |
| `npm start` | Serve the production build on port 3000 (run `npm run build` first) |
| `npm run lint` | Run ESLint over `src/` |

## Folder structure

```
public/img/                     every image, same file names as the original img/ folder,
                                plus the braces game food pictures (food-*.webp)
src/
  app/
    layout.js                   <html>, fonts (next/font/google), title + description, SVG sprite
    page.js                     the page: every section, in order
    globals.css                 global styles (the original <head> <style>)
  components/
    SvgSprite/                  hidden <symbol>s (spark, tooth, ring, brush) used by the doodles
    Logo/                       round head + "Dr. Ritu", in the nav and the footer
    ButtonIcons/                star and arrow icons of the yellow .btn buttons
  context/GameContext.js        opens the braces game from the floating button and Myth busters
  data/                         texts of the lists (see Data files)
  sections/                     one folder per section: <Name>.js + <Name>.css,
                                interactive parts in components/ next to it
```

`sections/` plays the part of a usual `pages/` folder (that name is reserved by Next.js).

## Sections

In page order. Sections without interaction are server components; the interactive parts are client components (`"use client"`).

| Section | Folder | Interactive part |
|---|---|---|
| Nav (sticky top bar) | `Nav/` | whole section: drop-down menu on tablets and phones |
| Hero (`#top`) | `Hero/` | |
| Family card ("Different smiles, same care") | `FamilyCard/` | |
| Smile plan (`#plan`) | `SmilePlan/` | |
| Treatments (`#services`) | `Treatments/` | `components/TreatmentCard.js`: arrow opens the details |
| Daily smile tips (`#week`) | `SmileTips/` | whole section: day tabs, arrow keys, previous / next, opens on today's weekday |
| Why us (`#why`) + image pop-up (`#dlg`) | `WhyUs/` | whole section: thumbnails open the pop-up |
| Myth busters (`#myths`) | `MythBusters/` | `components/PlayGameButton.js` |
| FAQ (`#faq`) | `Faq/` | native `<details>` |
| Meet your orthodontist (`#meet`) | `MeetOrthodontist/` | `components/CardDeck.js`: swipe / tap / arrow-key card deck |
| Book a visit (`#book`) | `BookVisit/` | `components/AppointmentForm.js` |
| Game pop-up (`#game`) + floating button (`#fab`) | `BracesGame/` | whole section: "Feed the braces kid!" |
| Footer (`#family`) | `Footer/` | |

## Data files

| File | Read by |
|---|---|
| `treatmentsData.js` | Treatments cards (title, who it's for, text, image, details) |
| `smileTipsData.js` | Daily smile tips, Monday to Saturday |
| `meetCardsData.js` | Meet your orthodontist card deck |
| `faqData.js` | FAQ |
| `gameData.js` | Braces game: the 12 foods, their pictures (`img`) and every message |

## Notes

- **CSS.** Each section's `.css` started as the original `<style>` block for that section, with the same class names (plain global CSS, no CSS modules); font names read the `next/font` variables (`var(--font-luckiest-guy)`, `var(--font-comic-neue)`, `var(--font-plus-jakarta-sans)`). Some rules are shared across sections: `.cta` and `.stk` are in `Hero.css`, `.logo` in `Nav.css`, `.soc` (footer icons) in `BookVisit.css`, and `dialog::backdrop` (both pop-ups) in `WhyUs.css`.
- **Responsive layout.** The desktop layout is the original one. Media queries at the end of each section's `.css` rearrange it for smaller screens:
  - **≤ 960px (tablets):** the nav links fold into a drop-down menu.
  - **≤ 920px:** most two-column sections stack into one column, with tablet-specific arrangements: the family card's three groups sit side by side, the four myths go into two columns, and the FAQ character stands beside its heading.
  - **≤ 560px (phones):** compact rows (smile-plan steps, Why-us reasons, contact details), day tabs two per row, full-width buttons, and "Book a visit" moves into the menu.

  Checked from 320px to 1280px wide with no sideways scrolling. `.meet` uses `overflow-x: clip` so the fanned card deck never widens the page.
- **Fonts** are self-hosted by `next/font` at build time (no request to Google from the visitor's browser). On Windows, Google Fonts serves browsers a separately hinted copy of each font, so text edges can differ by a pixel or two from the original page there; on macOS, Linux, iOS and Android the font files are the same.
- **Appointment form** is not connected to a backend yet: sending shows a thank-you message and clears the form.
- **Hydration.** Everything that depends on the browser (today's weekday, the game's random order, the pop-ups, pointer events) runs in effects or event handlers, so the server render is always the same.
- Files in `public/` are served as-is from the site root (`public/img/x.webp` → `/img/x.webp`).

## Deploy to Vercel

1. Push the project to a GitHub (or GitLab / Bitbucket) repository.
2. On [vercel.com](https://vercel.com), **Add New → Project**, import the repository. Vercel detects Next.js; keep the defaults (build `npm run build`, output `.next`) and click **Deploy**.
3. Every push to the main branch redeploys; other branches get preview URLs.

Or from this folder with the Vercel CLI: `npx vercel` (preview), then `npx vercel --prod`.
