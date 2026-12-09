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

    /* -------------------------------------------------------------------
       DRONE ASIN INDEX — added 2026-12-09 at the site owner's request.
       Titles were read from the Amazon listings that day. These are not
       picks: many are third-party bundles. Stock, seller and price change;
       the listing is the source of truth. No batteries or prop guards.
       ------------------------------------------------------------------- */
    asin_B07FTJ8RXY: {
      name: "DJI Flip with RC 2 screen remote controller",
      asin: "B07FTJ8RXY"
    },
    asin_B07FTPX71F: {
      name: "DJI Neo mini drone with 4K camera (controller-free)",
      asin: "B07FTPX71F"
    },
    asin_B07FTRYVT5: {
      name: "DJI Neo Fly More Combo, mini drone with 4K camera",
      asin: "B07FTRYVT5"
    },
    asin_B07FVZFFXD: {
      name: "DJI Air 3S Fly More Combo (RC 2), 4K drone",
      asin: "B07FVZFFXD"
    },
    asin_B0813TRZMF: {
      name: "DJI Mini 4 Pro Fly More Combo with RC 2",
      asin: "B0813TRZMF"
    },
    asin_B08VNW67MF: {
      name: "Holy Stone HS175D GPS drone with 4K camera",
      asin: "B08VNW67MF"
    },
    asin_B0BL3NZT5D: {
      name: "DJI Mini 3 with DJI RC",
      asin: "B0BL3NZT5D"
    },
    asin_B0BL3R3L45: {
      name: "DJI Mini 3 Fly More Combo with DJI RC",
      asin: "B0BL3R3L45"
    },
    asin_B0BL3T49JF: {
      name: "DJI Mini 3, 3-axis gimbal camera drone",
      asin: "B0BL3T49JF"
    },
    asin_B0BPMVTJBT: {
      name: "DJI Mini 3 camera drone with RC smart controller and Fly More Kit",
      asin: "B0BPMVTJBT"
    },
    asin_B0CFF4RYDM: {
      name: "DJI Mini 4 Pro Fly More Combo with DJI RC 2",
      asin: "B0CFF4RYDM"
    },
    asin_B0CS6GJJJG: {
      name: "DJI Avata 2 Fly More Combo, FPV drone 4K",
      asin: "B0CS6GJJJG"
    },
    asin_B0CXJCXN17: {
      name: "DJI Mini 4K Fly More Combo",
      asin: "B0CXJCXN17"
    },
    asin_B0CXJDDJ9X: {
      name: "DJI Mini 4K drone with 4K camera, under 249 g",
      asin: "B0CXJDDJ9X"
    },
    asin_B0DDS1368S: {
      name: "DJI Neo three-pack combo, mini drone",
      asin: "B0DDS1368S"
    },
    asin_B0DDGFHH7R: {
      name: "Holy Stone Sentinel HS600D gimbal drone",
      asin: "B0DDGFHH7R"
    },
    asin_B0DHG4G5L2: {
      name: "Ruko F11PRO 2 drone with 6K camera",
      asin: "B0DHG4G5L2"
    },
    asin_B0DJ1FKDGP: {
      name: "DJI Flip Fly More Combo with RC 2",
      asin: "B0DJ1FKDGP"
    },
    asin_B0DS2HDF1M: {
      name: "DJI Mavic 4 Pro drone with DJI RC 2",
      asin: "B0DS2HDF1M"
    },
    asin_B0DYVJ9R5D: {
      name: "Bwine F7GIM drone, 4K video / 6K photo",
      asin: "B0DYVJ9R5D"
    },
    asin_B0F4WZ3Q2J: {
      name: "DJI Mini 4K camera drone combo, 2 batteries",
      asin: "B0F4WZ3Q2J"
    },
    asin_B0F66ZJYF5: {
      name: "Bwine F7MINI 4K drone with camera",
      asin: "B0F66ZJYF5"
    },
    asin_B0F6XJ7W9M: {
      name: "DJI Mini 5 Pro ultra-light drone with camera",
      asin: "B0F6XJ7W9M"
    },
    asin_B0F6XK911R: {
      name: "DJI Mini 5 Pro Fly More Combo Plus with DJI RC 2",
      asin: "B0F6XK911R"
    },
    asin_B0F6XN1J7K: {
      name: "DJI Mini 5 Pro Fly More Combo with DJI RC 2",
      asin: "B0F6XN1J7K"
    },
    asin_B0FB3SBPJ7: {
      name: "Bwine F7GB2 Pro drone with camera",
      asin: "B0FB3SBPJ7"
    },
    asin_B0FJ1QH15P: {
      name: "DJI Neo 2 Motion Fly More Combo with RC Motion 3 and Goggles N3",
      asin: "B0FJ1QH15P"
    },
    asin_B0FJ1STVP4: {
      name: "DJI Neo 2 Fly More Combo with RC-N3",
      asin: "B0FJ1STVP4"
    },
    asin_B0FMSRPKFH: {
      name: "DJI Mavic 4 Pro drone 6K60 HDR bundle",
      asin: "B0FMSRPKFH"
    },
    asin_B0FS11M69S: {
      name: "DJI Avata 2 Fly Smart Combo, FPV drone 4K",
      asin: "B0FS11M69S"
    },
    asin_B0FSL3XKX3: {
      name: "Potensic Atom 2 Fly More Combo",
      asin: "B0FSL3XKX3"
    },
    asin_B0FVNLZ7D5: {
      name: "DJI Mini 3 with DJI RC, Fly More Combo bundle",
      asin: "B0FVNLZ7D5"
    },
    asin_B0FY7DFQNF: {
      name: "DJI Mini 3 drone with DJI RC bundle",
      asin: "B0FY7DFQNF"
    },
    asin_B0G1BY9H6G: {
      name: "Ruko U11MINI 4K camera drone",
      asin: "B0G1BY9H6G"
    },
    asin_B0G21LP9F4: {
      name: "DJI Mini 4 Pro Fly More Combo Plus with RC 2",
      asin: "B0G21LP9F4"
    },
    asin_B0G4R9GZYR: {
      name: "DJI Avata 360 Fly More Combo, 8K 360 camera drone",
      asin: "B0G4R9GZYR"
    },
    asin_B0GGB37V49: {
      name: "Ruko F11PRO 2 Plus camera drone (48MP)",
      asin: "B0GGB37V49"
    },
    asin_B0GS77FXYC: {
      name: "DJI Mini 5 Pro RC2 Fly More Combo Plus bundle",
      asin: "B0GS77FXYC"
    },
    asin_B0GSXBGP4N: {
      name: "DJI Mini 5 Pro + Fly More Combo with DJI RC 2",
      asin: "B0GSXBGP4N"
    },
    asin_B0GT6ZNSGN: {
      name: "DJI Mini 5 Pro Fly More Combo with RC 2, extended flight bundle",
      asin: "B0GT6ZNSGN"
    },
    asin_B0GWZRQ6QR: {
      name: "DJI Mini 3 with DJI RC bundle",
      asin: "B0GWZRQ6QR"
    },
    asin_B0GWR5JK29: {
      name: "DJI Neo 2 Fly More Combo with RC-N3 bundle",
      asin: "B0GWR5JK29"
    },
    asin_B0GX1944MM: {
      name: "DJI Mini 4K Fly More Combo (3 batteries)",
      asin: "B0GX1944MM"
    },
    asin_B0GX2JFTZ3: {
      name: "DJI Mini 5 Pro Fly More Combo with RC 2",
      asin: "B0GX2JFTZ3"
    },
    asin_B0GX2QRJ57: {
      name: "DJI Air 3S drone with RC 2 Fly More Combo",
      asin: "B0GX2QRJ57"
    },
    asin_B0GYF9HQ6N: {
      name: "DJI Mini 4K storage bundle with drone",
      asin: "B0GYF9HQ6N"
    },
    asin_B0GYFB9R1K: {
      name: "DJI Mini 4K protection bundle with drone",
      asin: "B0GYFB9R1K"
    },
    asin_B0H27343DY: {
      name: "DJI Mini 5 Pro Fly More PLUS Combo bundle",
      asin: "B0H27343DY"
    },
    asin_B0H2H6P8VH: {
      name: "DJI Mini 3 drone bundle with 4K camera and accessories",
      asin: "B0H2H6P8VH"
    },
    asin_B0H37XD8MF: {
      name: "DJI Mini 5 Pro Fly More Combo with RC 2 bundle",
      asin: "B0H37XD8MF"
    },
    asin_B0H3PFDHXT: {
      name: "DJI Mini 5 Pro Fly More Combo Plus with RC 2",
      asin: "B0H3PFDHXT"
    },
    asin_B0HF7S84LY: {
      name: "Ruko F11PRO 2 Plus (RC4) drone",
      asin: "B0HF7S84LY"
    },
    asin_B0HFLSFWJM: {
      name: "DJI Mini 5 Pro Fly More Combo with RC 2 (4 batteries)",
      asin: "B0HFLSFWJM"
    },
    asin_B0HFTH8BSR: {
      name: "DJI Mini 5 Pro drone with RC 2 (4 batteries)",
      asin: "B0HFTH8BSR"
    },
    asin_B0HJR7QYKP: {
      name: "PLEGBLE PL-711 GPS drone with 4K camera",
      asin: "B0HJR7QYKP"
    },
    asin_B0HK82NG88: {
      name: "DJI Phantom drone for GoPro",
      asin: "B0HK82NG88"
    },
    asin_B0HKKHVS54: {
      name: "4K UHD camera drone with LCD screen remote",
      asin: "B0HKKHVS54"
    },
    asin_B0HKT8JFRN: {
      name: "DJI Mini 5 Pro drone 4K bundle with RC 2",
      asin: "B0HKT8JFRN"
    },
    asin_B0HMGRG8CK: {
      name: "Mavic 3 MultiSpectral drone",
      asin: "B0HMGRG8CK"
    },
    asin_B0HMGXDSYX: {
      name: "Matrice 4T thermal drone",
      asin: "B0HMGXDSYX"
    },
    asin_B0HNR3K92M: {
      name: "DJI Mini 5 Pro drone combo (4 batteries)",
      asin: "B0HNR3K92M"
    },
    asin_B0HP7GQRT8: {
      name: "DJI Agras T50 agricultural drone (drone only)",
      asin: "B0HP7GQRT8"
    },
    asin_B0HP7GTR23: {
      name: "DJI Phantom 4 RTK quadcopter",
      asin: "B0HP7GTR23"
    },
    asin_B0HP7GYXWS: {
      name: "DJI Matrice 30T enterprise thermal drone",
      asin: "B0HP7GYXWS"
    },
    asin_B0HP782Y31: {
      name: "DJI Agras T100 agriculture drone (airframe only)",
      asin: "B0HP782Y31"
    },
    asin_B0HQ8C8WTN: {
      name: "DJI Air 3S drone with RC 2 Fly More Combo bundle",
      asin: "B0HQ8C8WTN"
    },
    asin_B0HQRVHPF6: {
      name: "DJI S900 ready to fly",
      asin: "B0HQRVHPF6"
    },
    asin_B0HSKNMM66: {
      name: "DJI Mini 5 Pro Fly More Combo with RC 2 bundle",
      asin: "B0HSKNMM66"
    }
  }
};
