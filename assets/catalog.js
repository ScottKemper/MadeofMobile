/* Shop pages for lamps & vases (vases/) and kinetic art (kinetic/).
   The pieces come from STORE.catalog in store-config.js. */
(function () {
  var S = window.STORE || {}, KEY = document.body.dataset.catalog, C = (S.catalog || {})[KEY];
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (t) { return String(t == null ? "" : t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var url = function (src) { return /^(https?:|\/)/.test(src) ? src : "../" + src; };
  var money = function (p) { return typeof p === "number" ? "$" + (Number.isInteger(p) ? p : p.toFixed(2)) : (p || ""); };

  // Old design links pointed here; the designer now has its own page.
  if (/MOM-[LM]\d?/.test(location.hash) || /^#preset=/.test(location.hash)) { location.replace("design/" + location.hash); return; }

  $("brand").textContent = S.brand || "Made of Mobile";
  if (!C) return;
  $("title").textContent = C.title;
  $("intro").textContent = C.intro;
  var from = (S.startingPrices || {})[KEY === "lamps" ? "vases" : KEY];
  if (from) { $("from").textContent = from; $("from").hidden = false; }

  var STATUS = { order: "Made to order", available: "In stock", soon: "Coming soon", sold: "Sold" };
  var designUrl = function (it) {
    if (it.design) return C.designer + "#" + it.design;
    if (it.preset) return C.designer + "#preset=" + encodeURIComponent(it.preset);
    return C.designer;
  };
  var orderUrl = function (it) {
    var link = new URL(designUrl(it), location.href).href;
    var q = "?from=shop&item=" + (C.kind || KEY) + "&name=" + encodeURIComponent(it.name) + "&link=" + encodeURIComponent(link);
    if (it.design) q += "&design=" + encodeURIComponent(it.design) + (C.kind === "vase" ? "&kind=" + (/:Kv(:|$)/.test(it.design) ? "vase" : "lamp") : "");
    return "../custom/" + q;
  };

  var items = (C.items || []).filter(function (it) { return it && it.name; });
  $("grid").innerHTML = items.length ? items.map(function (it) {
    var st = STATUS[it.status] || STATUS.order;
    var price = it.price != null && it.price !== "" ? money(it.price) : "Price on request";
    var buy = it.status === "available" && it.buy
      ? '<a class="btn btn-brass" href="' + esc(it.buy) + '">Buy · ' + esc(price) + "</a>"
      : it.status === "sold" || it.status === "soon"
        ? '<a class="btn btn-line" href="../contact/?topic=custom&about=' + encodeURIComponent(it.name) + '">Ask about one like it</a>'
        : '<a class="btn btn-brass" href="' + esc(orderUrl(it)) + '">Order this</a>';
    var mine = (it.design || it.preset || C.designer) ? '<a class="btn btn-line" href="' + esc(designUrl(it)) + '">Make it yours</a>' : "";
    return '<li class="prod" id="' + esc(it.id) + '">' +
      '<div class="prod-img">' + (it.img ? '<img src="' + esc(url(it.img)) + '" alt="' + esc(it.name) + '" loading="lazy">' : "") + '<span class="tag">' + esc(st) + "</span></div>" +
      '<div class="prod-body"><h3>' + esc(it.name) + '</h3><p class="price">' + esc(price) + "</p>" +
      (it.note ? '<p class="note">' + esc(it.note) + "</p>" : "") +
      '<div class="prod-actions">' + buy + mine + "</div></div></li>";
  }).join("") : '<li class="empty">New pieces coming soon. In the meantime, design your own below.</li>';

  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) document.querySelectorAll("video[autoplay]").forEach(function (v) { v.removeAttribute("autoplay"); v.pause(); });
})();
