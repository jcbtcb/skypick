/* ==========================================================================
   SkyPick — site configuration
   Edit this file. Nothing else needs to change.
   ========================================================================== */

window.SITE_CONFIG = {
  brand: "SkyPick",

  /* Shown in the hero, the method section and the footer. */
  updated: "December 2, 2026",

  /* ---------------------------------------------------------------------
     AFFILIATE MODE
     ---------------------------------------------------------------------
     false  → links go to the manufacturer's official product pages.
              The disclosure text says so, honestly.
     true   → links are treated as affiliate links: they get
              rel="sponsored nofollow", and the disclosure says a
              commission may be earned.

     Only flip this to true once every URL below is a real affiliate link.
     --------------------------------------------------------------------- */
  affiliate: false,

  /* ---------------------------------------------------------------------
     PRODUCT LINKS
     ---------------------------------------------------------------------
     Replace each URL with your affiliate link when you have one.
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
    }
  }
};
