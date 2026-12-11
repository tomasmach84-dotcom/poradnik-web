/* Prezentační logika. Texty a produkty jsou v data.js. */
(function () {
  "use strict";
  var S = window.SITE, P = window.PRODUCTS;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function money(n) { return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " " + S.currency; }

  /* ---------- značka a kontakty ---------- */
  $$("[data-brand]").forEach(function (e) { e.textContent = S.brand; });
  $$("[data-brand-short]").forEach(function (e) { e.textContent = S.brandShort; });
  $$("[data-tagline]").forEach(function (e) { e.textContent = S.tagline; });
  $$("[data-contact]").forEach(function (e) { e.textContent = S.contact[e.getAttribute("data-contact")]; });
  if (!S.contact.phone) $$(".ph-line").forEach(function (e) { e.hidden = true; });

  /* ---------- ikony profesí ---------- */
  var ICONS = {
    saw: '<path d="M3 17l9-9 3 3-9 9H3z"/><path d="M14 6l3-3 4 4-3 3"/>',
    pipe: '<path d="M3 8h8v8h10"/><path d="M3 5v6M21 13v6"/>',
    bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
    wall: '<path d="M3 5h18v14H3z"/><path d="M3 10h18M3 15h18M9 5v5M15 10v5M9 15v4"/>',
    wrench: '<path d="M14 6a4 4 0 0 0 5 5l-9 9a2.1 2.1 0 0 1-3-3l9-9a4 4 0 0 0-2-2z"/>',
    crane: '<path d="M4 21V5l12 0M4 9h12M16 5v8M13 13h6v4h-6zM4 21h6"/>',
    briefcase: '<path d="M3 8h18v12H3zM9 8V5h6v3M3 14h18"/>'
  };
  function icon(n) { return '<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[n] || "") + "</svg>"; }

  /* ---------- ukázka okna Windows aplikace (každý typ vypadá jinak) ---------- */
  var BADGE = { "V pořádku": "ok", "Blíží se": "warn", "Po termínu": "bad", "Dnes": "warn", "Zítra": "ok" };
  function initials(n) { return n.split(" ").slice(0, 2).map(function (w) { return w.charAt(0); }).join("").toUpperCase(); }
  var R = {
    contacts: function (m) {
      var d = m.detail;
      return '<div class="mc"><div class="mc-list"><div class="mc-search">Hledat…</div>' + m.list.map(function (x, i) {
        return '<div class="mc-row' + (i === 0 ? " on" : "") + '"><i>' + esc(initials(x[0])) + "</i><span><b>" + esc(x[0]) + "</b><small>" + esc(x[1]) + "</small></span></div>";
      }).join("") + '</div><div class="mc-card"><h4>' + esc(d.name) + "</h4>" +
        d.meta.map(function (t) { return "<div>" + esc(t) + "</div>"; }).join("") +
        '<div class="mc-tags">' + d.tags.map(function (t) { return "<em>" + esc(t) + "</em>"; }).join("") + "</div>" +
        '<div class="mc-note">' + esc(d.note) + '</div><div class="mc-h">Historie</div>' +
        d.history.map(function (h) { return '<div class="mc-hist"><b>' + esc(h[0]) + "</b> " + esc(h[1]) + "</div>"; }).join("") + "</div></div>";
    },
    kanban: function (m) {
      return '<div class="mk">' + m.cols.map(function (c) {
        return '<div class="mk-col"><div class="mk-h">' + esc(c[0]) + " <small>" + c[1].length + "</small></div>" + c[1].map(function (k) {
          return '<div class="mk-card"><b>' + esc(k[0]) + "</b><span>" + esc(k[1]) + "</span><small>" + esc(k[2]) + "</small></div>";
        }).join("") + "</div>";
      }).join("") + "</div>";
    },
    quote: function (m) {
      return '<div class="mq"><div class="mq-tool">' + (m.tools || ["Uložit PDF", "Tisk", "Ceník"]).map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("") + '</div><div class="mq-sheet"><div class="mq-head"><b>' + esc(m.title) + "</b><small>Pro: " + esc(m.customer) + "</small></div>" +
        '<div class="mq-line mq-th"><span>Položka</span><span>Množství</span><span>Cena Kč</span></div>' + m.items.map(function (r) {
          return '<div class="mq-line"><span>' + esc(r[0]) + "</span><span>" + esc(r[1]) + "</span><span>" + esc(r[2]) + "</span></div>";
        }).join("") + '<div class="mq-total">Celkem <b>' + esc(m.total) + "</b></div></div></div>";
    },
    schedule: function (m) {
      return '<div class="ms"><div class="ms-side">' + m.counters.map(function (c) { return "<div><b>" + esc(c[0]) + "</b><small>" + esc(c[1]) + "</small></div>"; }).join("") +
        '</div><div class="ms-list">' + m.rows.map(function (r) {
          return '<div class="ms-row"><div class="ms-date"><b>' + esc(r[0]) + "</b><small>" + esc(r[1]) + "</small></div><div class=\"ms-txt\"><b>" + esc(r[2]) + "</b><small>" + esc(r[3]) + '</small></div><span class="badge ' + (BADGE[r[4]] || "ok") + '">' + esc(r[4]) + "</span></div>";
        }).join("") + "</div></div>";
    },
    stock: function (m) {
      return '<div class="mt"><div class="mt-chips">' + m.chips.map(function (c, i) { return "<span" + (i === 0 ? ' class="on"' : "") + ">" + esc(c) + "</span>"; }).join("") + "</div>" +
        m.rows.map(function (r) {
          var low = r[2] < r[3], pct = Math.min(100, Math.round(r[2] / (r[3] * 3) * 100));
          return '<div class="mt-row"><span class="mt-n">' + esc(r[0]) + '</span><span class="mt-bar"><i class="' + (low ? "low" : "") + '" style="width:' + pct + '%"></i></span><span class="mt-q' + (low ? " low" : "") + '">' + r[2] + " " + esc(r[1]) + "</span></div>";
        }).join("") + "</div>";
    }
  };
  /* --- bohatší ukázky pro „Z Excelu do programu“ --- */
  var SI = {
    user: '<path d="M12 12a4 4 0 100-8 4 4 0 000 8zm-7 8c1-4 4-6 7-6s6 2 7 6"/>',
    doc: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/>',
    bell: '<path d="M6 16V11a6 6 0 0112 0v5l2 2H4z"/><path d="M10 20a2 2 0 004 0"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2 2M16.4 16.4l2 2M18.4 5.6l-2 2M7.6 16.4l-2 2"/>',
    phone: '<path d="M5 4h4l2 5-3 2a11 11 0 005 5l2-3 5 2v4a2 2 0 01-2 2A17 17 0 013 6a2 2 0 012-2z"/>',
    mail: '<path d="M3 6h18v12H3z"/><path d="M3 6l9 7 9-7"/>'
  };
  function si(n, c) { return '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="' + (c || "currentColor") + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + SI[n] + "</svg>"; }
  R.kart2 = function (m) {
    var cols = ["#2563eb", "#d97706", "#0f9d7a", "#7c3aed"];
    return '<div class="k2"><div class="k2-rail">' + ["user", "doc", "bell", "gear"].map(function (n, i) { return '<span' + (i === 0 ? ' class="on"' : "") + ">" + si(n) + "</span>"; }).join("") + "</div>" +
      '<div class="k2-main"><div class="k2-top"><span class="k2-search">⌕ Hledat zákazníka…</span><span class="k2-chip">Všichni <b>128</b></span><span class="k2-chip amber">Čeká <b>5</b></span><span class="k2-chip green">Hotovo</span></div>' +
      '<div class="k2-split"><div class="k2-list">' + m.list.map(function (x, i) {
        return '<div class="k2-row' + (i === 0 ? " on" : "") + '"><i style="--c:' + cols[i % 4] + '">' + esc(initials(x[0])) + "</i><span><b>" + esc(x[0]) + '</b><small class="pill ' + x[2] + '">' + esc(x[1]) + "</small></span></div>";
      }).join("") + '</div><div class="k2-card"><div class="k2-head"><b>' + esc(m.detail.name) + '</b><span class="k2-star">★ stálý</span></div>' +
      '<div class="k2-meta"><span>' + si("phone") + " " + esc(m.detail.tel) + "</span><span>" + si("mail") + " " + esc(m.detail.mail) + "</span></div>" +
      '<div class="k2-tl">' + m.detail.history.map(function (h) { return '<div class="k2-ev ' + h[0] + '"><b>' + esc(h[1]) + "</b><span>" + esc(h[2]) + "</span></div>"; }).join("") + "</div></div></div></div></div>";
  };
  R.builder = function (m) {
    return '<div class="bd"><div class="bd-top"><span><b>Nová nabídka</b> · ' + esc(m.customer) + '</span><span class="bd-pdf">Vytvořit PDF ↓</span></div><div class="bd-split">' +
      '<div class="bd-cat"><div class="bd-h">Váš ceník</div>' + m.catalog.map(function (c, i) {
        return '<div class="bd-item' + (i === m.hot ? " hot" : "") + '"><span>' + esc(c[0]) + "<small>" + esc(c[1]) + '</small></span><i>+</i></div>';
      }).join("") + '</div><div class="bd-quote"><div class="bd-h">Nabídka</div>' + m.lines.map(function (l) {
        return '<div class="bd-line"><span>' + esc(l[0]) + '</span><span class="bd-qty"><i>−</i>' + esc(l[1]) + "<i>+</i></span><b>" + esc(l[2]) + "</b></div>";
      }).join("") + '<div class="bd-sum"><span class="bd-disc">Sleva 5 %</span><span class="bd-total">' + esc(m.total) + '</span></div><div class="bd-paper"><i></i></div></div></div></div>';
  };
  R.dash = function (m) {
    var q = "", seed = 7;
    for (var y = 0; y < 11; y++) for (var x = 0; x < 11; x++) {
      var finder = (x < 3 && y < 3) || (x > 7 && y < 3) || (x < 3 && y > 7);
      seed = (seed * 37 + 11) % 101;
      var on = finder ? !(x % 10 === 1 && y % 10 === 1) && !((x === 1 || x === 9) && y === 1) : seed % 3 === 0;
      if (finder) on = !((x === 1 || x === 9) && (y === 1 || y === 9)) || false;
      if (on) q += '<rect x="' + x + '" y="' + y + '" width="1" height="1"/>';
    }
    var mx = Math.max.apply(null, m.bars.map(function (b) { return b[1]; }));
    return '<div class="ds"><div class="ds-kpis">' + m.kpis.map(function (k) { return '<div class="ds-k ' + k[2] + '"><small>' + esc(k[0]) + "</small><b>" + esc(k[1]) + "</b></div>"; }).join("") + "</div>" +
      '<div class="ds-mid"><div class="ds-chart"><small>' + esc(m.barsLabel || "Tržby po měsících") + '</small><div class="ds-bars">' + m.bars.map(function (b, i) {
        return '<span class="' + (i === m.bars.length - 1 ? "now" : "") + '"><i style="height:' + Math.round(b[1] / mx * 100) + '%"></i><em>' + esc(b[0]) + "</em></span>";
      }).join("") + '</div></div>' + (m.side ? '<div class="ds-qr ds-side"><b>' + esc(m.side[0]) + '</b><small>' + esc(m.side[1]) + '</small></div>' : '<div class="ds-qr"><svg viewBox="-1 -1 13 13" width="74" height="74" shape-rendering="crispEdges"><rect x="-1" y="-1" width="13" height="13" fill="#fff"/><g fill="#01182d">' + q + '</g></svg><small>QR platba</small></div>') + '</div>' +
      '<div class="ds-list">' + m.rows.map(function (r) { return '<div class="ds-row"><b>' + esc(r[0]) + "</b><span>" + esc(r[1]) + "</span><span>" + esc(r[2]) + '</span><small class="pill ' + r[4] + '">' + esc(r[3]) + "</small></div>"; }).join("") + "</div></div>";
  };

  function mockWindow(m, big) {
    return '<div class="win win-' + m.kind + (big ? " win-big" : "") + '" style="--t:' + m.theme + '"><div class="win-title"><img class="win-ico" src="img/znak-poradnik.svg" alt="" width="14" height="16"><span>' + esc(m.title) + ' - ukázka</span><img class="win-brand" src="img/logo-poradnik-hlava.svg" alt="" width="46" height="12"><span class="win-ctl"><i></i><i></i><i></i></span></div>' + R[m.kind](m) + "</div>";
  }

  /* ---------- vykreslení sekcí ---------- */


  var PROD_ICON = ["kartoteka", "nabidky"];
  function renderProducts() {
    $("#products").innerHTML = P.map(function (p, i) {
      return '<article class="card product product-2"><div class="pr-banner pb-' + PROD_ICON[i] + '">' + PRAXE_ICONS[PROD_ICON[i]] + '<span class="tag">Každý program je originál</span></div>' +
        '<h3>' + esc(p.name) + "</h3><p class=\"benefit\">" + esc(p.benefit) + "</p><p>" + esc(p.short) + "</p>" +
        '<ul class="ok-list">' + p.features.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul>" +
        '<div class="price"><span class="price-tag"><small>od</small><strong>' + money(p.priceFrom) + '</strong><small>jednorázově</small></span><small>' + esc(p.priceNote) + '<br><b>' + esc(p.vatNote) + '</b></small></div>' +
        '<a class="btn btn-full" href="#/aplikace/' + p.id + '" data-open="' + p.id + '">Podrobnosti</a></article>';
    }).join("");
  }
  var SV = window.SERVICES;
  /* vlastní ikonky oborů: obrys v barvě textu + žlutý akcent */
  var ICO = {
    pila: '<g transform="translate(12 12) rotate(-32) scale(.84) translate(-12 -12)"><path d="M1.5 10.2L15 7.2V15.2L14 16.2L13 15.2L12 16.2L11 15.2L10 16.2L9 15.2L8 16.2L7 15.2L6 16.2L5 15.2L4 16.2L3 15.2L1.5 13.7Z"/><path d="M15 5.4h4.8a2.6 2.6 0 0 1 2.6 2.6v6.4a2.6 2.6 0 0 1-2.6 2.6H15ZM17.2 8.6v4.6h2.8V8.6Z"/></g>',
    radiator: '<path d="M12 1.5c1.2 4.3 6.5 6.6 6.5 13a6.5 6.5 0 0 1-13 0c0-3.4 2-5.6 3.3-6.8.1 2.2 1 3.4 2.3 3.6.3-3.3-.6-6.5.9-9.8ZM12 13.6c1.6 1.7 2.8 2.7 2.8 4.4a2.8 2.8 0 0 1-5.6 0c0-1.7 1.2-2.7 2.8-4.4Z"/>',
    blesk: '<path d="M12 1.5a10.5 10.5 0 1 1 0 21a10.5 10.5 0 0 1 0-21ZM13.4 4.8L7 13.3h4.3l-1 5.9 6.7-8.9h-4.4Z"/>',
    helma: '<path d="M3.4 15.6a8.6 8.6 0 0 1 17.2 0ZM10.5 7.4v6.8h3V7.4a8.6 8.6 0 0 0-3 0Z"/><path d="M1.4 16.8h21.2v2.3a1.5 1.5 0 0 1-1.5 1.5H2.9a1.5 1.5 0 0 1-1.5-1.5Z"/>',
    klic: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9Z"/>',
    servis: '<path d="M19.42 10.34 L22.51 10.63 L22.51 13.37 L19.42 13.66 L18.42 16.07 L20.40 18.46 L18.46 20.40 L16.07 18.42 L13.66 19.42 L13.37 22.51 L10.63 22.51 L10.34 19.42 L7.93 18.42 L5.54 20.40 L3.60 18.46 L5.58 16.07 L4.58 13.66 L1.49 13.37 L1.49 10.63 L4.58 10.34 L5.58 7.93 L3.60 5.54 L5.54 3.60 L7.93 5.58 L10.34 4.58 L10.63 1.49 L13.37 1.49 L13.66 4.58 L16.07 5.58 L18.46 3.60 L20.40 5.54 L18.42 7.93ZM7.6 12.3L9.3 10.6L11 12.3L14.8 8.5L16.5 10.2L11 15.7Z"/>'
  };
  function ico(k, size) { return '<svg class="ico" viewBox="0 0 24 24" width="' + (size || 22) + '" height="' + (size || 22) + '" fill="currentColor" fill-rule="evenodd" aria-hidden="true">' + ICO[k] + "</svg>"; }

  $("#service").innerHTML = '<span class="svc-ico" aria-hidden="true">' + ico("klic", 34) + '</span><div><h3>' + esc(SV.title) + '</h3><p>' + esc(SV.text) + '</p></div><div class="service-price"><strong>' + "od " + money(SV.priceFrom) + "</strong><small>podle složitosti, cena předem</small></div>";

  var PRAXE_ICONS = {"kartoteka": "<svg viewBox=\"0 0 220 160\" aria-hidden=\"true\"><defs><filter id=\"kblur\" x=\"-30%\" y=\"-80%\" width=\"160%\" height=\"260%\"><feGaussianBlur stdDeviation=\"4\"/></filter><linearGradient id=\"kw\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"1\" stop-color=\"#e3ebf6\"/></linearGradient><linearGradient id=\"kb\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#7fb3ff\"/><stop offset=\"1\" stop-color=\"#2563eb\"/></linearGradient><linearGradient id=\"kl\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a8cbff\"/><stop offset=\"1\" stop-color=\"#4f8ef0\"/></linearGradient><linearGradient id=\"kg\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#3fb31a\"/><stop offset=\"1\" stop-color=\"#166400\"/></linearGradient></defs>\n<ellipse cx=\"112\" cy=\"142\" rx=\"84\" ry=\"7\" fill=\"#01182d\" opacity=\".22\" filter=\"url(#kblur)\"/>\n<rect x=\"38\" y=\"36\" width=\"124\" height=\"94\" rx=\"13\" fill=\"#9fb0c8\"/>\n<rect x=\"33\" y=\"30\" width=\"124\" height=\"94\" rx=\"13\" fill=\"url(#kw)\" stroke=\"#01182d\" stroke-width=\"3\"/>\n<rect x=\"40\" y=\"35\" width=\"110\" height=\"12\" rx=\"6\" fill=\"#fff\" opacity=\".8\"/>\n<rect x=\"82\" y=\"20\" width=\"30\" height=\"20\" rx=\"6\" fill=\"#1d4ed8\"/>\n<rect x=\"80\" y=\"16\" width=\"30\" height=\"20\" rx=\"6\" fill=\"url(#kb)\" stroke=\"#01182d\" stroke-width=\"3\"/>\n<circle cx=\"95\" cy=\"25\" r=\"3.5\" fill=\"#fff\"/>\n<rect x=\"49\" y=\"55\" width=\"40\" height=\"46\" rx=\"7\" fill=\"#9fb0c8\"/>\n<rect x=\"46\" y=\"52\" width=\"40\" height=\"46\" rx=\"7\" fill=\"#e8f1ff\" stroke=\"#01182d\" stroke-width=\"2.5\"/>\n<circle cx=\"66\" cy=\"69\" r=\"9\" fill=\"url(#kb)\"/><circle cx=\"63\" cy=\"66\" r=\"3\" fill=\"#fff\" opacity=\".5\"/>\n<path d=\"M51 96c2-10 8-14 15-14s13 4 15 14z\" fill=\"url(#kb)\"/>\n<rect x=\"96\" y=\"58\" width=\"46\" height=\"7\" rx=\"3.5\" fill=\"#01182d\"/>\n<rect x=\"96\" y=\"73\" width=\"36\" height=\"6\" rx=\"3\" fill=\"url(#kl)\"/>\n<rect x=\"96\" y=\"86\" width=\"42\" height=\"6\" rx=\"3\" fill=\"url(#kl)\"/>\n<circle cx=\"186\" cy=\"64\" r=\"17\" fill=\"url(#kl)\" stroke=\"#01182d\" stroke-width=\"3\"/>\n<ellipse cx=\"180\" cy=\"57\" rx=\"6\" ry=\"4\" fill=\"#fff\" opacity=\".55\"/>\n<path d=\"M159 122c2-21 13-31 27-31s25 10 27 31z\" fill=\"url(#kl)\" stroke=\"#01182d\" stroke-width=\"3\" stroke-linejoin=\"round\"/>\n<path d=\"M168 110c3-9 9-13 15-14\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4\" stroke-linecap=\"round\" opacity=\".45\"/>\n<circle cx=\"151\" cy=\"122\" r=\"16\" fill=\"url(#kg)\" stroke=\"#fff\" stroke-width=\"3.5\"/>\n<ellipse cx=\"146\" cy=\"115\" rx=\"6\" ry=\"3.5\" fill=\"#fff\" opacity=\".35\"/>\n<path d=\"M144 122l5 5 9-10\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg>", "nabidky": "<svg viewBox=\"0 0 220 160\" aria-hidden=\"true\"><defs><filter id=\"nblur\" x=\"-30%\" y=\"-80%\" width=\"160%\" height=\"260%\"><feGaussianBlur stdDeviation=\"4\"/></filter><linearGradient id=\"nw\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"1\" stop-color=\"#e6ecf5\"/></linearGradient><linearGradient id=\"nc\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#b9d7ff\"/><stop offset=\"1\" stop-color=\"#5b9bf0\"/></linearGradient><linearGradient id=\"ny\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffd36b\"/><stop offset=\"1\" stop-color=\"#f59e0b\"/></linearGradient><linearGradient id=\"nbl\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#3b82f6\"/><stop offset=\"1\" stop-color=\"#1d4ed8\"/></linearGradient></defs>\n<ellipse cx=\"112\" cy=\"146\" rx=\"82\" ry=\"7\" fill=\"#01182d\" opacity=\".22\" filter=\"url(#nblur)\"/>\n<g transform=\"rotate(-6 95 78)\">\n<rect x=\"48\" y=\"20\" width=\"108\" height=\"122\" rx=\"9\" fill=\"#c9d3e2\"/>\n<rect x=\"42\" y=\"14\" width=\"108\" height=\"122\" rx=\"9\" fill=\"url(#nw)\" stroke=\"#01182d\" stroke-width=\"3\"/>\n<rect x=\"48\" y=\"19\" width=\"96\" height=\"10\" rx=\"5\" fill=\"#fff\" opacity=\".9\"/>\n<text x=\"55\" y=\"44\" font-family=\"Segoe UI,Arial,sans-serif\" font-weight=\"800\" font-size=\"17\" fill=\"#01182d\">NABÍDKA</text>\n<rect x=\"55\" y=\"51\" width=\"80\" height=\"6\" rx=\"3\" fill=\"url(#nbl)\"/>\n<rect x=\"55\" y=\"67\" width=\"72\" height=\"5\" rx=\"2.5\" fill=\"#cbd5e1\"/>\n<rect x=\"55\" y=\"79\" width=\"62\" height=\"5\" rx=\"2.5\" fill=\"#cbd5e1\"/>\n<rect x=\"55\" y=\"91\" width=\"70\" height=\"5\" rx=\"2.5\" fill=\"#cbd5e1\"/>\n<rect x=\"55\" y=\"112\" width=\"42\" height=\"7\" rx=\"3.5\" fill=\"#01182d\"/>\n</g>\n<rect x=\"131\" y=\"68\" width=\"58\" height=\"78\" rx=\"11\" fill=\"#2c5fa8\"/>\n<rect x=\"126\" y=\"62\" width=\"58\" height=\"78\" rx=\"11\" fill=\"url(#nc)\" stroke=\"#01182d\" stroke-width=\"3\"/>\n<rect x=\"131\" y=\"66\" width=\"46\" height=\"7\" rx=\"3.5\" fill=\"#fff\" opacity=\".45\"/>\n<rect x=\"136\" y=\"75\" width=\"38\" height=\"16\" rx=\"3\" fill=\"#eef6ff\" stroke=\"#01182d\" stroke-width=\"2.2\"/>\n<text x=\"170\" y=\"87\" text-anchor=\"end\" font-family=\"Consolas,monospace\" font-weight=\"700\" font-size=\"10\" fill=\"#01182d\">44 800</text>\n<rect x=\"136\" y=\"100\" width=\"11\" height=\"9\" rx=\"2.5\" fill=\"#1e4f99\"/><rect x=\"136\" y=\"98\" width=\"11\" height=\"9\" rx=\"2.5\" fill=\"#fff\" stroke=\"#01182d\" stroke-width=\"1.8\"/><rect x=\"151\" y=\"100\" width=\"11\" height=\"9\" rx=\"2.5\" fill=\"#1e4f99\"/><rect x=\"151\" y=\"98\" width=\"11\" height=\"9\" rx=\"2.5\" fill=\"#fff\" stroke=\"#01182d\" stroke-width=\"1.8\"/><rect x=\"166\" y=\"100\" width=\"11\" height=\"9\" rx=\"2.5\" fill=\"#1e4f99\"/><rect x=\"166\" y=\"98\" width=\"11\" height=\"9\" rx=\"2.5\" fill=\"#fff\" stroke=\"#01182d\" stroke-width=\"1.8\"/><rect x=\"136\" y=\"114\" width=\"11\" height=\"9\" rx=\"2.5\" fill=\"#1e4f99\"/><rect x=\"136\" y=\"112\" width=\"11\" height=\"9\" rx=\"2.5\" fill=\"#fff\" stroke=\"#01182d\" stroke-width=\"1.8\"/><rect x=\"151\" y=\"114\" width=\"11\" height=\"9\" rx=\"2.5\" fill=\"#1e4f99\"/><rect x=\"151\" y=\"112\" width=\"11\" height=\"9\" rx=\"2.5\" fill=\"#fff\" stroke=\"#01182d\" stroke-width=\"1.8\"/><rect x=\"166\" y=\"114\" width=\"11\" height=\"23\" rx=\"2.5\" fill=\"#1e4f99\"/><rect x=\"166\" y=\"112\" width=\"11\" height=\"23\" rx=\"2.5\" fill=\"url(#ny)\" stroke=\"#01182d\" stroke-width=\"1.8\"/><rect x=\"136\" y=\"128\" width=\"26\" height=\"9\" rx=\"2.5\" fill=\"#1e4f99\"/><rect x=\"136\" y=\"126\" width=\"26\" height=\"9\" rx=\"2.5\" fill=\"#fff\" stroke=\"#01182d\" stroke-width=\"1.8\"/>\n</svg>", "sklad": "<svg viewBox=\"0 0 220 160\" aria-hidden=\"true\"><defs><filter id=\"sblur\" x=\"-30%\" y=\"-80%\" width=\"160%\" height=\"260%\"><feGaussianBlur stdDeviation=\"4\"/></filter><linearGradient id=\"sw\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"1\" stop-color=\"#e6ecf5\"/></linearGradient><linearGradient id=\"sg\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#3fb31a\"/><stop offset=\"1\" stop-color=\"#166400\"/></linearGradient></defs>\n<ellipse cx=\"104\" cy=\"150\" rx=\"86\" ry=\"7\" fill=\"#01182d\" opacity=\".22\" filter=\"url(#sblur)\"/>\n<polygon points=\"22,128 36,119.6 186,119.6 172,128\" fill=\"#ddb07a\" stroke=\"#01182d\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><polygon points=\"172,128 186,119.6 186,129.6 172,138\" fill=\"#9c6a33\" stroke=\"#01182d\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><rect x=\"22\" y=\"128\" width=\"150\" height=\"10\" fill=\"#c48d4b\" stroke=\"#01182d\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<rect x=\"30\" y=\"138\" width=\"16\" height=\"8\" fill=\"#9c6a33\" stroke=\"#01182d\" stroke-width=\"2.5\"/>\n<rect x=\"89\" y=\"138\" width=\"16\" height=\"8\" fill=\"#9c6a33\" stroke=\"#01182d\" stroke-width=\"2.5\"/>\n<rect x=\"148\" y=\"138\" width=\"16\" height=\"8\" fill=\"#9c6a33\" stroke=\"#01182d\" stroke-width=\"2.5\"/>\n<polygon points=\"28,86 40,78.8 102,78.8 90,86\" fill=\"#f5d19b\" stroke=\"#01182d\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><polygon points=\"90,86 102,78.8 102,120.8 90,128\" fill=\"#c58f45\" stroke=\"#01182d\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><rect x=\"28\" y=\"86\" width=\"62\" height=\"42\" fill=\"#e6b26a\" stroke=\"#01182d\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><rect x=\"53.0\" y=\"86\" width=\"12\" height=\"15.96\" fill=\"#fbe6bf\" opacity=\".9\"/><polygon points=\"53.0,86 65.0,78.8 77.0,78.8 65.0,86\" fill=\"#fbe6bf\" opacity=\".9\"/><rect x=\"31\" y=\"89\" width=\"21.7\" height=\"4\" rx=\"2\" fill=\"#fff\" opacity=\".35\"/>\n<polygon points=\"92,86 104,78.8 166,78.8 154,86\" fill=\"#f5d19b\" stroke=\"#01182d\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><polygon points=\"154,86 166,78.8 166,120.8 154,128\" fill=\"#c58f45\" stroke=\"#01182d\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><rect x=\"92\" y=\"86\" width=\"62\" height=\"42\" fill=\"#e6b26a\" stroke=\"#01182d\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><rect x=\"117.0\" y=\"86\" width=\"12\" height=\"15.96\" fill=\"#fbe6bf\" opacity=\".9\"/><polygon points=\"117.0,86 129.0,78.8 141.0,78.8 129.0,86\" fill=\"#fbe6bf\" opacity=\".9\"/><rect x=\"95\" y=\"89\" width=\"21.7\" height=\"4\" rx=\"2\" fill=\"#fff\" opacity=\".35\"/>\n<polygon points=\"58,44 70,36.8 132,36.8 120,44\" fill=\"#f8dba8\" stroke=\"#01182d\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><polygon points=\"120,44 132,36.8 132,78.8 120,86\" fill=\"#c99349\" stroke=\"#01182d\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><rect x=\"58\" y=\"44\" width=\"62\" height=\"42\" fill=\"#ecbc78\" stroke=\"#01182d\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><rect x=\"83.0\" y=\"44\" width=\"12\" height=\"15.96\" fill=\"#fbe6bf\" opacity=\".9\"/><polygon points=\"83.0,44 95.0,36.8 107.0,36.8 95.0,44\" fill=\"#fbe6bf\" opacity=\".9\"/><rect x=\"61\" y=\"47\" width=\"21.7\" height=\"4\" rx=\"2\" fill=\"#fff\" opacity=\".35\"/>\n<g transform=\"rotate(9 186 66)\">\n<rect x=\"164\" y=\"24\" width=\"48\" height=\"64\" rx=\"6\" fill=\"#c9d3e2\"/>\n<rect x=\"160\" y=\"20\" width=\"48\" height=\"64\" rx=\"6\" fill=\"url(#sw)\" stroke=\"#01182d\" stroke-width=\"3\"/>\n<rect x=\"168\" y=\"31\" width=\"30\" height=\"5\" rx=\"2.5\" fill=\"#01182d\"/>\n<rect x=\"168\" y=\"43\" width=\"26\" height=\"4\" rx=\"2\" fill=\"#cbd5e1\"/>\n<rect x=\"168\" y=\"53\" width=\"30\" height=\"4\" rx=\"2\" fill=\"#cbd5e1\"/>\n<text x=\"168\" y=\"75\" font-family=\"Segoe UI,Arial,sans-serif\" font-weight=\"800\" font-size=\"12\" fill=\"#1d7e02\">Kč</text>\n<circle cx=\"198\" cy=\"71\" r=\"7\" fill=\"url(#sg)\" stroke=\"#fff\" stroke-width=\"2\"/>\n<path d=\"M194.5 71l2.5 2.5 4.5-5\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</g>\n</svg>"};
  renderProducts();
  var FI = function (d) { return '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>"; };
  var FROM = {
    sesit: ["Sešit", FI('<path d="M5 3h12a2 2 0 0 1 2 2v16H7a2 2 0 0 1-2-2z"/><path d="M9 7h6M9 11h4"/>')],
    papirky: ["Papírky", FI('<path d="M4 4h10v10H4z"/><path d="M10 10h10v10H10z"/>')],
    excel: ["Excel", FI('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11M15 9v11"/>')],
    word: ["Word", FI('<path d="M6 3h9l4 4v14H6z"/><path d="M9 12h7M9 16h7"/>')],
    telefon: ["Telefon", FI('<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>')]
  };
  if ($("#praxe")) $("#praxe").innerHTML = window.PRAXE.map(function (p) {
    return '<article class="praxe-card"><div class="pr-banner pb-' + p.icon + '">' + PRAXE_ICONS[p.icon] + '</div><h3>' + esc(p.title) + '</h3><div class="pr-before"><span class="pr-from">' + p.from.map(function (f) { return '<span title="' + FROM[f][0] + '">' + FROM[f][1] + "</span>"; }).join("") + '</span><div><small>Dříve</small>' + esc(p.before) + '</div></div><div class="pr-arrow" aria-hidden="true">↓</div>' +
      '<div class="pr-thumb">' + mockWindow(window.MOCKS[p.mock].main, false) + '</div><small class="pr-now">Dnes</small><ul class="pr-list">' + p.after.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></article>";
  }).join("");

  var C = window.COMPARE;
  $("#compare").innerHTML = '<table class="cmp-table"><thead><tr><th scope="col">' + esc(C.head[0]) + '</th><th scope="col"><img class="cmp-logo" src="img/logo-poradnik-hlava.svg" alt="' + esc(C.head[1]) + '" width="150" height="40"></th></tr></thead><tbody>' +
    C.rows.map(function (r) { return '<tr><td>' + esc(r[0]) + '</td><td>' + esc(r[1]) + "</td></tr>"; }).join("") + "</tbody></table>";

  $("#steps").innerHTML = window.STEPS.map(function (s) { return "<li><h3>" + esc(s.t) + "</h3><p>" + esc(s.d) + "</p></li>"; }).join("");

  (function () {
    var m = $("#faqMore"), l = $("#faqList");
    if (!m || !l) return;
    m.addEventListener("click", function () { l.classList.add("all"); m.hidden = true; m.setAttribute("aria-expanded", "true"); });
  })();
  $("#faqList").innerHTML = window.FAQ.map(function (f) { return "<details><summary>" + esc(f[0]) + "</summary><p>" + esc(f[1]) + "</p></details>"; }).join("");

  /* výběr aplikace ve formuláři */
  $("#f-app").innerHTML = '<option value="">Zatím nevím</option>' + P.map(function (p) { return '<option value="' + p.id + '">' + esc(p.name) + "</option>"; }).join("") + '<option value="uprava">Úprava nebo doplnění programu</option><option value="na-miru">Něco jiného</option>';

  /* ---------- obor: ukázka + co program udělá ---------- */
  (function () {
    var T = window.TRADES, chips = $("#chips"), win = $("#tradeMock"), notes = $("#tradeNotes"), flow = $("#tradeFlow");
    if (!chips || !win) return;
    function show(i) {
      var t = T[i];
      win.classList.remove("in"); void win.offsetWidth;
      win.innerHTML = mockWindow(t.mock, true); win.classList.add("in");
      notes.innerHTML = '<div class="note-bad"><small>Dnes:</small> ' + esc(t.pain) + "</div>";
      flow.innerHTML = t.flow.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("");
      $$("button", chips).forEach(function (b, k) { b.setAttribute("aria-pressed", k === i); });
    }
    T.forEach(function (t, i) {
      var b = document.createElement("button"); b.type = "button"; b.innerHTML = ico(t.icon) + "<span>" + esc(t.name) + "</span>";
      b.addEventListener("click", function () { show(i); }); chips.appendChild(b);
    });
    show(0);
  })();

  /* ---------- kalkulačka času ---------- */
  (function () {
    var rH = $("#rH"), rR = $("#rR"), rP = $("#rP");
    if (!rH) return;
    function fmt(n) { return money(Math.round(n / 100) * 100); }
    function calc() {
      var h = +rH.value, r = +rR.value, p = +rP.value, year = h * r * 46, save = year * p / 100;
      $("#cH").textContent = h + " h"; $("#cR").textContent = money(r); $("#cP").textContent = p + " %"; $("#oP").textContent = p + " %";
      $("#oYear").textContent = fmt(year); $("#oSave").textContent = fmt(save);
      var a = P[0].priceFrom, b = P[0].priceTo;
      var m1 = save > 0 ? Math.max(1, Math.ceil(a / (save / 12))) : "-", m2 = save > 0 ? Math.max(1, Math.ceil(b / (save / 12))) : "-";
      $("#oRet").innerHTML = "<div><b>" + m1 + " měs.</b><span>se vrátí menší program (" + money(a) + ")</span></div><div><b>" + m2 + " měs.</b><span>se vrátí větší program (" + money(b) + ")</span></div>";
    }
    [rH, rR, rP].forEach(function (x) { x.addEventListener("input", calc); });
    calc();
  })();

  /* ---------- typický Excel s listy ---------- */
  (function () {
    var X = window.EXCEL, tabs = $("#xlTabs"), table = $("#xlTable");
    $("#xlFile").textContent = X.file; $("#xlWarn").textContent = X.warn; $("#xlStatus").textContent = X.status;
    var letters = "ABCDEFGH", CLS = { "~": "dup", "!": "note", "+": "okc", "*": "wait", "-": "old", "#": "err" };
    var HDR = ["#ffff00", "#00b0f0", "#ff99cc", "#92d050", "#ffc000", "#d9d9d9", "#ff6666"];
    function show(i) {
      var sh = X.sheets[i], rep = 0, notes = 0;
      var h = "<thead><tr><th></th>" + sh.cols.map(function (c, k) { return "<th>" + letters[k] + "</th>"; }).join("") + "</tr></thead><tbody>";
      h += '<tr class="xl-head"><td class="rn">1</td>' + sh.cols.map(function (c, k) { return '<td style="background:' + HDR[(k + i) % HDR.length] + '">' + esc(c) + "</td>"; }).join("") + "</tr>";
      sh.rows.forEach(function (r, ri) {
        h += '<tr><td class="rn">' + (ri + 2) + "</td>" + r.map(function (c) {
          var f = CLS[c.charAt(0)] || "";
          if (f && f !== "err") c = c.slice(1);
          if (f === "dup") rep++;
          if (f === "note") notes++;
          return "<td" + (f ? ' class="' + f + '"' : "") + ">" + esc(c) + "</td>";
        }).join("") + "</tr>";
      });
      for (var e = sh.rows.length + 2; e < 9; e++) h += '<tr><td class="rn">' + e + "</td>" + sh.cols.map(function () { return "<td></td>"; }).join("") + "</tr>";
      table.innerHTML = h + "</tbody>";
      $$("button", tabs).forEach(function (b, k) { b.setAttribute("aria-selected", k === i); b.classList.toggle("on", k === i); });
      var msg = [];
      if (rep) msg.push("opisujete znovu " + rep + " údajů, které už jste psali jinde");
      if (notes) msg.push("máte " + notes + " červených poznámek, na které se snadno zapomene");
      $("#xlCount").textContent = msg.length ? "Na listu „" + sh.name + "“ " + msg.join(" a ") + "." : "Tento list je v pořádku. Jenže ostatní listy ne.";
    }
    X.sheets.forEach(function (sh, i) {
      var b = document.createElement("button"); b.type = "button"; b.setAttribute("role", "tab"); b.textContent = sh.name; 
      b.addEventListener("click", function () { show(i); }); tabs.appendChild(b);
    });
    show(1);
  })();

  /* ---------- ukázky programů: samy se střídají ---------- */
  (function () {
    var tabs = $$(".uk-tab"), imgs = $$(".uk-img"), box = $("#ukazky"), cur = 0, timer = null, paused = false, visible = false, STEP = 4000;
    if (!tabs.length || !box) return;
    function show(i) {
      cur = i;
      tabs.forEach(function (t, k) {
        t.setAttribute("aria-pressed", k === i);
        t.classList.remove("run"); void t.offsetWidth;
        if (k === i && !paused) t.classList.add("run");
      });
      imgs.forEach(function (im, k) { im.classList.toggle("on", k === i); });
    }
    function plan() {
      clearTimeout(timer);
      if (paused || !visible) return;
      timer = setTimeout(function () { show((cur + 1) % tabs.length); plan(); }, STEP);
    }
    function pause(on) { paused = on; tabs[cur].classList.toggle("run", !on); plan(); }
    tabs.forEach(function (t, i) { t.addEventListener("click", function () { show(i); plan(); }); });
    box.addEventListener("mouseenter", function () { pause(true); });
    box.addEventListener("mouseleave", function () { pause(false); show(cur); plan(); });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en) {
        var was = visible; visible = en[0].isIntersecting;
        if (visible && !was) { show(cur); plan(); } else if (!visible) clearTimeout(timer);
      }, { threshold: 0.3 }).observe(box);
    } else { visible = true; plan(); }
  })();

  /* ---------- jak vedete zakázky: přepínání ukázek ---------- */
  (function () {
    var ways = $$(".way"), sec = $("#excel"), cur = 0, timer = null, paused = false, visible = false, STEP = 3000;
    if (!ways.length) return;
    function show(i) {
      cur = i;
      var w = ways[i].getAttribute("data-way");
      ways.forEach(function (x, k) {
        x.setAttribute("aria-pressed", k === i);
        x.classList.remove("run"); void x.offsetWidth;
        if (k === i && !paused) x.classList.add("run");
      });
      $$(".chaos-panel").forEach(function (p) { p.hidden = p.getAttribute("data-way") !== w; });
    }
    function plan() {
      clearTimeout(timer);
      if (paused || !visible) return;
      timer = setTimeout(function () { show((cur + 1) % ways.length); plan(); }, STEP);
    }
    function pause(on) {
      paused = on;
      ways[cur].classList.toggle("run", !on);
      plan();
    }
    ways.forEach(function (b, i) { b.addEventListener("click", function () { show(i); plan(); }); });
    var area = $("#chaos");
    area.addEventListener("mouseenter", function () { pause(true); });
    area.addEventListener("mouseleave", function () { pause(false); show(cur); plan(); });
    area.addEventListener("focusin", function () { pause(true); });
    area.addEventListener("focusout", function () { pause(false); show(cur); plan(); });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en) {
        var was = visible; visible = en[0].isIntersecting;
        if (visible && !was) { show(cur); plan(); } else if (!visible) clearTimeout(timer);
      }, { threshold: 0.25 }).observe(sec);
    } else { visible = true; plan(); }
  })();

  /* ---------- mobilní menu ---------- */
  var burger = $("#burger"), menu = $("#menu");
  burger.addEventListener("click", function () {
    var open = menu.classList.toggle("open");
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Zavřít menu" : "Otevřít menu");
  });
  menu.addEventListener("click", function (e) { if (e.target.tagName === "A") { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); } });

  /* ---------- detail produktu (modální okno) ---------- */
  var modal = $("#modal"), box = $(".modal-box", modal), lastFocus = null;
  function detailHtml(p) {
    var ex = p.examples.map(function (id) { return mockWindow(window.MOCKS[id].main, true); }).join('<p class="caption">Ilustrační ukázka, fiktivní data</p>');
    var alt = window.MOCKS[p.examples[0]].alt;
    return '<div class="detail"><span class="tag">Ukázkový návrh, zatím neprodejné</span><h2 id="mTitle">' + esc(p.name) + "</h2><p class=\"lead\">" + esc(p.short) + "</p>" +
      '<h3 class="alt-h">' + esc(p.examplesNote) + '</h3><div class="ex-list">' + ex + '</div><p class="caption">Ilustrační ukázky, fiktivní data</p>' +
      '<h3 class="alt-h">Stejný program, jiná firma</h3><p class="alt-p">Každému ho přizpůsobíme: jiné názvy, jiné barvy, jiné rozvržení podle toho, jak dnes pracujete (ukázka: ' + esc(alt.altLabel || "jiná firma") + ').</p>' + mockWindow(alt, true) + '<p class="caption">Ilustrační ukázka, fiktivní data</p>' +
      '<div class="d-grid"><section><h3>Jaký problém řeší</h3><p>' + esc(p.problem) + "</p>" +
      "<h3>Co dostanete</h3><ul>" + p.features.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul>" +
      "<h3>Co to není</h3><p>Není to online CRM ani systém napojený na účetnictví a není určený pro firmy s desítkami zaměstnanců. Je to jednoduchá pomoc pro práci z kanceláře i dílny.</p></section>" +
      "<section><h3>Systémové požadavky (předpoklad)</h3><p>Počítač s Windows 10 nebo 11. Přesné požadavky upřesníme u hotové verze.</p>" +
      "<h3>Ukládání dat</h3><p>Data se ukládají ve vašem počítači nebo na vašem firemním úložišti. Nejsou odesílána na naše servery.</p>" +
      "<h3>Licenční podmínky</h3><p>Jednorázová platba, licence k zakoupené verzi bez časového omezení, bez povinného předplatného. Pozdější úpravy a aktualizace jsou dobrovolné a stojí od 990 Kč podle složitosti. Konečné znění podmínek se doplní před zahájením prodeje.</p></section></div>" +
      '<div class="d-buy"><div class="price"><strong>od ' + money(p.priceFrom) + "</strong><small>" + esc(p.priceNote) + " " + esc(p.vatNote) + "</small></div>" +
      '<a class="btn" href="#kontakt" data-inquiry="' + p.id + '">Nezávazná poptávka</a></div></div>';
  }
  function openModal(id, push) {
    var p = P.filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    lastFocus = document.activeElement;
    $("#modalBody").innerHTML = detailHtml(p);
    modal.hidden = false;
    document.body.classList.add("lock");
    box.scrollTop = 0;
    box.focus();
    if (push && location.hash !== "#/aplikace/" + id) history.pushState(null, "", "#/aplikace/" + id);
  }
  function closeModal(fromHash) {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("lock");
    if (!fromHash && /^#\/aplikace\//.test(location.hash)) history.pushState(null, "", "#katalog");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.addEventListener("click", function (e) {
    var o = e.target.closest("[data-open]");
    if (o) { e.preventDefault(); openModal(o.getAttribute("data-open"), true); return; }
    if (e.target.closest("[data-close]")) { e.preventDefault(); closeModal(); return; }
    var q = e.target.closest("[data-inquiry]");
    if (q) { $("#f-app").value = q.getAttribute("data-inquiry"); closeModal(); history.replaceState(null, "", "#kontakt"); return; }
    var pf = e.target.closest("[data-prefill]");
    if (pf) { $("#f-app").value = pf.getAttribute("data-prefill"); }
  });
  document.addEventListener("keydown", function (e) {
    if (modal.hidden) return;
    if (e.key === "Escape") { closeModal(); return; }
    if (e.key === "Tab") { /* zachytit focus v okně */
      var f = $$('a[href],button,input,select,textarea,[tabindex="0"]', box).filter(function (x) { return !x.disabled && x.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === box)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  function route() {
    var m = location.hash.match(/^#\/aplikace\/([\w-]+)/);
    if (m) openModal(m[1], false); else closeModal(true);
  }
  window.addEventListener("popstate", route);
  window.addEventListener("hashchange", route);
  route();

  /* ---------- poptávkový formulář (odesílá přes Web3Forms na info@mujporadnik.cz) ---------- */
  var form = $("#contactForm"), result = $("#formResult");
  function setErr(id, msg) { var e = $("#e-" + id), f = $("#f-" + id); e.textContent = msg || ""; f.setAttribute("aria-invalid", msg ? "true" : "false"); return !msg; }
  function validate() {
    var ok = true, v = function (n) { return form.elements[n].value.trim(); };
    ok = setErr("name", v("name").length < 2 ? "Vyplňte prosím jméno." : "") && ok;
    ok = setErr("email", /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v("email")) ? "" : "Zadejte platný e-mail, například jmeno@firma.cz.") && ok;
    var ph = v("phone");
    ok = setErr("phone", ph && !/^\+?[\d\s]{9,16}$/.test(ph) ? "Telefon zadejte jako 9 číslic, případně s předvolbou +420." : "") && ok;
    ok = setErr("msg", v("msg").length < 10 ? "Popište prosím krátce, co potřebujete (alespoň 10 znaků)." : "") && ok;
    return ok;
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    result.className = "form-result";
    if (!validate()) {
      result.textContent = "Formulář obsahuje chyby, opravte je prosím.";
      result.classList.add("bad");
      var bad = $('[aria-invalid="true"]', form); if (bad) bad.focus();
      return;
    }
    var v = function (n) { return form.elements[n].value.trim(); };
    var btn = $("#formBtn"), label = btn.textContent;
    btn.disabled = true; btn.textContent = "Odesílám…";
    var appSel = form.elements.app, appTxt = appSel.options[appSel.selectedIndex] ? appSel.options[appSel.selectedIndex].text : "";
    var body = {
      access_key: "a2d655c9-5a88-4915-9863-82a3384c3513",
      subject: "Poptávka z webu mujporadnik.cz od " + v("name"),
      from_name: "Web Pořadník",
      name: v("name"), email: v("email"), phone: v("phone"), company: v("company"),
      zajem: appTxt, message: v("msg"), botcheck: form.elements.botcheck.checked ? "1" : ""
    };
    fetch("https://api.web3forms.com/submit", {
      method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify(body)
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (!j || !j.success) throw new Error("fail");
      result.textContent = "Děkujeme, poptávku jsme přijali. Ozveme se vám co nejdřív.";
      result.classList.add("ok"); form.reset();
    }).catch(function () {
      result.textContent = "Zprávu se nepodařilo odeslat. Napište nám prosím přímo na " + S.contact.email + ".";
      result.classList.add("bad");
    }).then(function () { btn.disabled = false; btn.textContent = label; result.focus(); });
  });
  form.addEventListener("input", function (e) { if (e.target.getAttribute("aria-invalid") === "true") validate(); });
})();

/* Horni lista: zmenseni pri posunu + zvyrazneni aktualni sekce */
(function () {
  var head = document.querySelector(".site-header");
  if (!head) return;
  function onScroll() { head.classList.toggle("scrolled", window.scrollY > 20); }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  var links = Array.prototype.slice.call(document.querySelectorAll(".menu a:not(.btn)"));
  if (!("IntersectionObserver" in window)) return;
  var io = new IntersectionObserver(function (ents) {
    ents.forEach(function (e) {
      if (!e.isIntersecting) return;
      links.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id); });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  links.forEach(function (a) { var s = document.querySelector(a.getAttribute("href")); if (s) io.observe(s); });
})();
