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
*   **Amazon Affiliate Links:** The links are currently set to non-affiliate mode (`affiliate: false` in `js/config.js`). This needs to be completed before launch.
*   **Deals Page:** The `deals.html` page is referenced but needs ongoing content maintenance and integration.

---
*Do not include any passwords, emails, or keys.*