# Elite Family — eliteofficial.in

Official hub of **Elite Family**, founded by Vishal Gurjar (Elite Vishal).

Live: **https://eliteofficial.in**

---

## Design

- **Light cream theme** — `#fffdf6` page, soft yellow sections `#fff9e8`
- **Fonts** — Plus Jakarta Sans (headings) + Inter (body)
- **Green accent** — `#128c4a`
- **No logo on the page** — sirf text "Elite Family"
- **Favicon** — chhota "EF" mark (black rounded square, green letters)

---

## Welcome intro

```
Page load (cream screen)
   ↓
"WELCOME TO"   — green, letterspaced (0.10s)
   ↓
"Elite Family" — big title (0.22s)
   ↓
"एलीट फैमिली में आपका स्वागत है" — Hindi line (0.38s)
   ↓
Green progress line grows (0.60s → 2.1s)
   ↓
Overlay fades out at 2.4s
```

- Smooth, no fireworks
- Click anywhere or press Esc to skip
- Ek session mein ek baar (`sessionStorage`)
- `prefers-reduced-motion` → intro skip

Band karna: `assets/app.js` mein `setTimeout(closeIntro, 2400)` hata do.

---

## Sections

| Section | Content |
|---|---|
| Header | Elite logo + "Elite Family" + nav + Telegram |
| Hero | Logo avatar, "Elite Family", byline, tagline, 5 socials, 3 stats |
| About | Who we are + founder + chips |
| Websites | 4 cards — EliteURL, EliteInsta (World's First), Elite WhatsApp, Snapchat Elite |
| Team | 5 members |
| Contact | WhatsApp Channel, Telegram, Instagram, Email |
| FAQ | 5 questions (accordion) |
| Footer | Links + disclaimer |

---

## Links

| Platform | URL |
|---|---|
| Instagram | instagram.com/vishaalelite |
| Telegram | t.me/elitevishal |
| WhatsApp Channel | whatsapp.com/channel/0029VbCpVuD8qIzsotDaxS0o |
| GitHub | github.com/elitevishal |
| Email | 1elitevishal3191@gmail.com |
| EliteURL | url.eliteofficial.in |
| EliteInsta | eliteinsta.vercel.app |
| Elite WhatsApp | elitewhatsapp.eliteofficial.in |
| Snapchat Elite | elitesnap.eliteofficial.in |
| Vitthal Patidar | instagram.com/untoldelite |
| Master Bits | instagram.com/elitebitsx |
| Elite Lucky | instagram.com/eliteluckyy |
| Elite Brother | t.me/elitebroooo |

---

## Domain structure

| URL | Kya |
|---|---|
| `eliteofficial.in` | Elite Family hub |
| `eliteofficial.in/Ab123X` | 302 → `url.eliteofficial.in/Ab123X` |
| `url.eliteofficial.in` | EliteURL shortener |
| `elitewhatsapp.eliteofficial.in` | Elite WhatsApp |
| `elitesnap.eliteofficial.in` | Snapchat Elite |

---

## Deploy

```
https://github.com/elitevishal/EliteHub/upload/main
   ↓
23 files upload (assets/ + functions/ sameth)
   ↓
Commit changes → auto deploy
   ↓
Cloudflare → Purge cache
```

---

## Animations (13)

| # | Kya |
|---|---|
| 1 | Welcome intro (title + Hindi line + progress) |
| 2 | Fade-up reveal (har section) |
| 3 | Stagger (cards ek-ek karke) |
| 4 | Gradient shimmer on "Family" |


| 7 | Header shrink on scroll |
| 8 | Kicker slide-in |
| 9 | Heading underline grow |
| 10 | Button shine sweep |
| 11 | Card icon float (hover) |
| 12 | Stat counter (0 → 4 / 5 / 2) |
| 13 | Hero glow drift |

Sab `prefers-reduced-motion` respect karte hain.

---

## SEO

```
Title:       59 chars
Description: 156 chars
Schema:      7 types
  ✓ Organization · Person · WebSite · WebPage
  ✓ BreadcrumbList · ItemList · FAQPage (5 Q)
Meta:        OG + Twitter + hreflang (en, en-in, hi)
Share:       og-image.jpg 1200×630 — Elite logo + "Elite Family"
robots.txt:  WhatsApp / Telegram / Twitter / Facebook allowed
sitemap.xml: image extension
```

### Search Console

```
https://search.google.com/search-console
   → Add property → https://eliteofficial.in/
   → Sitemaps → sitemap.xml submit
```

---

## Edit

**Team member** — `index.html` → `.team`:
```html
<a class="member reveal" href="LINK">
  <span class="av">V</span>
  <div><b>Naam</b><span>Role</span></div>
  <svg class="go" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
</a>
```

**Website card** — `.sites` section. Icon colour inline:
```html
<a class="site" style="--ic:#128c4a;--ic-bg:#eaf7ef;--ic-line:#c8e8d5" href="...">
```

**Colours** — `assets/style.css` → `:root`

---

## Files

```
index.html               hub page
assets/style.css         styling + 13 animations
assets/app.js            intro, reveal, counter, FAQ
functions/[[path]].js    short-link redirect
_routes.json / _headers
robots.txt / sitemap.xml / site.webmanifest
404.html
favicon.ico / favicon-32.png
icon-96.png / icon-192.png / icon-512.png / apple-touch-icon.png
og-image.jpg             1200×630
wrangler.jsonc / .assetsignore
```

---

## Disclaimer

Elite apps are independent, unofficial builds. Not affiliated with Instagram, WhatsApp or Snap Inc.
