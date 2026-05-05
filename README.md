# American Dream — Interactive Sales Deck

Live demo: [american-dream-deck.vercel.app](https://american-dream-deck-red.vercel.app)

---

## What is this?

The sales process for a property like American Dream is messy. A rep gets on a call, pulls up a YouTube video, opens a PDF, shares a spreadsheet of demographics, and tries to narrate everything at once. It's fragmented and it doesn't do justice to what the property actually is.

This tool replaces all of that. One link. Everything in one place. A prospect can explore it on their own or a sales rep can walk them through it on a screen share.

I built it as a 9-section snap-scroll experience — each section covers one part of the story and takes up the full screen. It's closer to a presentation deck than a website.

---

## The sections

1. **Hero** — sets the scale immediately. 40M visitors, $5B investment, 3M sq ft.
2. **Why American Dream** — six stats that count up when you scroll to them
3. **Retail** — three leasable zones you can switch between
4. **Dining** — featured restaurants, Michelin callouts
5. **Luxury Wing** — brand positioning for the high-end corridor
6. **Attractions** — Nickelodeon Universe, water park, aquarium, indoor ski
7. **Events** — four event types with venue details and recent examples
8. **Sponsorship** — three partnership tiers with pricing
9. **Contact** — different CTA depending on whether you're a tenant, sponsor, or event partner

---

## Stack

- React 18 + Vite
- Vanilla CSS (no Tailwind, no styled-components)
- No animation libraries — CSS transitions and `requestAnimationFrame` only
- Deployed on Vercel

I kept the stack deliberately simple. Every line is readable without knowing any framework beyond React.

---

## Running it locally

```bash
git clone https://github.com/YOUR_USERNAME/american-dream-deck.git
cd american-dream-deck
npm install
npm run dev
```

Opens at `http://localhost:5173`.

To build for production:

```bash
npm run build
```

---

## How the code is organised

```
src/
├── sections/       # one file per slide, nothing else in here
├── utils/
│   ├── data.js     # all the text content and numbers live here
│   └── countUp.js  # the animated counter logic
├── App.jsx         # scroll tracking, nav dots, layout
└── index.css       # all styles in one file
```

The main decision I made early on was to keep all content in `data.js` and all styles in `index.css`. It means you always know where to look. Content change? `data.js`. Style change? `index.css`. Component behaviour? The section file itself.

---

## A few things worth noting

**The snap scroll** — `scroll-snap-type: y mandatory` in CSS is what makes each section lock into place. No JavaScript needed for the snapping itself. JS only tracks which section is currently active so the nav dots update.

**The animated counters** — built from scratch using `requestAnimationFrame`. The numbers ease out as they approach the target so it feels natural rather than mechanical. The logic lives in `utils/countUp.js` and is about 30 lines.

**The tab pattern** — Retail, Attractions, and Events all work the same way. One `activeIndex` state variable, one array of data, the detail panel re-renders when the index changes. I used the same pattern three times because it fits all three sections and consistency makes the UI predictable.

**The `isActive` prop** — `App.jsx` tracks which section is snapped into view and passes `isActive` to each section. Entrance animations only fire when a section becomes active. Nothing animates before you've scrolled to it.

---

## What I'd add with more time

- Mobile layout — right now it's desktop and tablet only
- A working form on the Contact section (probably Formspree)
- Real video in the Hero section instead of a static background
- Keyboard navigation between sections
- An actual floor plan you can click around on

---

## AI tools used

I used Claude throughout — for architecture decisions, debugging, and writing the initial version of the counter utility. Every piece of generated code was read through and either kept, modified, or rewritten. The final codebase reflects decisions I made, not suggestions I accepted blindly.
