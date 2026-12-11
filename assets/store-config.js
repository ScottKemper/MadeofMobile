/* =====================================================================
   STORE SETTINGS — the only file you need to edit for the shop and
   custom-order pages. Prices, designs, Square links and contact info.
   ===================================================================== */
window.STORE = {
  brand: "Made of Mobile",            // name shown in the header of /shop and /custom

  /* ---- Square Payment Links ------------------------------------------
     Create each one in Square Dashboard > Payments > Payment links >
     Create link > "Collect a payment". Give it the fixed price below,
     turn on a custom field titled "Your designs", and turn on shipping
     address if you ship. Paste the link (https://square.link/u/...) here.
     Leave "" and that option shows "Checkout opens soon".               */
  square: {
    birchSingle1: "",   // 1 birch coaster              $12.99
    birchFourPack: "",  // 4 birch coasters + holder    $39.99
    slateSingle1: "",   // 1 slate coaster              $9.99
    slateFourPack: "",  // 4 slate coasters + holder    $29.99
    customDeposit: ""   // custom-order deposit: "Collect a payment" with
                        // "Allow buyer to set the price" ON and a custom
                        // field titled "Order name or reference"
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
      blurb: "Tap any four designs, or tap one design four times. Comes with a plain or MOBILE countertop holder." }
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
      lede: "A Gulf Coast Christmas, engraved for the season on warm birch in your choice of ring.",
      materials: ["birch"],
      seasonal: "Limited holiday run · Birch only",
      designs: [
        { id: "santas-gulf-coast-stop",  name: "Santa’s Gulf Coast Stop",  materials: ["birch"] },
        { id: "christmas-under-the-oaks", name: "Christmas Under the Oaks", materials: ["birch"] },
        { id: "azalea-city-christmas",   name: "Azalea City Christmas",   materials: ["birch"] },
        { id: "christmas-in-mobile",     name: "Christmas in Mobile",     materials: ["birch"] }
      ] }
  ],

  /* Shown under the checkout button. Edit to match how you deliver. */
  fulfillmentNote: "Free pickup in Mobile, or choose shipping at checkout.",

  /* ---- Custom orders -------------------------------------------------- */
  custom: {
    // Where the request form is sent. Paste a Formspree form URL
    // (https://formspree.io/f/xxxxxxx). Leave "" and the form opens the
    // customer's email app with everything filled in, sent to contactEmail.
    formEndpoint: "",
    contactEmail: "",                 // e.g. hello@madeofmobile.com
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
