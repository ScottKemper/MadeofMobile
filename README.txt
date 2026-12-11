MADE OF MOBILE - website (static site on Render)

PAGES
  /          Sends visitors straight to /shop/
  /shop/     City and Christmas collections in birch and slate, with Square checkout
  /custom/   Custom orders: request form, photo previews + Square deposit
  /passport/ The coaster passport, parked for later: not linked from the site and
             hidden from search engines. To bring it back, link it from the menus.

DEPLOY ON RENDER (Static Site)
  Build Command: (blank)    Publish Directory: .
  Every push to GitHub redeploys. Add your own domain under Settings > Custom Domains
  before printing any QR codes.

=====================================================================
SHOP + CUSTOM SETTINGS: edit assets/store-config.js (one file)
  Prices, the nine designs, which materials each comes in, Square links,
  the custom-order form address, contact email, deposit %, banner text.
  Any option without a Square link shows "Checkout opens soon", and a
  preview bar at the top says what isn't connected yet.
=====================================================================

SQUARE PAYMENT LINKS (no server needed)
  Square Dashboard > Payments > Payment links > Create link > "Collect a payment".
  Make five links (each order is one material):
    birchSingle1  $12.99   1 birch coaster       slateSingle1  $9.99
    birchFourPack $39.99   4 birch + holder      slateFourPack $29.99
    customDeposit          "Allow buyer to set the price" ON
  The holder (plain or MOBILE) and any "four of the same" are in the picks.
  For the four coaster links, in the link's custom fields add one titled
  "Your designs" (custom fields only work on "Collect a payment" links, not
  "Sell an item"). Turn on shipping address if you ship, and set up pickup/
  shipping and sales tax the way you want them in Square.
  For the deposit link, add a custom field titled "Order name or reference".
  Paste each https://square.link/u/... link into store-config.js.

  How checkout works: the customer builds their set on /shop/, taps
  Checkout, and the page copies their picks (e.g. "Four-pack + holder
  ($49.99): Mobile Bay - birch; Oyster - slate; ...") and opens your Square
  link. They paste the picks into "Your designs". The picks show on the
  order in your Square Dashboard.
  Test each link once with a real card and refund it, to check the custom
  field shows up on the order.

CUSTOM ORDER FORM
  Option A (recommended): create a form at formspree.io, paste its URL
  (https://formspree.io/f/xxxx) into custom.formEndpoint. Requests arrive by
  email with every uploaded image attached, plus the preview settings the
  customer chose. Receiving images needs a Formspree plan that allows files.
  Option B: leave formEndpoint "" and set custom.contactEmail. The form
  opens the customer's email app with everything filled in, and they attach
  their photos there (the page lists the file names to attach).
  Either way, customers can pick several images and see each one previewed as
  a finished coaster (birch with ring color, or slate as line art or photo).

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
  ring choice is included in the picks they paste at Square checkout, e.g.
  "Mobile Bay - birch, black sparkle ring".

QR CODE LINKS FOR THE PASSPORT (one per stop)
  https://YOURDOMAIN/?stop=uss-alabama      ...?stop=exploreum
  ...?stop=history-museum   ...?stop=saenger-theatre   ...?stop=carnival-museum
  ...?stop=gulfquest   ...?stop=phoenix-fire-museum   ...?stop=richards-dar-house
  With serialized coasters: ...?stop=gulfquest&c=7K2QX9

PASSPORT SAVING
  The passport runs in PREVIEW MODE until CONFIG.passport (in index.html) is
  connected: load, stamp, sendCode, verify.
