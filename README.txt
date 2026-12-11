MADE OF MOBILE - website (static site on Render)

PAGES
  /          Sends visitors straight to /shop/
  /shop/     City and Christmas collections in birch and slate, with Square checkout
  /custom/   Custom orders: request form, photo previews + Square deposit
  /contact/  Contact form: messages are emailed to "email" in store-config.js
  /passport/ The coaster passport, parked for later: not linked from the site and
             hidden from search engines. To bring it back, link it from the menus.

DEPLOY ON RENDER (Static Site)
  Build Command: (blank)    Publish Directory: .
  Every push to GitHub redeploys. Add your own domain under Settings > Custom Domains
  before printing any QR codes.

=====================================================================
SHOP + CUSTOM SETTINGS: edit assets/store-config.js (one file)
  Prices, the designs, which materials each comes in, Square links,
  your email (orders + custom requests), design fee, deposit %, banner text.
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

  1. Put your address in "email" in store-config.js. The first order sends
     you a one-time confirmation email from FormSubmit: click it once.
  2. Square links, one per price ("Sell an item" or "Collect a payment"):
       birchSingle1  $12.99   1 birch coaster       slateSingle1  $9.99
       birchFourPack $39.99   4 birch + holder      slateFourPack $29.99
       customDeposit          (Collect a payment, "Allow buyer to set the price")
  Test once with a real card and refund it.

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
