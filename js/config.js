/* ==========================================================================
   SkyPick — site configuration
   Edit this file. Nothing else needs to change.
   ========================================================================== */

window.SITE_CONFIG = {
  brand: "SkyPick",

  /* Shown in the hero, the method section and the footer. */
  updated: "December 5, 2026",

  /* ---------------------------------------------------------------------
     MANUFACTURER LINKS (DJI et al.)
     ---------------------------------------------------------------------
     false  → links go to the manufacturer's official product pages.
     true   → those links get rel="sponsored nofollow" and the disclosure
              says a commission may be earned.

     Only flip this to true once every URL below is a real affiliate link.
     --------------------------------------------------------------------- */
  affiliate: false,

  /* ---------------------------------------------------------------------
     AMAZON ASSOCIATES
     ---------------------------------------------------------------------
     Amazon links are built from a product's ASIN plus this tag, so the
     same ASIN can never be pasted with the wrong tag or a stale URL.
     Set enabled:false to fall back to plain Amazon links (no tag).
     --------------------------------------------------------------------- */
  amazon: {
    enabled: true,
    tag: "skypick20-20",
    marketplace: "www.amazon.com"
  },

  /* ---------------------------------------------------------------------
     PRODUCT LINKS
     ---------------------------------------------------------------------
     - url  → the link is used as-is (manufacturer or retailer page)
     - asin → an Amazon ASIN; the link is built as
              https://www.amazon.com/dp/<ASIN>?tag=<amazon.tag>

     Replace each DJI URL with an affiliate link when you have one.
     Amazon Associates example:
       https://www.amazon.com/dp/B0XXXXXXXX?tag=yourtag-20
     --------------------------------------------------------------------- */
  products: {
    mini4pro: {
      name: "DJI Mini 4 Pro",
      url: "https://www.dji.com/mini-4-pro"
    },
    mini3: {
      name: "DJI Mini 3",
      url: "https://www.dji.com/mini-3"
    },
    flip: {
      name: "DJI Flip",
      url: "https://www.dji.com/flip"
    },

    /* Holographic holiday picks. Stock and prices were checked on
       December 5, 2026; the Amazon listing is the source of truth. */
    holoTree20: {
      name: "Missyou 20.5-inch Holographic Christmas Tree Fan",
      asin: "B08MV7YWTD"
    },
    holoTree16: {
      name: "Missyou 16.5-inch Holographic Christmas Tree Fan",
      asin: "B08MWQQHCD"
    },
    holoFan16: {
      name: "16.5-inch 3D Hologram Fan with Desktop Stand",
      asin: "B0HDTD1YMM"
    },

    /* Drone accessories. ASINs only, so the Amazon tag is always applied.
       Spare batteries and prop guards are deliberately NOT linked here:
       third-party drone batteries are a safety risk, and cheap guards are
       generic. Buy genuine DJI parts from DJI or an authorized dealer. */
    accSD: {
      name: "SanDisk Extreme 128 GB microSDXC",
      asin: "B09X7BK27V"
    },
    accND: {
      name: "DJI Mini 4 Pro ND Filters Set",
      asin: "B0CGLNQFNK"
    },
    accPad: {
      name: "FPVtosky reflective drone landing pad",
      asin: "B0FQTGP8JV"
    },
    accCase: {
      name: "Lykus Titan MM410 hard case",
      asin: "B0CLRWL9SP"
    },
  }
};
