# NOTES.md - Handoff Guide

## 🚀 What this site is
SkyPick is a small, independent buying guide focused on helping beginners choose their first camera drone. The main focus is the DJI Mini 4 Pro, with honest comparisons to the DJI Mini 3 and DJI Flip. The site is designed to be a research-based guide, not a hands-on flight review, and is explicitly not affiliated with DJI or Amazon.

## 🛠️ How to edit it
The primary configuration, including the brand name and product links, is managed in `js/config.js`.
*   **To add an Amazon affiliate link:** copy the SiteStripe link, take **only the 10-character ASIN** out of it, and add `asin: "XXXXXXXXXX"` to that product in `js/config.js`. Do **not** paste the full URL — `js/site.js` builds `https://www.amazon.com/dp/<ASIN>?tag=skypick20-20` and adds `rel="sponsored nofollow"` automatically. Nothing else needs flipping; Amazon uses the `amazon.enabled` switch, not `affiliate`.
*   **To add a DJI affiliate link:** replace the dji.com URL first, then flip `affiliate: false` → `true` once **every** manufacturer URL is a real affiliate link. Never claim a commission on a plain dji.com link.
*   **General edits:** Most content is in `index.html` and `about.html`.

## ✅ What's finished
*   The core content of the guide is complete.
*   The site structure and basic design are functional.
*   The compliance checklist items (like trademark notes and disclosure) are mostly handled.

## 🚧 What's not done yet
*   **Amazon Affiliate Links:** Amazon support is wired (`amazon` block in `js/config.js`; links are built from each product's `asin` + tag). `holiday.html` has tagged Amazon picks. Amazon Associates was accepted 2026-12-05 and the tracking ID `skypick20-20` is confirmed via SiteStripe. Remaining: add ASINs for any new products you want to link. The DJI manufacturer links stay non-affiliate (`affiliate: false`) until a real DJI/Impact link exists. Never link third-party drone batteries or generic prop guards.
*   **Deals Page:** The `deals.html` page is maintained; keep prices/stock out of it and update the linked listings only when they really change.

---
*Do not include any passwords, emails, or keys.*