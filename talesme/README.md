# Tales — News Website
**talesme.top · Founded by Finley Nyabuga**

A fully responsive, editorial-style news website front-end.

---

## Project Structure

```
talesme/
├── index.html              ← Homepage
├── images/
│   └── favicon.svg         ← Site logo / favicon
├── css/
│   ├── main.css            ← Core styles (shared across all pages)
│   ├── article.css         ← Article reading page styles
│   ├── fontcontrol.css     ← Font size accessibility widget
│   ├── category.css        ← Section/category page styles
│   └── subscribe.css       ← Subscribe page styles
├── js/
│   ├── main.js             ← Global JS (header, ticker, scroll, search)
│   └── article.js          ← Article-specific JS (share, bookmark, etc.)
└── pages/
    ├── article.html        ← Article reading page (full story)
    ├── world.html          ← World section
    ├── politics.html       ← Politics section
    ├── technology.html     ← Technology section
    ├── business.html       ← Business section
    ├── science.html        ← Science section
    ├── culture.html        ← Culture section
    ├── opinion.html        ← Opinion section
    ├── subscribe.html      ← Subscription plans page
    ├── about.html          ← About Tales & Finley Nyabuga
    ├── contact.html        ← Contact form & info
    └── 404.html            ← Page not found
```

---

## Features

- **Fully responsive** — mobile, tablet, desktop optimised
- **Breaking news ticker** — animated scrolling headline bar
- **Sticky header** with search, navigation, and mobile overlay menu
- **Hero grid layout** — lead story + secondary + tertiary articles
- **Article reading page** with:
  - Reading progress bar
  - Font size accessibility controls (small / medium / large)
  - Save / bookmark button
  - Social share (Twitter/X, LinkedIn, WhatsApp, copy link)
  - Pull quotes, info boxes, author bio
  - Related stories
- **Sidebar widgets** — most read, newsletter signup, topic tags, author card
- **Subscription plans page** — Free, Tales+, Tales Premium tiers
- **Contact page** with validated form
- **404 page**
- **SEO meta tags** on all pages
- **No dark theme** — warm cream and ink editorial palette
- **Favicon** (SVG)

---

## Colour Palette

| Token | Value | Use |
|---|---|---|
| `--cream` | `#faf8f3` | Page background |
| `--warm-white` | `#fffef9` | Card / header background |
| `--ink` | `#1a1714` | Primary text |
| `--gold` | `#c8a96e` | Brand accent |
| `--rust` | `#c0492d` | Breaking / Politics badge |
| `--sky` | `#1a5276` | World badge |
| `--lavender` | `#6c5ce7` | Technology badge |
| `--forest` | `#2d6a4f` | Business badge |

---

## Fonts (Google Fonts — loaded via CDN)

- **Playfair Display** — headlines, logos, bylines
- **DM Sans** — body copy, UI text
- **DM Serif Display** — display accents

---

## How to Run

Simply open `index.html` in any modern browser. No build step required — pure HTML, CSS, and vanilla JavaScript.

For production deployment on `talesme.top`:
1. Upload all files to your web server root
2. Ensure `index.html` is the default document
3. Point 404 errors to `pages/404.html` in your server config

---

## Owner

**Finley Nyabuga**  
talesme.top  
© 2025 Tales. All rights reserved.
