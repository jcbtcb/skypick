# SkyPick — one-product drone site

A single-page, zero-dependency site for the **DJI Mini 4 Pro**, with the Mini 3 and DJI Flip
as honest alternatives. Built to be deployed free and edited without a build step.

**Live now:** <https://jcbtcb.github.io/skypick/>
**Repo:** <https://github.com/jcbtcb/skypick>

**Live files:** `index.html` is the whole page. No framework, no npm install, no database.

---

## 1. Preview it locally

```bash
cd ~/Documents/drone-site
python3 -m http.server 8080
```

Then open <http://localhost:8080>.

Stop the server with `Ctrl+C`.

---

## 2. Deploy it free

### Option A — Cloudflare Pages (recommended)
1. Create a free account at <https://dash.cloudflare.com>.
2. Go to **Workers & Pages → Create → Pages → Upload assets**.
3. Drag the whole `drone-site` folder in.
4. You get `your-project.pages.dev` in about a minute, with free SSL.

To redeploy after edits, repeat the upload, or use the CLI:

```bash
npx wrangler pages deploy ~/Documents/drone-site --project-name skypick
```

### Option B — GitHub Pages
1. Create a public repo and push these files.
2. **Settings → Pages → Deploy from branch → main / root**.
3. You get `yourname.github.io/repo`.

### Before you go live
- [ ] Replace `https://example.pages.dev/` in the `<link rel="canonical">` tag with your real URL.
- [ ] Make `og:image` an **absolute URL** (e.g. `https://your-project.pages.dev/assets/og.png`),
      otherwise social previews won't load it. A PNG already exists at `assets/og.png` (1200×630).
      Re-export from `assets/og.svg` if you change the text.
- [ ] Change the brand name if you like — it appears in `index.html` and `js/config.js`.

---

## 3. Add your affiliate links

Everything lives in **`js/config.js`**. There are two independent switches:

- `affiliate` — for the manufacturer links (`dji.com`). Leave `false` until those
  URLs are real affiliate links.
- `amazon` — for Amazon Associates. A product with an `asin` gets the link
  `https://www.amazon.com/dp/<ASIN>?tag=<your tag>`, with `rel="sponsored nofollow"`.
  This is separate so Amazon links can earn while `dji.com` links stay honest.

```js
affiliate: false,

amazon: { enabled: true, tag: "yourtag-20", marketplace: "www.amazon.com" },

products: {
  mini4pro: { name: "DJI Mini 4 Pro", url: "https://www.dji.com/mini-4-pro" },
  holoTree20: { name: "Holographic Christmas tree fan", asin: "B08MV7YWTD" }
}
```

1. Apply to **Amazon Associates** (<https://affiliate-program.amazon.com>) — the realistic
   starting point. You need 3 qualifying sales in 180 days to keep the account.
2. Or apply to DJI's own affiliate program, if it's open in your region.
3. For Amazon products, add the `asin` (not a hand-built URL) so the tag can't be lost.
4. For manufacturer affiliate links, paste the link into `url` and set `affiliate: true`.

What changes automatically:
- Links open in a new tab; affiliate links get `rel="sponsored nofollow"`.
- The disclosure text includes the required Amazon Associates statement on pages
  that have Amazon links, and stays "manufacturer links" on pages that don't.

**Don't** claim a commission on a link that doesn't earn one.

### Commission reality check
Amazon's electronics rate is roughly 3%. A $300 drone pays about $9. That's normal.
Volume comes from traffic, not from a big percentage.

---

## 4. Why these three drones

| | Why it's here |
|---|---|
| **DJI Mini 4 Pro** | Under 249 g, 4K/60, omnidirectional sensing, ActiveTrack 360, Return to Home. Sold by DJI in the US, so warranty works. |
| **DJI Mini 3** | Same sensor size, 38 min flight, much lower price. No obstacle avoidance. Best budget pick. |
| **DJI Flip** | Folding prop guards, 3-axis gimbal, real camera. The beginner/teen pick. |

Deliberately **left out**:
- **DJI Mini 5 Pro** — better camera (1-inch), but DJI doesn't officially sell it in the US.
  Third-party sellers only, uncertain warranty, and some units weigh over 250 g.
- **DJI Neo 2** — great little selfie drone, but US stock is third-party.
- **"Spy drones"** — no GPS, no Return to Home, no support, and illegal surveillance claims.

If you're outside the US, swap the availability lines and re-check pricing. The picks change.

---

## 5. Content plan — 5 short videos

Post vertical, 9:16, 20–35 seconds, with the link in bio/site. Real footage only.

| # | Hook (first 2 seconds) | What to show | CTA |
|---|---|---|---|
| 1 | "This drone comes back on its own." | Press Return to Home, let go of the controller, film it landing | "Full guide in bio" |
| 2 | "I flew it straight at a tree on purpose." | Obstacle sensing stopping the drone | "Specs in bio" |
| 3 | "Follow me mode, no camera operator." | ActiveTrack following you walking/biking | "Which drone in bio" |
| 4 | "$269 vs $759 drone — same sensor?" | Side-by-side Mini 3 vs Mini 4 Pro footage | "Honest comparison in bio" |
| 5 | "3 things I'd buy with a first drone." | microSD, spare battery, prop guards | "Beginner checklist in bio" |

Rules for the videos:
- Don't claim you tested something you didn't.
- Don't use someone else's footage.
- Don't say "spy", "surveillance", or "undetectable".
- Put the affiliate disclosure in the caption if the video earns.

---

## 6. Compliance checklist

- [ ] Affiliate disclosure visible on the page (it is, in the footer and final CTA).
- [ ] Disclosure in video captions when applicable (FTC).
- [ ] No invented star ratings or reviews. The page has no fake `aggregateRating` schema.
- [ ] No "spy" or covert-recording claims anywhere.
- [ ] Prices marked as approximate; buttons always point to the live listing.
- [ ] Product images: use official assets supplied by the affiliate program, not scraped ones.
- [ ] Trademark note in the footer (already included).

---

## 7. File map

```
drone-site/
├── index.html          the page
├── about.html          who runs it, how it's funded, how picks were made
├── privacy.html        privacy policy (no tracking, no accounts)
├── 404.html            not-found page
├── css/styles.css      all styling
├── js/config.js        ← your affiliate links + disclosure switch
├── js/site.js          link injection, FAQ accordion, mobile price bar
├── robots.txt          ← replace the sitemap URL with your domain
├── sitemap.xml         ← replace the <loc> with your domain
├── _headers            security + caching headers (Cloudflare Pages)
├── assets/
│   ├── drone.svg       hero illustration
│   ├── favicon.svg
│   ├── og.png          social preview (1200×630)
│   └── og.svg          editable source for the preview
└── README.md
```

## 8. Accuracy notes

Specs come from DJI's published specification pages. Availability and US-market context come
from dated reporting in late 2026. Nothing on the page is a hands-on flight test, and the page
says so in the "How this page was made" section.

Re-verify before launch:
- Current prices and stock
- Any change to FAA recreational rules
- Whether the Mini 5 Pro has gained official US distribution
