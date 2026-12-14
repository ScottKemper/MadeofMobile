/* =====================================================================
   STORE SETTINGS — the only file you need to edit for the shop and
   custom-order pages. Prices, designs, Square links and contact info.
   ===================================================================== */
window.STORE = {
  brand: "Made of Mobile",            // name shown in the header of /shop and /custom

  /* ---- Your email -----------------------------------------------------
     Orders and custom requests are emailed here through FormSubmit
     (formsubmit.co): free, no account. The very first order sends you a
     one-time "confirm" email from FormSubmit; click it and orders flow.
     Checkout works even if this is blank or an email fails: the customer
     always goes on to pay on Square.                                     */
  email: "",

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
  fulfillmentNote: "Free pickup in Mobile, or choose shipping at checkout.",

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
      { id: "business",     name: "Business & event orders",    price: "Quote",
        text: "Client gifts, team sets, awards and event favors, made in Mobile." }
    ]
  }
};
