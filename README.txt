MADE OF MOBILE - website (static site on Render)

PAGES
  /          Home: four choices (engraving, lamps & vases, kinetic art, Claire's Creations)
  /shop/     City and Christmas collections in birch and slate, with Square checkout
  /custom/   Custom orders: request form, photo previews; designers send their design here
  /vases/    Lamps & vases shop: the pieces listed in store-config.js > catalog.lamps,
             each with "Order this" and "Make it yours", plus a custom section.
  /vases/design/    The lamp & vase designer (ring lamps too). ?admin = STL export.
  /kinetic/  Kinetic art shop: store-config.js > catalog.kinetic, plus a custom section.
  /kinetic/design/  The kinetic art designer. ?admin = print files.
  /claire/   Claire's Creations: her coasters (from the Christmas collection),
             lamps, kinetic art and 3D prints. Add pieces in store-config.js
             under claire; photos go in images/claire/<id>.webp.
  /contact/  Contact form: messages are emailed to the address in assets/email.js
  /thanks/   Thank-you page Square sends customers back to (see SQUARE REDIRECT)
  /terms/    Terms & Conditions, returns included. Linked in every footer and at
             checkout. Edit the wording in terms/index.html; the shipping fee and
             tax rate come from store-config.js. (/policies/ now forwards here.)
  /gallery/  Engraving, vases & lamps, and kinetic art. Pictures are listed in
             store-config.js under gallery (see GALLERY below).
  /passport/ The coaster passport, parked for later: not linked from the site and
             hidden from search engines. To bring it back, link it from the menus.

DEPLOY ON RENDER (Static Site)
  Build Command: (blank)    Publish Directory: .
  Every push to GitHub redeploys.

YOUR OWN DOMAIN (e.g. madeofmobile.com), before printing any QR codes
  1. Buy the domain (Cloudflare, Namecheap, Porkbun or Squarespace Domains).
  2. Render > the site > Settings > Custom Domains > Add: the domain and www.
  3. Add the DNS records Render shows you at the domain seller, then wait for
     Render to say Verified (it adds the HTTPS certificate itself).
  4. Change the Square redirect URLs below to the new domain.
  Nothing in the site's own files needs changing: every link is relative.

VISITOR COUNTS
  Render's free plan doesn't show visits. For simple, free, no-cookie counts:
  sign up at goatcounter.com, pick a code (e.g. madeofmobile), and put it in
  store-config.js under analytics: { goatcounter: "madeofmobile" }.
  Every page then counts, and you see visits at madeofmobile.goatcounter.com.

REAL PHOTOS ON THE HOME PAGE
  Upload a square photo (about 1200 px) to images/home/ and put its path in
  store-config.js under photos, e.g. engraving: "images/home/coasters.jpg".
  If the path is wrong the render stays, so nothing breaks.

STARTING PRICES
  store-config.js > startingPrices: the line under each home card and by the
  order buttons in the vase and kinetic designers. Plain text; "" hides it.

=====================================================================
SHOP + CUSTOM SETTINGS: edit assets/store-config.js (one file)
  Prices, the designs, which materials each comes in, Square links,
  design fee, deposit %, banner text. (Your email is in assets/email.js.)
  Any option without a Square link shows "Checkout opens soon", and a
  preview bar at the top says what isn't connected yet.
=====================================================================

ORDERS AND SQUARE PAYMENT LINKS (no server, no accounts)
  How checkout works: the customer builds their set on /shop/, taps
  Checkout, enters name + email, and taps "Pay with Square". The site emails
  you the full order through FormSubmit (order number, set, material, each
  design with ring color and holder, total, name, email, note, time), then
  opens the Square link for that price. Payment never waits on the email:
  if it fails, the customer still goes to Square. Match the Square payment
  to the order email by name/email and time.

  1. Your address lives in assets/email.js, one line:
       window.SITE_EMAIL = "you@example.com";
     Create it once on GitHub (Add file > Create new file). Site updates never
     include this file, so they can't overwrite it. The first order sends
     you a one-time confirmation email from FormSubmit: click it once.
     That email also gives you a random code. Swap it in for the address
     (window.SITE_EMAIL = "the-code";) to keep your address out of the site.
  2. Square links, one per price ("Sell an item" or "Collect a payment"):
       birchSingle1  $12.99   1 birch coaster       slateSingle1  $9.99
       birchFourPack $39.99   4 birch + holder      slateFourPack $29.99
       customDeposit          (Collect a payment, "Allow buyer to set the price")
  Test once with a real card and refund it.

SHIPPING AND SALES TAX (set these in Square so they match the site)
  The site shows: free pickup in Mobile or $6 flat shipping, plus an estimated
  10% Mobile sales tax, and emails you which one the customer picked.
  Square adds the real charges on its checkout page:
    Shipping: Square Dashboard > Payments > Payment links > Settings > General >
      Fulfillment: turn on Shipping with a $6.00 flat fee, and Pickup.
    Tax: Payment links > Settings > General > Sales taxes: add 10% (Mobile).
  Change shipping or tax: edit shipping / tax in store-config.js AND in Square.

GALLERY
  Upload photos to images/gallery/ on GitHub, then add a line to the right
  list in store-config.js > gallery, e.g.
    { src: "images/gallery/heron-set.jpg", caption: "Heron set on the porch" },
  The lists start with design previews (tagged "Preview"); delete those
  lines as real photos replace them. An empty list shows "Photos coming soon".

SQUARE REDIRECT (customers land back on your thank-you page after paying)
  Do this in Square Dashboard on a computer (the phone app can't set it):
  Payments > Payment links > open each link > Edit > Advanced settings >
  turn on "Redirect to a website after checkout" and enter:
    every coaster link (birch, slate, Claire set):
       https://madeofmobile.onrender.com/thanks/
    the Custom Artwork link:
       https://madeofmobile.onrender.com/thanks/?for=custom
  The thank-you page shows the order number and designs (from the same
  browser tab) and what happens next.

CUSTOM ORDER FORM
  Requests (with the customer's images attached, and their preview settings)
  are emailed to the same "email" address through FormSubmit.

DESIGN PREVIEWS (the real artwork on the shop page)
  1. Put your 1-up engraving PNGs in a folder, named <design-id>-birch.png
     and/or <design-id>-slate.png (ids are in assets/store-config.js), e.g.
       mobile-bay-birch.png   christmas-in-mobile-slate.png
     Use the birch file for birch and the slate (frost) file for slate.
  2. Run:  python3 tools/make_previews.py that-folder
  3. Commit the new images/designs/*.webp files.
  Birch previews show the wood with the burn in brown, cropped to the 92 mm
  the collar leaves visible. The page draws the black-sparkle or dark-brown
  ring itself, so one image covers both ring colors. Slate previews show the
  frost on dark stone, with no ring.

COLLECTIONS AND RINGS
  store-config.js > collections: the City Collection and the Christmas
  Collection, shown as two sections on the shop page (add, remove or reorder
  designs there; "seasonal" sets the banner, "materials" limits a collection,
  e.g. Christmas is birch only). Link straight to Christmas with /shop/#christmas.
  store-config.js > rings: the ring colors offered on birch. The customer's
  ring choice is included in the order email, e.g.
  "Mobile Bay - birch, black sparkle ring".

PARKED PASSPORT (/passport/): QR links, one per stop, once it's back
  https://YOURDOMAIN/passport/?stop=uss-alabama      ...?stop=exploreum
  ...?stop=history-museum   ...?stop=saenger-theatre   ...?stop=carnival-museum
  ...?stop=gulfquest   ...?stop=phoenix-fire-museum   ...?stop=richards-dar-house
  With serialized coasters: ...?stop=gulfquest&c=7K2QX9

PASSPORT SAVING
  The passport runs in PREVIEW MODE until CONFIG.passport is
  connected (in passport/index.html): load, stamp, sendCode, verify.
