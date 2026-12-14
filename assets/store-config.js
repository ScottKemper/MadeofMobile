/* =====================================================================
   STORE SETTINGS — the only file you need to edit for the shop and
   custom-order pages. Prices, designs, Square links and contact info.
   ===================================================================== */
window.STORE = {
  brand: "Made of Mobile",            // name shown in the header of /shop and /custom

  /* ---- Your email -----------------------------------------------------
     Orders, custom requests and contact messages are emailed to the address
     in assets/email.js (a separate file you create once on GitHub, so site
     updates never overwrite it). It holds one line:
         window.SITE_EMAIL = "you@example.com";
     Sent through FormSubmit (formsubmit.co): free, no account. The first
     message sends you a one-time "confirm" email; click it and mail flows.
     Optional: that confirm email also gives you a random code. Put the
     code in email.js in place of the address and your address no longer
     appears anywhere in the site:  window.SITE_EMAIL = "the-code";
     Checkout works even if this is missing: customers still pay on Square. */
  email: (window.SITE_EMAIL || "").trim(),

  /* ---- Square Payment Links ------------------------------------------
     One link per price below ("Sell an item" or "Collect a payment" both
     work; no custom fields needed, the order details come by email via
     your email). Turn on shipping address if you ship.
     Leave "" and that option shows "Checkout opens soon".               */
  square: {
    birchSingle1: "https://square.link/u/r5NJjXKp",   // 1 birch coaster              $12.99
    birchFourPack: "https://square.link/u/WY5mTjZo",  // 4 birch coasters + holder    $39.99
    slateSingle1: "https://square.link/u/g1kbt4LI",   // 1 slate coaster              $9.99
    slateFourPack: "https://square.link/u/W2F6Y8pS",  // 4 slate coasters + holder    $29.99
    slateClaireSet: "https://square.link/u/9WbmwO4i",  // Claire's hand-lettered set of 6 (slate)   $40.00
    customDeposit: "https://square.link/u/38HKrWzO"   // custom artwork payment (custom page)
  },

  /* ---- Packages: prices by material (must match the Square links) -----
     Each order is one material. A four-pack can be four different designs
     or four of the same.                                                */
  packages: [
    { id: "single",   name: "Single coaster",     count: 1, max: 1,
      prices: { birch: [12.99], slate: [9.99] },
      blurb: "One coaster, engraved and finished by hand." },
    { id: "fourPack", name: "Four-pack + holder", count: 4,
      price: { birch: 39.99, slate: 29.99 },
      blurb: "Tap any four designs, or tap one design four times. Comes with a plain or MOBILE countertop holder." },
    // Claire's full set: not shown as a card; chosen with "Get all six" in the Christmas section.
    { id: "claireSet", name: "Claire’s hand-lettered set of 6", count: 6, price: { slate: 40 }, hidden: true, squareKey: "slateClaireSet" }
  ],

  /* ---- Holder choice for the four-pack (same price either way) ------- */
  holders: {
    plain:  { name: "Plain holder",  note: "Simple, clean lines" },
    mobile: { name: "MOBILE holder", note: "MOBILE lettering forms the walls" }
  },

  /* ---- Materials ----------------------------------------------------- */
  materials: {
    birch: { name: "Birch", spec: "95 mm, 1/4\" birch plywood, sealed with spar polyurethane, set in a 3D-printed collar with a cork back." },
    slate: { name: "Slate", spec: "101 mm natural slate. The design is frosted white into the dark stone." }
  },

  /* ---- Ring (3D-printed collar) colors ------------------------------
     Offered on birch coasters. Slate tiles have no ring.               */
  rings: {
    black: { name: "Black sparkle", note: "Silver-sparkle black" },
    brown: { name: "Dark brown",    note: "Warm dark brown" }
  },
  ringMaterials: ["birch"],

  /* ---- Collections ----------------------------------------------------
     Design previews live in images/designs/ as <id>-birch.webp and
     <id>-slate.webp. Make them from your engraving files with
     tools/make_previews.py (see README). Until a preview is there, the
     page draws a plain stand-in disc with the design name.
     materials: which materials each design is made in.                */
  collections: [
    { id: "city", name: "City Collection", title: "The City Collection",
      lede: "Ten Gulf Coast designs, each engraved by hand in warm birch or dark natural slate. Mix and match any designs and materials.",
      designs: [
        { id: "mobile-bay",          name: "Mobile Bay",          materials: ["birch", "slate"] },
        { id: "explore-mobile",      name: "Explore Mobile",      materials: ["birch", "slate"] },
        { id: "heron",               name: "Heron",               materials: ["birch", "slate"] },
        { id: "shrimp-boat",         name: "Shrimp Boat",         materials: ["birch", "slate"] },
        { id: "mardi-gras",          name: "Mardi Gras",          materials: ["birch", "slate"] },
        { id: "live-oak",            name: "Live Oak",            materials: ["birch", "slate"] },
        { id: "magnolia",            name: "Magnolia",            materials: ["birch", "slate"] },
        { id: "blue-crab",           name: "Blue Crab",           materials: ["birch", "slate"] },
        { id: "oyster",              name: "Oyster",              materials: ["birch", "slate"] },
        { id: "sweet-home-alabama",  name: "Sweet Home Alabama",  materials: ["birch", "slate"] }
      ] },
    { id: "christmas", name: "Christmas", title: "The Christmas Collection",
      lede: "A Gulf Coast Christmas, engraved for the season: scenes on warm birch in your choice of ring, and Claire’s hand-lettered sayings on slate.",
      seasonal: "Limited holiday run",
      designs: [
        { id: "santas-gulf-coast-stop",  name: "Santa’s Gulf Coast Stop",  materials: ["birch"] },
        { id: "christmas-under-the-oaks", name: "Christmas Under the Oaks", materials: ["birch"] },
        { id: "azalea-city-christmas",   name: "Azalea City Christmas",   materials: ["birch"] },
        { id: "christmas-in-mobile",     name: "Christmas in Mobile",     materials: ["birch"] },
        // Claire's hand-lettered sayings (slate only). "group" puts them under their own heading.
        { id: "claire-all-is-calm",      name: "All is calm, all is bright", materials: ["slate"], group: "claire" },
        { id: "claire-merry-and-bright", name: "Merry & bright",             materials: ["slate"], group: "claire" },
        { id: "claire-joy-to-the-world", name: "Joy to the world",           materials: ["slate"], group: "claire" },
        { id: "claire-oh-come",          name: "Oh come let us adore Him",   materials: ["slate"], group: "claire" },
        { id: "claire-o-holy-night",     name: "O holy night",               materials: ["slate"], group: "claire" },
        { id: "claire-merry-christmas",  name: "Merry Christmas",            materials: ["slate"], group: "claire" }
      ],
      groups: { claire: { title: "Hand-lettered by Claire", note: "Slate only. Buy them like any coaster, or get the whole set of six.", setPackage: "claireSet",
                         more: { href: "../claire/", text: "See all of Claire’s Creations" } } } }
  ],

  /* ---- Claire's Creations (/claire/) ----------------------------------
     Claire's own designs, grouped by category. To add a piece, add a line
     to that category's "items", e.g.
       { id: "aurora-lamp", name: "Aurora lamp", price: 45, status: "available",
         note: "Twisted translucent shade, warm white glow.",
         buy: "https://square.link/u/XXXX" },
     status: "available" (shows a Buy button when "buy" has a Square link),
             "order"  (Made to order: Ask Claire button),
             "soon"   (Coming soon), "sold" (One of a kind, sold).
     price can be a number (45) or text ("From $30").
     Photo: images/claire/<id>.webp, square, about 800 px. Until it's
     there, the page draws a simple stand-in.
     The Coasters category pulls Claire's hand-lettered designs from the
     Christmas collection automatically (the "claire" group).            */
  claire: {
    title: "Claire’s Creations",
    intro: "Hand-lettered coasters, glowing lamps, kinetic art and 3D-printed pieces, each one designed and finished by Claire.",
    sections: [
      { id: "coasters", name: "Coasters", fromGroup: "claire",
        lede: "Claire’s hand-lettered Christmas sayings, frosted into natural slate." },
      { id: "lamps", name: "Lamps",
        lede: "Printed lamps in Claire’s own shapes and colors, made to glow.",
        items: [] },
      { id: "kinetic", name: "Kinetic art",
        lede: "Pieces that move, spin and play with light.",
        items: [] },
      { id: "prints", name: "3D prints",
        lede: "Small printed decor, finished and decorated by hand.",
        items: [
          { id: "mini-trees", name: "Decorated mini trees", status: "soon",
            note: "Fuzzy printed Christmas trees, each decorated by hand with tiny lights." }
        ] }
    ]
  },

  /* Shown under the checkout button. Edit to match how you deliver. */
  fulfillmentNote: "Free pickup in Mobile, or $6 flat-rate shipping.",

  /* ---- Shipping and sales tax ------------------------------------------
     Square adds these on its checkout page; the site shows the same numbers
     so customers see the full price first. Keep them matching Square:
       shipping fee  = Payment links > Settings > General > Fulfillment
       tax rate      = your sales tax settings in Square
     The site's tax is an estimate on the coasters (not shipping); Square
     works out the exact amount. */
  shipping: { fee: 6, label: "Flat-rate shipping (USPS)", pickupLabel: "Free pickup in Mobile" },
  tax: { rate: 0.10, label: "Sales tax (Mobile, AL)" },

  /* ---- Custom orders -------------------------------------------------- */
  custom: {
    // Requests go to STORE.email above (via FormSubmit). Leave email blank
    // and the request form waits until it's set.
    designFee: 20,                    // custom design: regular coaster price + this, once per design
    depositPercent: 50,               // shown in the steps; collected with customDeposit
    notice: "",                       // optional banner, e.g. "Order by Dec 12 for Christmas"
    options: [
      { id: "slate-photo",  name: "Custom slate photo coaster", price: "From $29.99",
        text: "Your church, home, storefront or pet, engraved as a frosted photo on 101 mm slate." },
      { id: "birch-set",    name: "Custom birch coasters",      price: "From $32.99",
        text: "Your logo, monogram or artwork on birch coasters in our printed collars." },
      { id: "photo-frame",  name: "Backlit engraved photo frame", price: "From $99",
        text: "A photo engraved on birch with a soft halo glow and an engraved nameplate." },
      { id: "slate-art",    name: "Slate plates & wall hangings", price: "Quote",
        text: "Larger engraved slate up to 12 × 12 in: maps, landmarks, family names and art for the wall or shelf." },
      { id: "business",     name: "Business & event orders",    price: "Quote",
        text: "Client gifts, team sets, awards and event favors, made in Mobile." },
      // Shown on the custom page with a "Design yours" button that opens its designer.
      { id: "vase",         name: "Custom vase or lamp",        price: "Lamp pairs $99", designer: "../vases/design/",
        text: "Shape your own 3D-printed vase or glowing lamp in our designer, then send it to us." },
      { id: "kinetic",      name: "Kinetic light art",          price: "Quote", designer: "../kinetic/design/",
        text: "Two glowing discs that spin into endless patterns or reveal a hidden portrait. Design it, then send it." }
    ]
  },

  /* ---- Lamps & vases (vases/) and kinetic art (kinetic/) --------------
     The pieces listed on each shop page. Each line:
       { id, name, img, note,
         price: 45 or "From $45" (leave out to show "Price on request"),
         status: "order" (Made to order) | "available" (In stock) |
                 "soon" (Coming soon) | "sold" (Sold),
         buy: "https://square.link/u/XXXX"  (only for in-stock pieces),
         design: "MOM-L2:..."  (lamps: the designer code, so "Make it yours"
                                opens it; copy it from the designer's code box)
         preset: "Flower rings" (kinetic: an example from the designer) }
     Swap img for a real photo (images/products/<id>.webp) when you have one. */
  catalog: {
    lamps: {
      title: "Lamps & vases",
      intro: "Glowing lamps and sculpted vases, 3D printed to order in Mobile. Pick one of ours, or make it yours in the designer.",
      designer: "design/", kind: "vase",
      items: [
      { id: "ring-six", name: "Six-column ring lamp", status: "order", img: "images/gallery/lamp-ring.webp",
        design: "MOM-L2:triangle:round:150:slate:1:black:H180:W34:S100:T120:P0:B0:C25:R12:D6:V100:Q0:Kl:G6",
        note: "Six triangle columns twist together around a warm center light, on a slate-top base." },
      { id: "fused-six", name: "Fused six-strand lamp", status: "order", img: "images/gallery/lamp-fused.webp",
        design: "MOM-L2:triangle:round:150:slate:1:black:H180:W44:S100:T120:P0:B0:C25:R12:D6:V100:Q0:Kl:G6:U1",
        note: "Six columns merged into one shade that twists like a rope, printed as a single piece." },
      { id: "hexagon-lamp", name: "Twisted hexagon lamp", status: "order", img: "images/gallery/lamp-hexagon.webp",
        design: "MOM-L2:hexagon:round:130:birch:1:black:H170:W75:S100:T240:P0:B0:C25:R12:D6:V100:Q0:Kl",
        note: "A tall hexagon shade with a deep twist, on a birch-top base." },
      { id: "square-pair", name: "Mirrored square lamp pair", price: 99, status: "order", img: "images/gallery/lamp-pair.webp",
        design: "MOM-L2:square:round:130:slate:1:black:H180:W60:S100:T200:P0:B0:C25:R12:D6:V100:Q2:Kl",
        note: "Two twisted square lamps that mirror each other: one turns left, one turns right." },
      { id: "star-ring", name: "Eight-star ring lamp", status: "order", img: "images/gallery/lamp-star-ring.webp",
        design: "MOM-L2:star:round:150:slate:1:black:H180:W30:S100:T120:P0:B0:C25:R12:D6:V100:Q0:Kl:G8",
        note: "Eight star-shaped columns wind around each other, glowing from the center." },
      { id: "triangle-vase", name: "Twisted triangle vase", status: "order", img: "images/gallery/vase-twist.webp",
        design: "MOM-L2:triangle:round:130:integrated:1:black:H180:W70:S100:T180:P0:B0:C25:R12:D6:V100:Q0:Kv",
        note: "A spiraling three-sided vase with an open top and a solid floor." },
      { id: "petal-vase", name: "Petal vase", status: "order", img: "images/gallery/vase-petal.webp",
        design: "MOM-L2:petal:round:130:integrated:1:black:H200:W80:S100:T90:P-30:B0:C25:R0:D0:V100:Q0:Kv",
        note: "A soft petal outline with a gentle twist, wider at the shoulder." }
      ]
    },
    kinetic: {
      title: "Kinetic light art",
      intro: "Two thin glowing discs turn against each other into patterns that never repeat. Each piece is made to order with a warm LED backlight.",
      designer: "design/", kind: "kinetic",
      items: [
      { id: "flower-rings", name: "Flower rings", status: "order", img: "images/gallery/kinetic-flower-rings.webp", preset: "Flower rings",
        note: "Two flower patterns turn against each other into blooming rings." },
      { id: "honeycomb", name: "Honeycomb", status: "order", img: "images/gallery/kinetic-honeycomb.webp", preset: "Honeycomb",
        note: "Hexagon grids that ripple into honeycomb waves as they turn." },
      { id: "spiral-dance", name: "Spiral dance", status: "order", img: "images/gallery/kinetic-spiral-dance.webp", preset: "Spiral dance",
        note: "Opposite spirals that swirl in and out as the discs spin." },
      { id: "fan-moire", name: "Fan moiré", status: "order", img: "images/gallery/kinetic-fan-moire.webp", preset: "Fan moiré",
        note: "Fine spokes that fan into bold sweeping bands." },
      { id: "ripples", name: "Ripples", status: "order", img: "images/gallery/kinetic-ripples.webp", preset: "Ripples",
        note: "Off-center rings that roll outward like water." },
      { id: "stained-glass", name: "Stained glass", status: "order", img: "images/gallery/kinetic-stained-glass.webp", preset: "Stained glass",
        note: "Red spokes over blue rings: color that shifts as it turns." }
      ]
    }
  },

  /* ---- Starting prices -----------------------------------------------
     Shown on the home page cards and in the vase and kinetic designers.
     Plain text, so write anything ("From $45", "Price by quote").
     Leave a line "" to hide it. */
  startingPrices: {
    engraving: "Coasters from $9.99 · custom from $29.99",
    vases:     "Mirrored lamp pairs $99 · single vases and lamps priced by quote",
    kinetic:   "Priced by quote: we confirm by email before you pay"
  },

  /* ---- Real photos on the home page ------------------------------------
     Upload a photo (square works best, about 1200 px, .jpg or .webp) to
     images/home/ on GitHub, then put its path here. Blank = the render. */
  photos: {
    engraving: "",   // e.g. "images/home/coasters-photo.jpg"
    vases:     "",
    kinetic:   "",  // a photo here replaces the looping video
    claire:    ""
  },

  /* Terms & Conditions, returns included, are on terms/index.html.
     They read the shipping fee and tax rate from above. */

  /* ---- Gallery (gallery/ page) ------------------------------------------
     One list per section. Add real photos by uploading them to
     images/gallery/ on GitHub and adding a line like:
       { src: "images/gallery/heron-set.jpg", caption: "Heron set on the porch" },
     Items marked preview: true get a small "Preview" tag (renders, not photos).
     Put photos first; delete the previews once you have enough photos. */
  gallery: {
    engraving: [
      { src: "images/designs/mobile-bay-birch.webp", caption: "Mobile Bay, birch", preview: true },
      { src: "images/designs/heron-slate.webp", caption: "Heron, slate", preview: true },
      { src: "images/designs/shrimp-boat-birch.webp", caption: "Shrimp boat, birch", preview: true },
      { src: "images/designs/oyster-slate.webp", caption: "Oyster, slate", preview: true },
      { src: "images/designs/mardi-gras-birch.webp", caption: "Mardi Gras, birch", preview: true },
      { src: "images/designs/live-oak-slate.webp", caption: "Live oak, slate", preview: true },
      { src: "images/designs/magnolia-birch.webp", caption: "Magnolia, birch", preview: true },
      { src: "images/designs/christmas-under-the-oaks-birch.webp", caption: "Christmas under the oaks, birch", preview: true },
      { src: "images/designs/claire-merry-christmas-slate.webp", caption: "Merry Christmas, Claire’s lettering on slate", preview: true },
      { src: "images/designs/santas-gulf-coast-stop-birch.webp", caption: "Santa’s Gulf Coast stop, birch", preview: true }
    ],
    vases: [
      { src: "images/gallery/lamp-ring.webp", caption: "Ring lamp: six triangle columns twisting together around a center light", preview: true },
      { src: "images/gallery/lamp-fused.webp", caption: "Fused ring lamp: six columns merged into one twisting shade", preview: true },
      { src: "images/gallery/lamp-hexagon.webp", caption: "Twisted hexagon lamp on a birch-top base", preview: true },
      { src: "images/gallery/lamp-pair.webp", caption: "Mirrored pair of square lamps", preview: true },
      { src: "images/gallery/lamp-star-ring.webp", caption: "Ring lamp: eight star columns", preview: true },
      { src: "images/gallery/vase-twist.webp", caption: "Twisted triangle vase", preview: true },
      { src: "images/gallery/vase-petal.webp", caption: "Petal vase", preview: true }
    ],
    kinetic: [
      { src: "images/gallery/kinetic-flower-rings.webp", caption: "Flower rings", preview: true },
      { src: "images/gallery/kinetic-honeycomb.webp", caption: "Honeycomb", preview: true },
      { src: "images/gallery/kinetic-spiral-dance.webp", caption: "Spiral dance", preview: true },
      { src: "images/gallery/kinetic-fan-moire.webp", caption: "Fan moiré", preview: true },
      { src: "images/gallery/kinetic-ripples.webp", caption: "Ripples", preview: true },
      { src: "images/gallery/kinetic-stained-glass.webp", caption: "Stained glass", preview: true }
    ]
  },

  /* ---- Visitor counts ----------------------------------------------------
     Free, privacy-friendly counts with GoatCounter (goatcounter.com):
     sign up, pick a code (e.g. "madeofmobile" for madeofmobile.goatcounter.com),
     and put the code here. Blank = no counter. */
  analytics: { goatcounter: "" }
};

/* Site-wide helper: the visitor counter. */
(function () {
  var S = window.STORE;
  function run() {
    var gc = S.analytics && String(S.analytics.goatcounter || "").trim();
    if (gc && /^[a-z0-9-]+$/i.test(gc) && !document.querySelector("script[data-goatcounter]")) {
      var t = document.createElement("script");
      t.async = true; t.src = "https://gc.zgo.at/count.js";
      t.setAttribute("data-goatcounter", "https://" + gc + ".goatcounter.com/count");
      document.body.appendChild(t);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})();
