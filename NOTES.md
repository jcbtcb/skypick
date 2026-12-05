# NOTES.md - Handoff Guide

## 🚀 What this site is
SkyPick is a small, independent buying guide focused on helping beginners choose their first camera drone. The main focus is the DJI Mini 4 Pro, with honest comparisons to the DJI Mini 3 and DJI Flip. The site is designed to be a research-based guide, not a hands-on flight review, and is explicitly not affiliated with DJI or Amazon.

## 🛠️ How to edit it
The primary configuration, including the brand name and product links, is managed in `js/config.js`.
*   **To add affiliate links:** You must apply to Amazon Associates (or other programs), paste the real affiliate URLs into `js/config.js`, and then flip the `affiliate: false` setting to `affiliate: true`.
*   **General edits:** Most content is in `index.html` and `about.html`.

## ✅ What's finished
*   The core content of the guide is complete.
*   The site structure and basic design are functional.
*   The compliance checklist items (like trademark notes and disclosure) are mostly handled.

## 🚧 What's not done yet
*   **Amazon Affiliate Links:** Amazon support is wired (`amazon` block in `js/config.js`; links are built from each product's `asin` + tag). `holiday.html` has tagged Amazon picks. Remaining: Amazon Associates approval, then confirm the tag in the dashboard. The DJI manufacturer links stay non-affiliate (`affiliate: false`) until a real DJI/Impact link exists.
*   **Deals Page:** The `deals.html` page is maintained; keep prices/stock out of it and update the linked listings only when they really change.

---
*Do not include any passwords, emails, or keys.*