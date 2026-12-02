/* Dossier JFK — interactions. Aucune dépendance. */
(function () {
  "use strict";
  var J = window.JFK;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === "class") e.className = attrs[k]; else if (attrs[k] !== null && attrs[k] !== undefined) e.setAttribute(k, attrs[k]);
    });
    if (html !== undefined) e.innerHTML = html;
    return e;
  }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function lien(t, u) { return u ? '<a href="' + esc(u) + '" rel="noopener">' + t + "</a>" : t; }
  function nf(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " "); }
  function sansAccent(s) { return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }

  /* ————— Sommaire, progression, menu ————— */
  var liens = $$(".sommaire a");
  var pieces = $$(".piece");
  var ou = $("#ou"), progres = $("#progres"), btnMenu = $("#btn-menu");
  function surDefilement() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    progres.style.width = (max > 0 ? Math.min(100, (h.scrollTop || window.pageYOffset) / max * 100) : 0) + "%";
    var repere = window.innerHeight * 0.3, courant = pieces[0];
    pieces.forEach(function (p) { if (p.getBoundingClientRect().top <= repere) courant = p; });
    liens.forEach(function (a) {
      if (a.getAttribute("href") === "#" + courant.id) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
    ou.textContent = courant.id === "accueil" ? "Le rapport du Congrès du 30 novembre 2026, expliqué" : courant.dataset.titre;
  }
  var attente = false;
  window.addEventListener("scroll", function () {
    if (attente) return; attente = true;
    requestAnimationFrame(function () { attente = false; surDefilement(); });
  }, { passive: true });
  window.addEventListener("resize", surDefilement);
  function fermerMenu() { document.body.classList.remove("menu"); btnMenu.setAttribute("aria-expanded", "false"); }
  btnMenu.addEventListener("click", function () {
    var o = document.body.classList.toggle("menu"); btnMenu.setAttribute("aria-expanded", o ? "true" : "false");
  });
  liens.forEach(function (a) { a.addEventListener("click", fermerMenu); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { fermerMenu(); cacherBulle(); } });
  $("#contenu").addEventListener("click", fermerMenu);

  /* ————— Caviardage ————— */
  $$("#caviars .noir").forEach(function (b) {
    b.setAttribute("aria-label", "Passage caviardé : toucher pour révéler");
    b.addEventListener("click", function () { b.classList.add("ouvert"); b.removeAttribute("aria-label"); });
  });

  /* ————— Chronologie du 22 novembre ————— */
  function chrono(cible, items) {
    cible.innerHTML = "";
    items.forEach(function (it) {
      var li = el("li", { class: it[3] ? "cle" : null });
      li.appendChild(el("time", null, esc(it[0])));
      li.appendChild(el("div", null, "<strong>" + it[1] + "</strong><p>" + it[2] + "</p>"));
      cible.appendChild(li);
    });
  }
  (function () {
    var boite = $("#jours"), liste = $("#chrono");
    Object.keys(J.jour).forEach(function (k, i) {
      var b = el("button", { type: "button", role: "tab", "aria-selected": i === 0 ? "true" : "false" }, J.jour[k].nom);
      b.addEventListener("click", function () {
        $$("button", boite).forEach(function (x) { x.setAttribute("aria-selected", "false"); });
        b.setAttribute("aria-selected", "true"); chrono(liste, J.jour[k].items);
      });
      boite.appendChild(b);
    });
    chrono(liste, J.jour["22"].items);
    chrono($("#loi"), J.loi);
  })();

  /* ————— Plan de Dealey Plaza ————— */
  (function () {
    var g = $("#plan-pts"), panneau = $("#plan-panneau"), liste = $("#plan-liste");
    var NS = "http://www.w3.org/2000/svg";
    function choisir(n) {
      var p = J.plan.filter(function (x) { return x.n === n; })[0];
      panneau.innerHTML = '<span class="num">Repère ' + p.n + " sur " + J.plan.length + "</span><h4>" + p.nom + "</h4><p>" + p.txt + '</p><p class="petit">' + p.src + "</p>";
      $$(".pt", g).forEach(function (x) { x.classList.toggle("actif", +x.dataset.n === n); });
      $$("button", liste).forEach(function (x) { x.setAttribute("aria-pressed", +x.dataset.n === n ? "true" : "false"); });
    }
    J.plan.forEach(function (p) {
      var a = document.createElementNS(NS, "g");
      a.setAttribute("class", "pt"); a.setAttribute("tabindex", "0"); a.setAttribute("role", "button");
      a.setAttribute("aria-label", p.n + " : " + p.nom); a.dataset.n = p.n;
      a.innerHTML = '<circle class="halo" cx="' + p.x + '" cy="' + p.y + '" r="19"/><circle class="c" cx="' + p.x + '" cy="' + p.y + '" r="12"/><text x="' + p.x + '" y="' + (p.y + 4) + '">' + p.n + "</text>";
      a.addEventListener("click", function () { choisir(p.n); });
      a.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choisir(p.n); } });
      g.appendChild(a);
      var li = el("li"), b = el("button", { type: "button", "data-n": p.n, "aria-pressed": "false" }, p.n + ". " + p.nom);
      b.addEventListener("click", function () { choisir(p.n); });
      li.appendChild(b); liste.appendChild(li);
    });
    choisir(1);
  })();

  /* ————— Frise des onze déclarations ————— */
  (function () {
    var frise = $("#frise"), fiche = $("#decl"), filtres = $("#filtre-types");
    var actif = 0, filtre = null;
    function couleur(t) { return "var(--v-" + t + ")"; }
    function montrer(i) {
      actif = i; var d = J.declarations[i];
      $$("button", frise).forEach(function (b, k) { b.setAttribute("aria-selected", k === i ? "true" : "false"); });
      fiche.style.setProperty("--c", couleur(d.type));
      var h = '<header><div><p class="meta">' + (i + 1) + " / 11 · " + d.date + " · rapport " + d.pages + "</p><h3>" + d.titre + '</h3></div><span class="etiq ' + d.type + '"><span>' + J.types[d.type].nom + "</span></span></header>";
      h += "<dl><div><dt>Qui parle</dt><dd>" + d.qui + "</dd></div><div><dt>Ce que ça dit</dt><dd>" + d.dit + "</dd></div><div><dt>Ce qu’on a su ensuite</dt><dd>" + d.apres + "</dd></div></dl>";
      if (d.cit) {
        h += "<blockquote><p>" + d.cit.fr + "</p><footer>" + d.cit.de + "</footer>";
        if (d.cit.en) h += '<details class="vo"><summary>Texte original</summary><p>' + d.cit.en + "</p></details>";
        h += "</blockquote>";
      }
      h += '<p class="srcs">Pour vérifier : ' + lien(d.src.t, d.src.u) + "</p>";
      h += '<div class="nav"><button type="button" id="d-prec"' + (i === 0 ? " disabled" : "") + '>← Précédente</button><button type="button" id="d-suiv"' + (i === 10 ? " disabled" : "") + ">Suivante →</button></div>";
      fiche.innerHTML = h;
      $("#d-prec").addEventListener("click", function () { montrer(actif - 1); });
      $("#d-suiv").addEventListener("click", function () { montrer(actif + 1); });
    }
    J.declarations.forEach(function (d, i) {
      var b = el("button", { type: "button", role: "tab", "aria-selected": "false", style: "--c:" + couleur(d.type), title: J.types[d.type].nom }, '<span class="a">' + d.an + '</span><span class="t">' + (d.court || d.titre) + "</span>");
      b.addEventListener("click", function () { montrer(i); });
      frise.appendChild(b);
    });
    function appliquer() {
      $$("button", frise).forEach(function (b, k) { b.classList.toggle("eteint", !!filtre && J.declarations[k].type !== filtre); });
      $$("button", filtres).forEach(function (b) { b.setAttribute("aria-pressed", (b.dataset.t || null) === filtre ? "true" : "false"); });
    }
    var tout = el("button", { type: "button", "aria-pressed": "true" }, "Les onze");
    tout.addEventListener("click", function () { filtre = null; appliquer(); });
    filtres.appendChild(tout);
    Object.keys(J.types).forEach(function (t) {
      var n = J.declarations.filter(function (d) { return d.type === t; }).length;
      var b = el("button", { type: "button", "data-t": t, "aria-pressed": "false" }, '<span class="etiq ' + t + '" style="border:0;padding:0;background:transparent"><span>' + J.types[t].nom + " · " + n + "</span></span>");
      b.addEventListener("click", function () {
        filtre = filtre === t ? null : t; appliquer();
        if (filtre && J.declarations[actif].type !== filtre) montrer(J.declarations.map(function (d) { return d.type; }).indexOf(filtre));
      });
      filtres.appendChild(b);
    });
    frise.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" && actif < 10) { montrer(actif + 1); $$("button", frise)[actif].focus(); }
      if (e.key === "ArrowLeft" && actif > 0) { montrer(actif - 1); $$("button", frise)[actif].focus(); }
    });
    montrer(1);
  })();

  /* ————— Fiches des sept révélations ————— */
  (function () {
    var boite = $("#fiches");
    J.revelations.forEach(function (r, i) {
      var d = el("details", { class: "fiche", id: "r-" + r.id });
      if (i === 0) d.open = true;
      var h = '<summary><span class="no">' + r.n + '</span><span class="tt"><strong>' + r.titre + "</strong><span>" + r.phrase + '</span></span><span class="plus">Détail</span></summary><div class="corps">';
      h += '<ul class="faits">' + r.faits.map(function (f) { return '<li><span class="etiq ' + f[0] + '" title="' + J.preuves[f[0]] + '"><span>' + J.preuvesCourt[f[0]] + "</span></span><span>" + f[1] + "</span></li>"; }).join("") + "</ul>";
      if (r.cit) h += "<blockquote><p>" + r.cit.fr + "</p><footer>" + r.cit.de + "</footer></blockquote>";
      h += '<div class="deux"><div class="encadre nouveau"><span class="tete">Ce qui est nouveau</span><p>' + r.nouveau + '</p></div><div class="encadre limite"><span class="tete">Ce que ça ne prouve pas</span><p>' + r.limite + "</p></div></div>";
      h += '<div class="srcs"><ul><li>Rapport, ' + r.pages + "</li>" + r.srcs.map(function (s) { return "<li>" + lien(s[0], s[1]) + "</li>"; }).join("") + "</ul></div></div>";
      d.innerHTML = h; boite.appendChild(d);
    });
    function ouvrirDepuisAncre() {
      var c = location.hash && document.getElementById(location.hash.slice(1));
      if (c && c.tagName === "DETAILS") c.open = true;
    }
    window.addEventListener("hashchange", ouvrirDepuisAncre); ouvrirDepuisAncre();
  })();

  /* ————— Graphiques ————— */
  function barres(cible, data, couleurVar, unite) {
    var max = Math.max.apply(null, data.map(function (d) { return d.v; }));
    cible.innerHTML = data.map(function (d) {
      var l = Math.max(0.6, d.v / max * 100);
      return '<div class="l" title="' + esc(d.nom + " : " + d.txt + (unite ? " " + unite : "")) + '"><span class="nom">' + d.nom + (d.note ? '<br><span class="petit">' + d.note + "</span>" : "") +
        '</span><span class="piste"><span class="b' + (d.flou ? " flou" : "") + '" style="width:' + l.toFixed(1) + "%;--c:" + couleurVar + ';flex:0 0 auto;max-width:calc(100% - 9rem)"></span><span class="val">' + d.txt + "</span></span></div>";
    }).join("");
  }
  barres($("#g-scelles"), J.scelles, "var(--accent)");
  barres($("#g-vagues"), J.vagues, "var(--accent)", "documents");
  barres($("#g-temoins"), J.temoinsHsca, "var(--accent)", "témoins");

  (function () {
    var total = J.oswald.reduce(function (s, o) { return s + o.pages; }, 0);
    $("#pile").innerHTML = J.oswald.map(function (o) { return '<div style="--c:' + o.c + ";flex:" + o.pages + ' 1 0" title="' + esc(o.nom + " : " + o.pages + " pages") + '">' + o.pages + "</div>"; }).join("");
    $("#pile-leg").innerHTML = J.oswald.map(function (o) {
      return '<li><i style="--c:' + o.c + '"></i><span><strong>' + o.nom + "</strong> · " + o.pages + " pages" + (o.docs ? ", " + o.docs : "") + (o.note ? '<br><span class="petit">' + o.note + "</span>" : "") + "</span></li>";
    }).join("") + "<li><i style=\"--c:transparent\"></i><span><strong>Total : " + total + " pages</strong></span></li>";
    $("#parcours").innerHTML = J.parcours.map(function (p) {
      return '<li><span class="lieu">' + p[0] + '</span><span class="qd">' + p[1] + "</span><p>" + p[2] + '</p><span class="cia">CIA informée</span><p>' + p[3] + "</p></li>";
    }).join("");
    $("#recos").innerHTML = J.recos.map(function (r) { return '<li><span class="lieu" style="font-size:1rem">' + r[0] + "</span><p>" + r[1] + "</p></li>"; }).join("");
  })();

  /* courbe Gallup */
  (function () {
    var W = 760, H = 330, mg = { g: 44, d: 24, h: 46, b: 40 };
    var x0 = 1962, x1 = 2024, y0 = 0, y1 = 100;
    function X(a) { return mg.g + (a - x0) / (x1 - x0) * (W - mg.g - mg.d); }
    function Y(v) { return H - mg.b - (v - y0) / (y1 - y0) * (H - mg.h - mg.b); }
    var s = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Courbe : 52 % en 1963, 81 % en 1976 et 2001, 61 % en 2013, 65 % en 2023">';
    [0, 25, 50, 75, 100].forEach(function (v) {
      s += '<line x1="' + mg.g + '" x2="' + (W - mg.d) + '" y1="' + Y(v) + '" y2="' + Y(v) + '" stroke="var(--filet)" stroke-width="1"' + (v === 50 ? ' stroke-dasharray="4 4"' : "") + "/>";
      s += '<text class="faible" x="' + (mg.g - 8) + '" y="' + (Y(v) + 4) + '" text-anchor="end" font-size="12">' + v + " %</text>";
    });
    [1970, 1980, 1990, 2000, 2010, 2020].forEach(function (a) { s += '<text class="faible" x="' + X(a) + '" y="' + (H - mg.b + 20) + '" text-anchor="middle" font-size="12">' + a + "</text>"; });
    Object.keys(J.gallupNotes).forEach(function (a, i) {
      var haut = mg.h - 26 + (i % 2) * 13;
      s += '<line x1="' + X(+a) + '" x2="' + X(+a) + '" y1="' + (haut + 4) + '" y2="' + (H - mg.b) + '" stroke="var(--doux)" stroke-width="1" stroke-dasharray="2 4"/>';
      s += '<text class="faible" x="' + X(+a) + '" y="' + haut + '" text-anchor="' + (+a > 2010 ? "end" : "middle") + '" font-size="11">' + J.gallupNotes[a] + "</text>";
    });
    var pts = J.gallup.map(function (p) { return X(p[0]).toFixed(1) + "," + Y(p[1]).toFixed(1); }).join(" ");
    s += '<polyline points="' + pts + '" fill="none" stroke="var(--v-complot)" stroke-width="2.5" stroke-linejoin="round"/>';
    J.gallup.forEach(function (p, i) {
      var dessus = !(p[0] === 1966 || p[0] === 1983 || p[0] === 1993 || p[0] === 2003 || p[0] === 2013);
      s += '<circle cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="5" fill="var(--v-complot)" stroke="var(--papier)" stroke-width="2"><title>' + p[0] + " : " + p[1] + " %</title></circle>";
      s += '<text x="' + X(p[0]) + '" y="' + (Y(p[1]) + (dessus ? -11 : 20)) + '" text-anchor="middle" font-size="12" font-weight="700">' + p[1] + "</text>";
    });
    s += "</svg>";
    $("#g-gallup").innerHTML = s;
  })();

  /* ————— Ce qui manque ————— */
  (function () {
    var corps = $("#t-manques tbody"), filtres = $("#filtre-manques"), f = null;
    var noms = { ok: "Obtenu", mi: "En partie", non: "Manquant" };
    function rendre() {
      corps.innerHTML = J.manques.filter(function (m) { return !f || m[0] === f; }).map(function (m) {
        return '<tr><td><span class="statut ' + m[0] + '">' + (m[0] === "ok" ? "● " : m[0] === "mi" ? "◐ " : "○ ") + m[1] + "</span></td><td><strong>" + m[2] + "</strong></td><td>" + m[3] + '</td><td class="n" style="font-weight:400">' + m[4] + "</td></tr>";
      }).join("");
      $$("button", filtres).forEach(function (b) { b.setAttribute("aria-pressed", (b.dataset.f || null) === f ? "true" : "false"); });
    }
    [[null, "Tout"], ["ok", noms.ok], ["mi", noms.mi], ["non", noms.non]].forEach(function (c) {
      var n = c[0] ? J.manques.filter(function (m) { return m[0] === c[0]; }).length : J.manques.length;
      var b = el("button", { type: "button", "data-f": c[0] }, c[1] + " · " + n);
      b.addEventListener("click", function () { f = c[0]; rendre(); });
      filtres.appendChild(b);
    });
    rendre();
  })();

  /* ————— Vidéos ————— */
  (function () {
    var boite = $("#liste-videos"), filtres = $("#filtre-videos"), cat = null;
    var cadre = (function () { try { return window.self !== window.top; } catch (e) { return true; } })();
    function url(v, t) { return "https://www.youtube.com/watch?v=" + v.id + (t ? "&t=" + t + "s" : ""); }
    function jouer(carte, v, t) {
      if (cadre) { return false; }
      var ecran = $(".ecran", carte);
      ecran.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + v.id + "?autoplay=1&rel=0" + (t ? "&start=" + t : "") + '" title="' + esc(v.titre) + '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
      return true;
    }
    function rendre() {
      boite.innerHTML = "";
      J.videos.filter(function (v) { return !cat || v.cat === cat; }).forEach(function (v) {
        var carte = el("article", { class: "video" });
        var h = '<div class="ecran">' + (cadre
          ? '<a href="' + url(v) + '" rel="noopener" style="display:grid;justify-items:center;gap:.5rem;color:inherit;text-decoration:none;padding:1rem"><span class="jouer"></span><span class="chaine">' + v.chaine + " · " + v.duree + "</span></a>"
          : '<button type="button" aria-label="Lire la vidéo : ' + esc(v.titre) + '"><span class="jouer"></span><span class="chaine">' + v.chaine + " · " + v.duree + "</span></button>") + "</div>";
        h += '<div class="txt"><h4>' + v.titre + "</h4><p>" + v.desc + "</p>";
        if (v.codes) h += '<div class="codes" aria-label="Repères">' + v.codes.map(function (c) {
          return cadre ? '<a href="' + url(v, c[0]) + '" rel="noopener">' + c[1] + "</a>" : '<button type="button" data-t="' + c[0] + '">' + c[1] + "</button>";
        }).join("") + "</div>";
        h += '<div class="bas"><span class="petit">' + v.cat + '</span><a href="' + url(v) + '" rel="noopener">Ouvrir sur YouTube</a></div></div>';
        carte.innerHTML = h;
        var b = $(".ecran button", carte);
        if (b) b.addEventListener("click", function () { jouer(carte, v, 0); });
        $$(".codes button", carte).forEach(function (c) { c.addEventListener("click", function () { jouer(carte, v, +c.dataset.t); }); });
        boite.appendChild(carte);
      });
      $$("button", filtres).forEach(function (b) { b.setAttribute("aria-pressed", (b.dataset.c || null) === cat ? "true" : "false"); });
    }
    var cats = []; J.videos.forEach(function (v) { if (cats.indexOf(v.cat) < 0) cats.push(v.cat); });
    [null].concat(cats).forEach(function (c) {
      var n = c ? J.videos.filter(function (v) { return v.cat === c; }).length : J.videos.length;
      var b = el("button", { type: "button", "data-c": c }, (c || "Toutes") + " · " + n);
      b.addEventListener("click", function () { cat = c; rendre(); });
      filtres.appendChild(b);
    });
    rendre();
  })();

  /* ————— Qui est qui ————— */
  (function () {
    var boite = $("#liste-gens"), filtres = $("#filtre-gens"), champ = $("#cherche-gens"), groupe = null;
    function initiales(n) { return n.replace(/^Dr /, "").split(/[\s-]+/).map(function (m) { return m[0]; }).join("").slice(0, 2).toUpperCase(); }
    function rendre() {
      var q = sansAccent(champ.value.trim());
      var res = J.gens.filter(function (g) { return (!groupe || g[2] === groupe) && (!q || sansAccent(g[0] + " " + g[1] + " " + g[3]).indexOf(q) >= 0); });
      boite.innerHTML = res.length ? res.map(function (g) {
        return '<article class="gen">' + (g[4] ? '<img src="assets/img/' + g[4] + '" alt="" loading="lazy" width="58" height="70">' : '<span class="ini" aria-hidden="true">' + initiales(g[0]) + "</span>") +
          "<div><strong>" + g[0] + '</strong><span class="role">' + g[1] + "</span><p>" + g[3] + "</p></div></article>";
      }).join("") : '<p class="vide">Aucun nom ne correspond.</p>';
      $$("button", filtres).forEach(function (b) { b.setAttribute("aria-pressed", (b.dataset.g || null) === groupe ? "true" : "false"); });
    }
    [null].concat(J.groupes).forEach(function (g) {
      var b = el("button", { type: "button", "data-g": g }, g || "Tous");
      b.addEventListener("click", function () { groupe = g; rendre(); });
      filtres.insertBefore(b, champ);
    });
    champ.addEventListener("input", rendre);
    rendre();
  })();

  /* ————— Lexique et bulles de définition ————— */
  var bulle = $("#bulle");
  function cacherBulle() { bulle.hidden = true; }
  (function () {
    var liste = $("#liste-lex"), champ = $("#cherche-lex");
    function rendre() {
      var q = sansAccent(champ.value.trim());
      var res = J.lexique.filter(function (l) { return !q || sansAccent(l.join(" ")).indexOf(q) >= 0; });
      liste.innerHTML = res.length ? res.map(function (l) {
        return "<div><dt>" + l[0] + (l[1] ? "<small>" + l[1] + "</small>" : "") + "</dt><dd>" + l[2] + "</dd></div>";
      }).join("") : '<p class="vide">Aucun terme ne correspond.</p>';
    }
    champ.addEventListener("input", rendre); rendre();

    /* souligne, dans le texte, la première occurrence de chaque terme par pièce */
    var termes = J.lexique.filter(function (l) { return /^[A-Z0-9/ ]{3,}$/.test(l[0]) || ["Dictabelt", "Parkland", "Bethesda", "Secret Service"].indexOf(l[0]) >= 0; })
      .sort(function (a, b) { return b[0].length - a[0].length; });
    var motif = new RegExp("(^|[^\\wÀ-ÿ/])(" + termes.map(function (t) { return t[0].replace(/[/]/g, "\\/"); }).join("|") + ")(?![\\wÀ-ÿ/])");
    var defs = {}; termes.forEach(function (t) { defs[t[0]] = t; });
    pieces.forEach(function (piece) {
      if (piece.id === "lexique" || piece.id === "sources") return;
      var vus = {};
      var tw = document.createTreeWalker(piece, NodeFilter.SHOW_TEXT, {
        acceptNode: function (n) {
          var p = n.parentNode;
          while (p && p !== piece) {
            if (/^(A|BUTTON|H1|H2|H3|H4|SUMMARY|SVG|svg|text|TH|DT|SCRIPT|INPUT)$/.test(p.nodeName) || (p.classList && (p.classList.contains("terme") || p.classList.contains("cote") || p.classList.contains("credit") || p.classList.contains("frise") || p.classList.contains("gen")))) return NodeFilter.FILTER_REJECT;
            p = p.parentNode;
          }
          return NodeFilter.FILTER_ACCEPT;
        }
      });
      var noeuds = []; while (tw.nextNode()) noeuds.push(tw.currentNode);
      noeuds.forEach(function (n) {
        var m = motif.exec(n.nodeValue);
        if (!m || vus[m[2]]) return;
        vus[m[2]] = true;
        var debut = m.index + m[1].length;
        var apres = n.splitText(debut); apres.nodeValue = apres.nodeValue.slice(m[2].length);
        var b = el("button", { type: "button", class: "terme", "data-terme": m[2] }, m[2]);
        n.parentNode.insertBefore(b, apres);
      });
    });
    document.addEventListener("click", function (e) {
      var t = e.target.closest && e.target.closest(".terme");
      if (!t) { if (!bulle.contains(e.target)) cacherBulle(); return; }
      var d = defs[t.dataset.terme]; if (!d) return;
      bulle.innerHTML = "<b>" + d[0] + (d[1] ? " · " + d[1] : "") + "</b>" + d[2];
      bulle.hidden = false;
      var r = t.getBoundingClientRect(), lw = bulle.offsetWidth;
      var gauche = Math.max(8, Math.min(window.innerWidth - lw - 8, r.left + r.width / 2 - lw / 2));
      bulle.style.left = (gauche + window.pageXOffset) + "px";
      bulle.style.top = (r.bottom + window.pageYOffset + 8) + "px";
      e.stopPropagation();
    });
    window.addEventListener("scroll", cacherBulle, { passive: true });
  })();

  /* ————— Livres, sources, crédits ————— */
  $("#livres").innerHTML = J.livres.map(function (l) {
    return '<li><span class="an">' + l[0] + '</span><span class="ti">' + l[1] + "<small>" + l[2] + '</small></span><span class="etiq ' + l[3] + '"><span>' + l[4] + "</span></span></li>";
  }).join("");
  $("#liste-sources").innerHTML = J.sources.map(function (g) {
    return "<div><h4>" + g.titre + "</h4><ul>" + g.items.map(function (s) {
      return s[2] === "local" ? '<li data-local="1">' + s[0] + ' <a href="' + s[1] + '" hidden>Ouvrir le PDF</a></li>' : "<li>" + lien(s[0], s[1]) + "</li>";
    }).join("") + "</ul></div>";
  }).join("");
  $("#t-credits tbody").innerHTML = J.credits.map(function (c) { return "<tr><td>" + c[0] + "</td><td>" + c[1] + "</td></tr>"; }).join("");

  /* le PDF d'origine n'est proposé que s'il est bien servi à côté de la page */
  if (window.fetch) {
    fetch("rapport-source.pdf", { method: "HEAD" }).then(function (r) {
      var type = r.headers.get("content-type") || "";
      if (!r.ok || type.indexOf("pdf") < 0) return;
      $("#lien-pdf").hidden = false;
      $$('[data-local] a').forEach(function (a) { a.hidden = false; });
    }).catch(function () {});
  }

  surDefilement();
})();
