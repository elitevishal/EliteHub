# Elite Family — eliteofficial.in

Official hub of **Elite Family**, founded by Vishal Gurjar (Elite Vishal).

Live: **https://eliteofficial.in**

---

## Design — premium gradient

- **Warm cream gradient** page `#f7f3ea`
- **Hero card** — big rounded panel with a soft gold glow and a light wave at the bottom
- **Floating white stat cards** overlapping the hero card
- **Pill top bar** — glass blur, rounded, dark CTA
- **Fonts** — **Retolia** (titles) + **Denora** (accents) + **Inter** (body), all **base64 embedded**
- **No logo images** — sirf text "Elite Family"

---

## Sections

| Section | Content |
|---|---|
| Top bar | Elite Family + nav + Telegram |
| Hero card | DISCOVER pill, "Elite Family", tagline, 2 CTAs, 5 social icons |
| Stat cards | 4 projects · 5 people · 2 platforms (floating) |
| About | Who we are + chips |
| Projects | 4 cards — EliteURL, EliteInsta (World's First), Elite WhatsApp, Snapchat Elite |
| Team | 5 members |
| Contact | WhatsApp Channel, Telegram, Instagram, Email |
| FAQ | 5 questions (accordion) |
| Footer | Links + disclaimer |

---

## Animations

| # | Kya |
|---|---|
| 1 | Hero gold glow drift (14s loop) |
| 2 | Stat cards float (staggered 7s) |
| 3 | Scroll reveal (transform-only — never hides content) |
| 4 | Stagger on cards |
| 5 | Stat counter (0 → 4 / 5 / 2) |
| 6 | Card tilt on hover (desktop) |
| 7 | Icon scale + rotate on hover |
| 8 | Button shine sweep |
| 9 | Top bar shrink on scroll |
| 10 | Scroll progress bar |
| 11 | Back to top |
| 12 | FAQ accordion |

Sab `prefers-reduced-motion` respect karte hain.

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
16 files upload
   ↓
Commit changes → auto deploy
   ↓
Cloudflare → Purge cache
```

---

## Single file

`index.html` mein **CSS + JS + fonts sab andar** hain (150 KB).
Koi external CSS/JS/font request nahi — kuch fail nahi sakta.

### Edit

- CSS — `index.html` ke `<style>` block ke end mein
- JS — `index.html` ke last `<script>` block

---

## SEO

```
Title:       59 chars
Description: 156 chars
Schema:      7 types (Organization, Person, WebSite, WebPage,
             BreadcrumbList, ItemList, FAQPage)
Meta:        OG + Twitter + hreflang (en, en-in, hi)
Share:       og-image.jpg 1200×630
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

## Files

```
index.html               sab kuch andar
functions/[[path]].js    short-link redirect
_routes.json / _headers
robots.txt / sitemap.xml / site.webmanifest
404.html
favicon.ico / favicon-32.png
icon-96.png / icon-192.png / icon-512.png / apple-touch-icon.png
og-image.jpg
wrangler.jsonc / .assetsignore
```

---

## Disclaimer

Elite apps are independent, unofficial builds. Not affiliated with Instagram, WhatsApp or Snap Inc.

---

## ⚠️ Font license

Retolia aur Denora **demo/personal-use** fonts hain (slideshootype.com).
Readme kehta hai: **"PERSONAL USE ONLY. NO COMMERCIAL USE ALLOWED."**

Ye site commercial hai (EliteURL earning, APK distribution).
Commercial license chahiye hogi:

- Retolia: https://slideshootype.com/retolia-modern-retro-serif-font/
- Denora:   https://slideshootype.com/denora-serif-font/
