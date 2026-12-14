/* =========================================================================
   GOLDEN GLOW — SCRIPT PRINCIPAL
   1. Outils (format prix, liens WhatsApp)
   2. Visuels de remplacement (SVG)
   3. En-tête, pied de page, bouton flottant (communs à toutes les pages)
   4. Panier (localStorage) + envoi WhatsApp
   5. Rendu des pages (accueil, boutique, fiche produit, kits, etc.)
   Les données (prix, produits, infos) sont dans js/data.js
   ========================================================================= */
(function () {
  "use strict";

  var SITE = GG.SITE, PRODUCTS = GG.PRODUCTS;
  var page = document.body.getAttribute("data-page") || "";

  /* ----------------------------- 1. OUTILS ------------------------------- */

  /** Formate un prix : 8000 -> "8 000 FCFA" ; null -> "Prix à définir" */
  function fmt(n) {
    if (n === null || n === undefined) return "Prix à définir";
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " FCFA";
  }

  function byId(id) { return PRODUCTS.filter(function (p) { return p.id === id; })[0]; }

  /** Prix d'un produit selon son format (variante) */
  function priceOf(p, v) {
    if (p.variants && p.variants[v]) return p.variants[v].price;
    return p.price;
  }
  function labelOf(p, v) {
    return p.variants && p.variants[v] ? p.name + " (" + p.variants[v].label + ")" : p.name;
  }

  /** Lien WhatsApp avec message pré-rempli */
  function waLink(msg) {
    return "https://wa.me/" + SITE.whatsapp + (msg ? "?text=" + encodeURIComponent(msg) : "");
  }

  /** Message pour commander un seul produit */
  function productMessage(p, v) {
    var price = priceOf(p, v || 0);
    return "Bonjour Golden Glow ✨ Je souhaite commander : " + labelOf(p, v || 0) +
      " (" + (price === null ? "prix à confirmer" : fmt(price)) + "). Ma ville : …";
  }

  /** Bloc « À compléter » (visible seulement si SITE.showTodo) */
  function todo(label) {
    return SITE.showTodo
      ? '<span class="todo">À compléter : ' + label + "</span>"
      : '<span class="muted">Information bientôt disponible.</span>';
  }

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  var WA_ICON = '<svg viewBox="0 0 32 32" aria-hidden="true" class="ico"><path fill="currentColor" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6c-2 0-3.9-.5-5.6-1.5l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.4.2-.7.1a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.3 1.4 3.5c.2.2 2.4 3.6 5.8 5.1 2.1.9 3 1 4 .8.7-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z"/></svg>';
  /* ---------------------------- ICÔNES SVG --------------------------------
     Jeu d'icônes dessiné pour le site (trait fin, couleur du texte).
     Dans le HTML : <span data-icon="truck"></span>  → remplacé par l'icône.
     Dans le JS   : icon("truck")                                          */
  var ICONS = {
    truck: '<path d="M2 6.5h12v9.5H2zM14 9.5h4.2L22 13v3h-8"/><circle cx="6.5" cy="17.5" r="1.9" fill="currentColor"/><circle cx="17.5" cy="17.5" r="1.9" fill="currentColor"/>',
    phone: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M11 18h2"/>',
    pin: '<path d="M12 21.5s-7-6.2-7-11.5a7 7 0 0 1 14 0c0 5.3-7 11.5-7 11.5z"/><circle cx="12" cy="10" r="2.5"/>',
    leaf: '<path d="M5 19C5 10 10 4.5 20 4c-.5 10-6 15-15 15z"/><path d="M5 19l8-8"/>',
    bean: '<ellipse cx="12" cy="12" rx="6" ry="8.8" transform="rotate(35 12 12)"/><path d="M8.3 17.6c2.6-1.6 3.6-4.3 3-6.8-.6-2.4.4-4.4 3.9-5"/>',
    sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/>',
    heart: '<path d="M12 20.5s-8-4.8-8-10.6A4.4 4.4 0 0 1 12 7.4a4.4 4.4 0 0 1 8 2.5c0 5.8-8 10.6-8 10.6z"/>',
    users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.6 2.7-6 6-6s6 2.4 6 6"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.2c2.9 0 5 2.1 5 5.3"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
    gift: '<rect x="3.5" y="9" width="17" height="11.5" rx="1"/><path d="M2.5 9h19M12 9v11.5M12 9C10 5 6.5 5 7 7.2 7.4 9 12 9 12 9zm0 0c2-4 5.5-4 5-1.8C16.6 9 12 9 12 9z"/>',
    cash: '<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9.5v5M18 9.5v5"/>',
    store: '<path d="M4 10v10.5h16V10M2.5 10l2-6h15l2 6zM9.5 20.5v-5h5v5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    chat: '<path d="M4 5.5h16v10H9l-5 4z"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    play: '<path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor"/>',
    tiktok: '<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.4 2.8 2.2 4.6 5 5"/>',
    "flag-cm": '<g stroke="none"><rect x="2" y="5" width="6.7" height="14" rx="1" fill="#007A5E"/><rect x="8.7" y="5" width="6.6" height="14" fill="#CE1126"/><rect x="15.3" y="5" width="6.7" height="14" rx="1" fill="#FCD116"/><path d="M12 9.4l.65 1.95h2.05l-1.65 1.2.63 1.95L12 13.3l-1.68 1.2.63-1.95-1.65-1.2h2.05z" fill="#FCD116"/></g>'
  };
  function icon(name, cls) {
    return '<svg class="i' + (cls ? " " + cls : "") + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[name] || "") + "</svg>";
  }
  /** Remplace chaque <span data-icon="…"> par son icône SVG */
  function renderIcons(ctx) {
    $all("[data-icon]", ctx).forEach(function (el) {
      var n = el.getAttribute("data-icon");
      el.outerHTML = n === "whatsapp" ? WA_ICON.replace('class="ico"', 'class="ico ' + el.className + '"') : icon(n, el.className);
    });
  }

  var BAG_ICON ='<svg viewBox="0 0 24 24" aria-hidden="true" class="ico"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M5 8h14l-1.2 12.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8L5 8zm3 0V7a4 4 0 0 1 8 0v1"/></svg>';

  /* ------------------- 2. VISUELS DE REMPLACEMENT (SVG) -------------------
     Dessins légers (< 2 Ko) affichés tant que la vraie photo n'est pas fournie.
     À remplacer par la photo originale Golden Glow : renseigner le champ
     "image" du produit dans js/data.js.                                     */
  var uid = 0;
  function art(kind) {
    var i = ++uid, g = "g" + i, l = "l" + i;
    var defs = '<defs>' +
      '<linearGradient id="' + g + '" x1="0" x2="1"><stop offset="0" stop-color="#4A2C1A"/><stop offset=".55" stop-color="#6B4226"/><stop offset="1" stop-color="#3B2314"/></linearGradient>' +
      '<linearGradient id="' + l + '" x1="0" x2="1"><stop offset="0" stop-color="#B8891E"/><stop offset=".5" stop-color="#F1CF5B"/><stop offset="1" stop-color="#B8891E"/></linearGradient></defs>';
    var shadow = '<ellipse cx="100" cy="226" rx="70" ry="8" fill="#3B2314" opacity=".15"/>';
    var label = function (x, y, s) {
      return '<text x="' + x + '" y="' + y + '" font-family="Great Vibes, cursive" font-size="' + s + '" fill="url(#' + l + ')" text-anchor="middle">Golden Glow</text>';
    };
    var shapes = {
      bottle: '<rect x="90" y="20" width="20" height="16" rx="3" fill="url(#' + l + ')"/><rect x="104" y="24" width="26" height="6" rx="3" fill="url(#' + l + ')"/><rect x="84" y="36" width="32" height="20" rx="4" fill="#2E1B10"/>' +
        '<rect x="56" y="54" width="88" height="170" rx="26" fill="url(#' + g + ')"/><rect x="66" y="110" width="68" height="64" rx="8" fill="#F6EDDC"/>' + label(100, 146, 17) +
        '<text x="100" y="164" font-family="Nunito, sans-serif" font-size="7" letter-spacing="1.5" fill="#6B4226" text-anchor="middle">GEL DOUCHE</text><rect x="64" y="64" width="8" height="140" rx="4" fill="#fff" opacity=".12"/>',
      jar: '<rect x="44" y="96" width="112" height="34" rx="8" fill="url(#' + l + ')"/><rect x="40" y="126" width="120" height="98" rx="18" fill="url(#' + g + ')"/>' +
        '<rect x="56" y="150" width="88" height="48" rx="6" fill="#F6EDDC"/>' + label(100, 176, 18) +
        '<text x="100" y="191" font-family="Nunito, sans-serif" font-size="7" letter-spacing="1.5" fill="#6B4226" text-anchor="middle">24K TEINT D\'OR</text>',
      butter: '<rect x="28" y="120" width="144" height="28" rx="8" fill="#2E1B10"/><rect x="24" y="144" width="152" height="80" rx="16" fill="url(#' + l + ')"/>' +
        '<rect x="44" y="160" width="112" height="46" rx="6" fill="#F6EDDC"/>' + label(100, 186, 18) +
        '<text x="100" y="200" font-family="Nunito, sans-serif" font-size="7" letter-spacing="1.5" fill="#6B4226" text-anchor="middle">BEURRE CORPOREL</text>',
      serum: '<rect x="92" y="18" width="16" height="30" rx="8" fill="#2E1B10"/><rect x="86" y="46" width="28" height="22" rx="3" fill="url(#' + l + ')"/>' +
        '<rect x="62" y="68" width="76" height="156" rx="14" fill="#C98A2B" opacity=".9"/><rect x="62" y="68" width="76" height="156" rx="14" fill="url(#' + g + ')" opacity=".55"/>' +
        '<rect x="70" y="120" width="60" height="56" rx="6" fill="#F6EDDC"/>' + label(100, 150, 14) +
        '<text x="100" y="166" font-family="Nunito, sans-serif" font-size="6.5" letter-spacing="1.2" fill="#6B4226" text-anchor="middle">RÉV\'ÉCLAT</text>',
      trio: '<g transform="translate(-34 40) scale(.72)"><rect x="56" y="54" width="88" height="170" rx="26" fill="url(#' + g + ')"/><rect x="84" y="30" width="32" height="26" rx="4" fill="url(#' + l + ')"/><rect x="66" y="120" width="68" height="40" rx="6" fill="#F6EDDC"/></g>' +
        '<g transform="translate(62 70) scale(.62)"><rect x="40" y="96" width="120" height="30" rx="8" fill="url(#' + l + ')"/><rect x="36" y="124" width="128" height="100" rx="18" fill="url(#' + g + ')"/><rect x="56" y="150" width="88" height="44" rx="6" fill="#F6EDDC"/></g>' +
        '<g transform="translate(40 96) scale(.6)"><rect x="40" y="96" width="120" height="28" rx="8" fill="#2E1B10"/><rect x="36" y="120" width="128" height="104" rx="18" fill="url(#' + l + ')"/><rect x="56" y="146" width="88" height="48" rx="6" fill="#F6EDDC"/></g>' +
        label(100, 222, 22),
      kit: '<rect x="22" y="110" width="156" height="114" rx="10" fill="url(#' + g + ')"/><rect x="92" y="110" width="16" height="114" fill="url(#' + l + ')"/>' +
        '<path d="M100 110c-22-30-48-18-34-4 8 8 34 4 34 4zm0 0c22-30 48-18 34-4-8 8-34 4-34 4z" fill="url(#' + l + ')"/>' +
        '<rect x="34" y="150" width="50" height="40" rx="5" fill="#F6EDDC"/>' + label(59, 175, 11) +
        '<text x="140" y="176" font-family="Nunito, sans-serif" font-size="9" font-weight="700" letter-spacing="2" fill="#F1CF5B" text-anchor="middle">KIT</text>'
    };
    return '<svg viewBox="0 0 200 240" role="img" aria-hidden="true" class="art">' + defs + shadow + (shapes[kind] || shapes.jar) + "</svg>";
  }

  /** Visuel d'un produit : vraie photo si fournie, sinon dessin SVG */
  function visual(p, eager) {
    if (p.image) {
      return '<img src="' + p.image + '" alt="' + p.name + ' – soin Golden Glow Made in Cameroon" width="600" height="720"' +
        (eager ? "" : ' loading="lazy"') + ' decoding="async">';
    }
    /* À remplacer par la photo originale Golden Glow */
    return '<div class="ph" data-photo-slot="' + p.id + '" title="À remplacer par la photo originale Golden Glow">' + art(p.art) + "</div>";
  }

  /* ---------------- 3. EN-TÊTE, PIED DE PAGE, ÉLÉMENTS COMMUNS ------------- */
  var NAV = [
    ["index.html", "Accueil", "home"],
    ["boutique.html", "Boutique", "shop"],
    ["kits.html", "Kits & routines", "kits"],
    ["histoire.html", "Notre histoire", "story"],
    ["goldies.html", "Les Goldies", "goldies"],
    ["livraison.html", "Livraison & paiement", "delivery"],
    ["contact.html", "Contact & FAQ", "contact"]
  ];

  function renderLayout() {
    var nav = NAV.map(function (n) {
      var cur = n[2] === page || (page === "product" && n[2] === "shop");
      return '<li><a href="' + n[0] + '"' + (cur ? ' aria-current="page"' : "") + ">" + n[1] + "</a></li>";
    }).join("");

    var header = document.createElement("div");
    header.innerHTML =
      '<a class="skip" href="#main">Aller au contenu</a>' +
      '<div class="topbar">' + icon("truck") + ' Livraison partout au Cameroun<span class="hide-sm"> · ' + icon("phone") + ' Paiement Mobile Money</span></div>' +
      '<header class="header"><div class="wrap header__in">' +
      '<button class="burger" aria-label="Ouvrir le menu" aria-expanded="false" aria-controls="menu"><span></span><span></span><span></span></button>' +
      /* LOGO texte provisoire — à remplacer par le fichier logo officiel (assets/img/logo.svg) */
      '<a class="logo" href="index.html" aria-label="Golden Glow, accueil">Golden Glow</a>' +
      '<button class="cart-btn" aria-label="Ouvrir le panier">' + BAG_ICON + '<span class="cart-count" hidden>0</span></button>' +
      '<nav class="nav" id="menu" aria-label="Navigation principale"><ul>' + nav + "</ul></nav>" +
      "</div></header>";
    var frag = document.createDocumentFragment();
    while (header.firstChild) frag.appendChild(header.firstChild);   // garde l'ordre : lien d'accès, bandeau, en-tête
    document.body.insertBefore(frag, document.body.firstChild);

    var footer = document.createElement("footer");
    footer.className = "footer";
    footer.innerHTML =
      '<div class="wrap footer__grid">' +
      '<div><p class="logo logo--light">Golden Glow</p><p>Soins de la peau ' + icon("flag-cm") + ' Made in Cameroon<br>Révélez l\'éclat naturel de votre peau</p></div>' +
      '<div><h2>Le site</h2><ul>' + NAV.map(function (n) { return '<li><a href="' + n[0] + '">' + n[1] + "</a></li>"; }).join("") + "</ul></div>" +
      '<div><h2>Nous trouver</h2><p>' + SITE.address + "</p><p>" + SITE.hours + '</p><p><a href="' + waLink() + '">WhatsApp ' + SITE.phoneDisplay + "</a></p></div>" +
      '<div><h2>Suivez les Goldies</h2><p class="socials">' +
      '<a href="' + SITE.instagramUrl + '" rel="noopener" target="_blank">' + icon("instagram") + ' Instagram @' + SITE.instagram + "</a>" +
      '<a href="' + SITE.tiktokUrl + '" rel="noopener" target="_blank">' + icon("tiktok") + ' TikTok</a></p><p>#LaParoleAuxGoldies</p></div>' +
      "</div>" +
      '<div class="wrap footer__bottom"><p>© ' + new Date().getFullYear() + " Golden Glow · Douala, Cameroun · " + SITE.priceNote + "</p></div>";
    document.body.appendChild(footer);

    /* Bouton WhatsApp flottant (toutes les pages) */
    var fab = document.createElement("a");
    fab.className = "wa-fab";
    fab.href = waLink("Bonjour Golden Glow ✨ J'ai une question : ");
    fab.target = "_blank"; fab.rel = "noopener";
    fab.setAttribute("aria-label", "Nous écrire sur WhatsApp");
    fab.innerHTML = WA_ICON;
    document.body.appendChild(fab);

    /* Menu mobile */
    var burger = $(".burger"), menu = $("#menu");
    burger.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      burger.setAttribute("aria-expanded", open);
    });
  }

  /** Remplit les éléments data-site="champ" avec les infos de SITE */
  function fillSiteFields() {
    $all("[data-site]").forEach(function (el) {
      var v = SITE[el.getAttribute("data-site")];
      if (Array.isArray(v)) el.innerHTML = v.map(function (x) { return "<li>" + x + "</li>"; }).join("");
      else if (v) el.textContent = v;
    });
    $all("[data-wa]").forEach(function (el) {
      el.href = waLink(el.getAttribute("data-wa") || "Bonjour Golden Glow ✨ ");
      el.target = "_blank"; el.rel = "noopener";
    });
    $all("[data-instagram]").forEach(function (el) { el.href = SITE.instagramUrl; });
    $all("[data-tiktok]").forEach(function (el) { el.href = SITE.tiktokUrl; });
  }

  /* ------------------------------ 4. PANIER ------------------------------ */
  var KEY = "gg-cart";
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { cart = []; }
  cart = cart.filter(function (it) { return byId(it.id); });   // ignore les produits supprimés

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) { /* mode privé */ }
    renderCart();
  }

  function addToCart(id, v) {
    v = v || 0;
    var it = cart.filter(function (x) { return x.id === id && x.v === v; })[0];
    if (it) it.q++; else cart.push({ id: id, v: v, q: 1 });
    save();
    toast("Ajouté au panier");
  }

  function cartMessage() {
    var city = ($("#cart-city") && $("#cart-city").value.trim()) || "…";
    var total = 0, unknown = false;
    var lines = cart.map(function (it) {
      var p = byId(it.id), price = priceOf(p, it.v);
      if (price === null) unknown = true; else total += price * it.q;
      return "• " + it.q + " × " + labelOf(p, it.v) + " — " + (price === null ? "prix à confirmer" : fmt(price * it.q));
    });
    return "Bonjour Golden Glow ✨\nJe souhaite commander :\n" + lines.join("\n") +
      "\n\nTotal : " + fmt(total) + (unknown ? " + article(s) au prix à confirmer" : "") +
      "\nMa ville : " + city + "\nMerci 💛";
  }

  function buildCartDrawer() {
    var d = document.createElement("div");
    d.innerHTML =
      '<div class="overlay" hidden></div>' +
      '<aside class="drawer" aria-label="Panier" aria-hidden="true" tabindex="-1">' +
      '<div class="drawer__head"><h2>Mon panier</h2><button class="drawer__close" aria-label="Fermer le panier">×</button></div>' +
      '<div class="drawer__body"></div>' +
      '<div class="drawer__foot">' +
      '<p class="drawer__total"><span>Total</span><strong>0 FCFA</strong></p>' +
      '<label for="cart-city">Ma ville / mon quartier</label><input id="cart-city" type="text" placeholder="Ex. : Douala, Bonamoussadi" autocomplete="address-level2">' +
      '<a class="btn btn--wa btn--block cart-send" href="#" target="_blank" rel="noopener">' + WA_ICON + " Commander sur WhatsApp</a>" +
      '<p class="small muted">' + SITE.priceNote + " Frais de livraison confirmés sur WhatsApp.</p>" +
      "</div></aside>";
    while (d.firstChild) document.body.appendChild(d.firstChild);

    var drawer = $(".drawer"), overlay = $(".overlay");
    function open() { drawer.classList.add("open"); overlay.hidden = false; drawer.setAttribute("aria-hidden", "false"); drawer.focus(); }
    function close() { drawer.classList.remove("open"); overlay.hidden = true; drawer.setAttribute("aria-hidden", "true"); }
    $(".cart-btn").addEventListener("click", open);
    $(".drawer__close").addEventListener("click", close);
    overlay.addEventListener("click", close);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });

    /* Boutons + / − / supprimer */
    $(".drawer__body").addEventListener("click", function (e) {
      var b = e.target.closest("[data-act]"); if (!b) return;
      var i = +b.getAttribute("data-i"), act = b.getAttribute("data-act");
      if (act === "plus") cart[i].q++;
      if (act === "minus") cart[i].q--;
      if (act === "del" || cart[i].q < 1) cart.splice(i, 1);
      save();
    });
    $(".cart-send").addEventListener("click", function (e) {
      if (!cart.length) { e.preventDefault(); toast("Votre panier est vide"); return; }
      this.href = waLink(cartMessage());
    });
    GG.openCart = open;
  }

  function renderCart() {
    var body = $(".drawer__body"); if (!body) return;
    var count = 0, total = 0;
    if (!cart.length) {
      body.innerHTML = '<p class="empty">Votre panier est vide.<br><a href="boutique.html">Découvrir la boutique</a></p>';
    } else {
      body.innerHTML = cart.map(function (it, i) {
        var p = byId(it.id), price = priceOf(p, it.v);
        count += it.q; if (price !== null) total += price * it.q;
        return '<div class="line"><div class="line__img">' + (p.image ? '<img src="' + p.image + '" alt="">' : art(p.art)) + "</div>" +
          '<div class="line__info"><p class="line__name">' + labelOf(p, it.v) + "</p><p class=\"line__price\">" + fmt(price) + "</p>" +
          '<div class="qty"><button data-act="minus" data-i="' + i + '" aria-label="Retirer un">−</button><span>' + it.q +
          '</span><button data-act="plus" data-i="' + i + '" aria-label="Ajouter un">+</button>' +
          '<button class="line__del" data-act="del" data-i="' + i + '">Supprimer</button></div></div></div>';
      }).join("");
    }
    $(".drawer__total strong").textContent = fmt(total);
    var badge = $(".cart-count");
    badge.textContent = count; badge.hidden = count === 0;
  }

  var toastTimer;
  function toast(msg) {
    var t = $(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2200);
  }

  /* Clics « Ajouter au panier » partout sur le site */
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-add]"); if (!b) return;
    var sel = $("#variant");
    addToCart(b.getAttribute("data-add"), b.hasAttribute("data-use-variant") && sel ? +sel.value : 0);
  });

  /* ------------------------- 5. RENDU DES PAGES -------------------------- */

  function priceHtml(p) {
    var multi = p.variants && p.variants.length > 1;
    return '<p class="price">' + (multi ? "<small>dès </small>" : "") + fmt(priceOf(p, 0)) +
      (p.oldPrice ? ' <s>' + fmt(p.oldPrice) + "</s>" : "") + "</p>";
  }

  /** Carte produit (grilles boutique, accueil, kits) */
  function card(p) {
    var url = "produit.html?id=" + p.id;
    return '<article class="card">' +
      (p.oldPrice ? '<span class="badge">-' + Math.round((1 - p.price / p.oldPrice) * 100) + " %</span>" : "") +
      '<a href="' + url + '" class="card__img">' + visual(p) + "</a>" +
      '<div class="card__body"><h3><a href="' + url + '">' + p.name + "</a></h3>" +
      '<p class="card__txt">' + p.short + "</p>" + priceHtml(p) +
      '<div class="card__actions">' +
      '<a class="btn btn--wa btn--sm" href="' + waLink(productMessage(p, 0)) + '" target="_blank" rel="noopener">' + WA_ICON + " Commander</a>" +
      '<button class="btn btn--ghost btn--sm" data-add="' + p.id + '" aria-label="Ajouter ' + p.name + ' au panier">+ Panier</button>' +
      "</div></div></article>";
  }

  function grid(el, list) { if (el) el.innerHTML = list.map(card).join(""); }

  /* Accueil */
  function initHome() {
    grid($("#featured"), PRODUCTS.filter(function (p) { return p.featured; }));
    var hero = $("#hero-art");
    /* À remplacer par la photo originale Golden Glow (photo de la gamme complète) */
    var leaf = '<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M8 112C40 80 70 50 112 8" stroke="currentColor" stroke-width="3" fill="none"/>' +
      [20, 34, 48, 62, 76, 90].map(function (t) {
        var x = 8 + t, y = 112 - t;
        return '<path d="M' + x + " " + y + "q-26 -4 -34 -22q22 2 34 22zm0 0q4 26 22 34q-2 -22 -22 -34z\" fill=\"currentColor\"/>";
      }).join("") + "</svg>";
    if (hero) hero.innerHTML = '<span class="leaf leaf--1">' + leaf + '</span><span class="leaf leaf--2">' + leaf + "</span>" + '<div class="hero-art__a">' + art("bottle") + '</div><div class="hero-art__b">' + art("jar") + '</div><div class="hero-art__c">' + art("butter") + "</div>";
    renderOffers($("#offers"));
  }

  function renderOffers(el) {
    if (!el) return;
    el.innerHTML = SITE.offers.map(function (o) {
      return '<div class="offer"><h3>' + o.title + "</h3><p>" + o.text + "</p>" +
        (o.productId ? '<a class="btn btn--gold btn--sm" href="produit.html?id=' + o.productId + '">J\'en profite</a>' : "") + "</div>";
    }).join("");
  }

  /* Boutique : onglets Corps / Visage / Kits */
  function initShop() {
    var tabs = $("#tabs"), sections = $("#shop-sections");
    tabs.innerHTML = GG.CATEGORIES.map(function (c, i) {
      return '<button role="tab" aria-selected="' + (i === 0) + '" data-cat="' + c.id + '">' + c.label + "</button>";
    }).join("");
    function show(cat) {
      var cats = cat === "tous" ? ["corps", "visage", "kits"] : [cat];
      sections.innerHTML = cats.map(function (c) {
        var list = PRODUCTS.filter(function (p) { return p.category === c; });
        var label = GG.CATEGORIES.filter(function (x) { return x.id === c; })[0].label;
        return '<section class="shop-sec" aria-labelledby="h-' + c + '"><h2 id="h-' + c + '">' + label + ' <small>(' + list.length + ")</small></h2>" +
          '<div class="grid">' + list.map(card).join("") + "</div></section>";
      }).join("");
      $all("button", tabs).forEach(function (b) { b.setAttribute("aria-selected", b.getAttribute("data-cat") === cat); });
    }
    tabs.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) { show(b.getAttribute("data-cat")); history.replaceState(null, "", "#" + b.getAttribute("data-cat")); } });
    var start = location.hash.slice(1);
    show(GG.CATEGORIES.some(function (c) { return c.id === start; }) ? start : "tous");
  }

  /* Fiche produit (produit.html?id=...) */
  function initProduct() {
    var id = new URLSearchParams(location.search).get("id");
    var p = byId(id), el = $("#product");
    if (!p) {
      el.innerHTML = '<div class="wrap section center"><h1>Produit introuvable</h1><p><a class="btn btn--gold" href="boutique.html">Voir la boutique</a></p></div>';
      return;
    }
    /* Référencement : titre et description de la page */
    document.title = p.name + " – Golden Glow | Soins peau Douala, Made in Cameroon";
    var md = $('meta[name="description"]'); if (md) md.content = p.short + " " + fmt(priceOf(p, 0)) + ". Commande sur WhatsApp, livraison partout au Cameroun.";
    var ld = document.createElement("script"); ld.type = "application/ld+json";
    var schema = { "@context": "https://schema.org", "@type": "Product", name: p.name, description: p.description, brand: { "@type": "Brand", name: "Golden Glow" } };
    if (priceOf(p, 0) !== null) schema.offers = { "@type": "Offer", priceCurrency: "XAF", price: priceOf(p, 0), availability: "https://schema.org/InStock" };
    ld.textContent = JSON.stringify(schema); document.head.appendChild(ld);

    var cat = GG.CATEGORIES.filter(function (c) { return c.id === p.category; })[0].label;
    var variantSel = p.variants ? '<label for="variant" class="lbl">Format</label><select id="variant">' +
      p.variants.map(function (v, i) { return '<option value="' + i + '">' + v.label + " — " + fmt(v.price) + "</option>"; }).join("") + "</select>" : "";
    var pairs = (p.pairWith || []).map(byId).filter(Boolean);

    function block(title, content) { return '<section class="info"><h2>' + title + "</h2>" + content + "</section>"; }

    el.innerHTML =
      '<div class="wrap"><nav class="crumbs" aria-label="Fil d\'Ariane"><a href="index.html">Accueil</a> › <a href="boutique.html#' + p.category + '">' + cat + "</a> › <span>" + p.name + "</span></nav></div>" +
      '<div class="wrap pdp">' +
      '<div class="pdp__gallery"><div class="pdp__main">' + visual(p, true) + "</div>" +
      /* Emplacements pour photos supplémentaires — À remplacer par les photos originales Golden Glow */
      '<div class="pdp__thumbs"><div class="ph ph--thumb" title="À remplacer par la photo originale Golden Glow">Photo texture</div><div class="ph ph--thumb" title="À remplacer par la photo originale Golden Glow">Photo portée</div></div></div>' +
      '<div class="pdp__info"><p class="eyebrow">' + cat + " · Made in Cameroon</p><h1>" + p.name + "</h1>" + priceHtml(p) +
      '<p class="small muted">' + SITE.priceNote + "</p>" +
      '<p class="lead">' + p.description + "</p>" +
      '<p><strong>Contenance :</strong> ' + (p.size || todo("contenance")) + "</p>" +
      variantSel +
      '<div class="pdp__cta"><a class="btn btn--wa btn--block" id="pdp-wa" href="' + waLink(productMessage(p, 0)) + '" target="_blank" rel="noopener">' + WA_ICON + " Commander sur WhatsApp</a>" +
      '<button class="btn btn--ghost btn--block" data-add="' + p.id + '" data-use-variant>Ajouter au panier</button></div>' +
      '<ul class="reassure"><li>' + icon("truck") + ' Livraison partout au Cameroun</li><li>' + icon("phone") + ' Orange Money · MTN MoMo · espèces</li><li>' + icon("pin") + ' Retrait possible à Bonamoussadi</li></ul>' +
      "</div></div>" +
      '<div class="wrap pdp__details">' +
      block("Bienfaits", "<ul class=\"check\">" + p.benefits.map(function (b) { return "<li>" + b + "</li>"; }).join("") + "</ul>") +
      (p.category === "kits" ? block("Composition du kit", p.composition || todo("liste des produits du kit")) : "") +
      block("Ingrédients", (p.highlights && p.highlights.length ? '<p>Actifs mis en avant : <strong>' + p.highlights.join(", ") + "</strong> " + (SITE.showTodo ? '<span class="todo">à confirmer</span>' : "") + "</p>" : "") +
        "<p>" + (p.ingredients || todo("liste exacte des ingrédients (INCI)")) + "</p>") +
      block("Mode d'emploi", "<p>" + (p.usage || todo("mode d'emploi")) + "</p>") +
      block("Types de peau", "<p>" + p.skin + "</p>") +
      block("Précautions", "<p>" + p.cautions + "</p>") +
      "</div>" +
      (pairs.length ? '<section class="wrap section"><h2 class="h-center">À associer pour une routine complète</h2><div class="grid">' + pairs.map(card).join("") + "</div></section>" : "");

    /* Le lien WhatsApp suit le format choisi */
    var sel = $("#variant");
    if (sel) sel.addEventListener("change", function () {
      $("#pdp-wa").href = waLink(productMessage(p, +sel.value));
      $(".pdp__info .price").outerHTML = '<p class="price">' + fmt(priceOf(p, +sel.value)) + "</p>";
    });
  }

  /* Kits & routines */
  function initKits() {
    grid($("#kits-grid"), PRODUCTS.filter(function (p) { return p.category === "kits"; }));
    renderOffers($("#offers"));
  }

  /* Témoignages */
  function initGoldies() {
    var t = SITE.testimonials, txt = $("#testimonials"), vid = $("#videos");
    var texts = t.filter(function (x) { return x.text; }), videos = t.filter(function (x) { return x.video; });
    txt.innerHTML = texts.length ? texts.map(function (x) {
      return '<figure class="quote"><blockquote>« ' + x.text + ' »</blockquote><figcaption>' + x.name + (x.city ? ", " + x.city : "") + "</figcaption></figure>";
    }).join("") : [1, 2, 3].map(function () {
      /* Emplacement témoignage — à remplir avec l'accord écrit de la cliente (js/data.js > testimonials) */
      return '<figure class="quote quote--empty"><blockquote>Votre témoignage ici</blockquote><figcaption>Une Goldie · #LaParoleAuxGoldies</figcaption></figure>';
    }).join("");
    vid.innerHTML = videos.length ? videos.map(function (x) {
      return '<div class="video"><iframe src="' + x.video + '" title="Témoignage de ' + x.name + '" loading="lazy" allowfullscreen></iframe></div>';
    }).join("") : [1, 2, 3].map(function () {
      /* Emplacement vidéo cliente (format vertical) — à remplir avec l'accord de la cliente */
      return '<div class="video video--empty">' + icon("play") + '<p>Vidéo Goldie<br>à venir</p></div>';
    }).join("");
  }

  /* Livraison : tableau des villes */
  function initDelivery() {
    var tb = $("#delivery-rows"); if (!tb) return;
    tb.innerHTML = SITE.delivery.map(function (d) {
      return "<tr><th scope=\"row\">" + d.city + "</th><td>" + (d.fee === null ? todo("frais") : fmt(d.fee)) + "</td><td>" + (d.delay || todo("délai")) + "</td></tr>";
    }).join("");
  }

  /* Contact : FAQ + plan */
  function initContact() {
    var f = $("#faq");
    if (f) f.innerHTML = SITE.faq.map(function (x) {
      var a = x.a.replace(/\[(.+?)\]/g, SITE.showTodo ? '<span class="todo">$1</span>' : "");
      return "<details><summary>" + x.q + "</summary><p>" + a + "</p></details>";
    }).join("");
    var m = $("#map");
    if (m) {
      /* Plan chargé seulement au clic : économise les données mobiles */
      m.addEventListener("click", function () {
        m.innerHTML = '<iframe title="Plan d\'accès Golden Glow à Bonamoussadi" src="https://www.google.com/maps?q=' + encodeURIComponent(SITE.mapsQuery) + '&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>';
      }, { once: true });
    }
    var faqLd = document.createElement("script"); faqLd.type = "application/ld+json";
    faqLd.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: SITE.faq.map(function (x) {
      return { "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a.replace(/\s*\[.+?\]/g, "") } };
    }) });
    document.head.appendChild(faqLd);
  }

  /* ------------------------------ DÉMARRAGE ------------------------------ */
  renderLayout();
  buildCartDrawer();
  renderCart();
  ({ home: initHome, shop: initShop, product: initProduct, kits: initKits, goldies: initGoldies, delivery: initDelivery, contact: initContact }[page] || function () {})();
  fillSiteFields();
  renderIcons();
})();
