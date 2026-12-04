# eliteofficial.in — Personal Hub

Vishal Gurjar ka personal page. Yahan sab websites, social links aur team accounts.

Live target: **https://eliteofficial.in**

---

## Naya setup kya hai

| Pehle | Ab |
|---|---|
| `eliteofficial.in` → EliteURL shortener | `eliteofficial.in` → **personal hub** (ye site) |
| — | `url.eliteofficial.in` → **EliteURL shortener** (naya subdomain) |
| `eliteofficial.in/Ab123X` → short link | `eliteofficial.in/Ab123X` → **redirect** → `url.eliteofficial.in/Ab123X` |

Purane short links **kaam karte rahenge** — `functions/[[path]].js` unhe shortener par bhej deta hai.

---

## ORDER — kis order mein karna hai

### STEP 1 — Shortener ko naya subdomain do (5 min, koi downtime nahi)

```
Cloudflare → Workers & Pages → eliteurlshort
   ↓
Custom domains tab
   ↓
[Set up a custom domain]
   ↓
url.eliteofficial.in
   ↓
[Continue] → [Activate]
```

Ab **dono** domain shortener par kaam karenge:
- `eliteofficial.in` (purana)
- `url.eliteofficial.in` (naya)

**⚠️ Is step par `eliteofficial.in` mat hatao abhi.**

---

### STEP 2 — Shortener ka base URL badlo (code)

Shortener ke `_worker.js` mein jahan short link banta hai, wahan domain badlo:

```js
// pehle
const BASE = 'https://eliteofficial.in';
// ab
const BASE = 'https://url.eliteofficial.in';
```

Aur `wrangler.toml` / variables mein `SHORT_DOMAIN` ho to wo bhi.

Iske baad naye links `url.eliteofficial.in/Ab123X` format mein banenge.

---

### STEP 3 — Hub site deploy karo (10 min)

**Repo banao:**
```
https://github.com/new
Name: EliteHub
Visibility: Public
☐ Add a README file (untick)
```

**Files upload:**
```
https://github.com/elitevishal/EliteHub/upload/main
```

**Cloudflare Pages:**
```
https://dash.cloudflare.com/?to=/:account/pages/new/provider/github
   ↓
Repo: elitevishal/EliteHub
   ↓
Project name:     elite-hub
Branch:           main
Framework preset: None
Build command:    (khaali)
Output directory: .
   ↓
[Save and Deploy]
```

Test: `elite-hub.pages.dev`

---

### STEP 4 — eliteofficial.in ko hub par shift karo

**4a. Shortener se purana domain hatao:**
```
Workers & Pages → eliteurlshort
   ↓
Custom domains → eliteofficial.in
   ↓
⋯ → Remove
```

**4b. Hub par add karo:**
```
Workers & Pages → elite-hub
   ↓
Custom domains → [Set up a custom domain]
   ↓
eliteofficial.in
   ↓
[Activate]
```

**⚠️ 4a aur 4b ke beech mein site down rahegi (1-2 min).** Normal hai.

---

### STEP 5 — Test

```
https://eliteofficial.in              → hub page
https://eliteofficial.in/Ab123X       → redirect → url.eliteofficial.in/Ab123X
https://url.eliteofficial.in/Ab123X   → shortener (ad steps)
https://elitewhatsapp.eliteofficial.in → WhatsApp site
https://elitesnap.eliteofficial.in     → Snapchat site
```

---

## Team members add karna

`index.html` mein `.team` section dhundo:

```html
<div class="team">
  <a class="member reveal" href="LINK">
    <span class="av">V</span>
    <div><b>Naam</b><span>Role</span></div>
  </a>
  ...
</div>
```

Naya member add karne ke liye ek aur `<a class="member">` block copy-paste karo.

`.av` mein ek letter (initial) daalo. Colour apne aap gradient rahega.

---

## Naya website add karna

`index.html` mein `.sites` section:

```html
<a class="site reveal" href="https://example.com/" target="_blank" rel="noopener">
  <span class="si"><svg>...</svg></span>
  <div>
    <b>Site ka naam</b>
    <span>Ek line description</span>
    <span class="url">example.eliteofficial.in</span>
  </div>
  <svg class="arrow">...</svg>
</a>
```

---

## Short-link redirect kaise kaam karta hai

`functions/[[path]].js`:

```
Request: eliteofficial.in/Ab123X
   ↓
Path "/Ab123X" short-code pattern se match hua
   ↓
302 redirect → url.eliteofficial.in/Ab123X
   ↓
Shortener ad steps dikhata hai
```

Static files (`/assets/*`, `/favicon.ico`, `/og-image.jpg`, etc.)
`_routes.json` ke `exclude` mein hain — unpar function nahi chalta.

**Naya page add karoge** (jaise `/about`) to `_routes.json` ke
`exclude` mein `/about` daal dena, warna wo bhi redirect ho jayega.

---

## SEO

- Title 78 chars, description 158 chars
- Schema: Person, WebSite, ProfilePage, ItemList
- OG + Twitter cards, hreflang
- sitemap.xml, robots.txt
- Icons: favicon.ico, favicon.svg, 32/192/512, apple-touch

### Google Search Console

```
https://search.google.com/search-console
   ↓
Add property → https://eliteofficial.in/
   ↓
Verify → Sitemaps → sitemap.xml submit
```

---

## Files

```
index.html              hub page
assets/style.css        styling
assets/app.js           reveal + progress
functions/[[path]].js   short-link redirect
_routes.json            function kahan chale
_headers                cache + security
robots.txt / sitemap.xml / site.webmanifest
404.html
favicon.ico / favicon.svg / favicon-32.png
icon-192.png / icon-512.png / apple-touch-icon.png
og-image.jpg
```
