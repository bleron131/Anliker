/* Demo-Entwurf von Bleron Mustafa, nicht die offizielle Website */
/* Häller Schreiner AG: Fotostreifen mit Filter, Lupe, Verzeichnis, Lesefortschritt */
window.__seite = function (h) {
  "use strict";
  var ruhig = h.ruhig.matches;

  /* Lesefortschritt als rote Linie oben */
  var balken = document.querySelector(".fortschritt span");
  if (balken) {
    var geplant = false;
    var setzen = function () {
      geplant = false;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var wert = max > 0 ? Math.min(1, window.pageYOffset / max) : 0;
      balken.style.transform = "scaleX(" + wert.toFixed(4) + ")";
    };
    window.addEventListener("scroll", function () { if (!geplant) { geplant = true; window.requestAnimationFrame(setzen); } }, { passive: true });
    window.addEventListener("resize", setzen);
    setzen();
  }

  /* Fotostreifen: läuft durch, lässt sich filtern und anhalten */
  var streifen = document.querySelector(".streifen");
  var liste = streifen && streifen.querySelector(".streifen__liste");
  var pauseKnopf = document.querySelector(".streifen__knopf");
  var filter = document.querySelector(".filter");
  var originale = liste ? h.alle("li", liste) : [];
  originale.forEach(function (li, i) { li.setAttribute("data-i", String(i)); });
  var aktuell = "alle";

  var luecke = function () {
    if (!liste) return;
    streifen.style.setProperty("--streifen-luecke", (parseFloat(window.getComputedStyle(liste).columnGap) || 0) + "px");
  };

  var aufbauen = function (kat) {
    if (!liste) return;
    aktuell = kat;
    h.alle("li[data-kopie]", liste).forEach(function (k) { k.remove(); });
    var sichtbar = originale.filter(function (li) {
      var passt = kat === "alle" || li.getAttribute("data-kat") === kat;
      li.hidden = !passt;
      return passt;
    });
    var laufen = !ruhig && sichtbar.length >= 6;
    if (laufen) {
      sichtbar.forEach(function (li) {
        var kopie = li.cloneNode(true);
        kopie.setAttribute("data-kopie", "");
        kopie.setAttribute("aria-hidden", "true");
        var a = kopie.querySelector("a");
        if (a) a.setAttribute("tabindex", "-1");
        var bild = kopie.querySelector("img");
        if (bild) bild.alt = "";
        liste.appendChild(kopie);
      });
      streifen.style.setProperty("--streifen-dauer", (sichtbar.length * 5.5) + "s");
      liste.removeAttribute("tabindex");
      liste.setAttribute("aria-label", "Fotos unserer Arbeiten, laufen automatisch durch");
      luecke();
      streifen.classList.add("streifen--laeuft");
    } else {
      streifen.classList.remove("streifen--laeuft");
      liste.setAttribute("tabindex", "0");
      liste.setAttribute("aria-label", "Fotos unserer Arbeiten, seitlich scrollen");
      liste.scrollLeft = 0;
    }
    if (pauseKnopf) pauseKnopf.hidden = !laufen;
  };

  if (liste) {
    window.addEventListener("resize", luecke);
    if (filter) {
      filter.hidden = false;
      filter.addEventListener("click", function (e) {
        var b = e.target.closest("button[data-filter]");
        if (!b) return;
        h.alle("button", filter).forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        aufbauen(b.getAttribute("data-filter"));
      });
    }
    if (pauseKnopf) {
      pauseKnopf.addEventListener("click", function () {
        var pause = streifen.classList.toggle("streifen--pause");
        pauseKnopf.setAttribute("aria-pressed", pause ? "true" : "false");
        pauseKnopf.textContent = pause ? "Weiterlaufen" : "Anhalten";
      });
    }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (e) {
        liste.style.animationPlayState = e[0].isIntersecting ? "" : "paused";
      }).observe(streifen);
    }
    aufbauen("alle");
  }

  /* Verzeichnis: Vorschau wechseln, Filter setzen */
  var vorschau = document.querySelector("[data-vorschau]");
  h.alle(".verzeichnis a").forEach(function (a) {
    var zeigen = function () {
      h.alle(".verzeichnis a").forEach(function (x) { x.classList.toggle("ist-aktiv", x === a); });
      var neu = a.getAttribute("data-bild");
      if (!vorschau || !neu || vorschau.getAttribute("src") === neu) return;
      vorschau.classList.add("ist-wechsel");
      window.setTimeout(function () {
        vorschau.setAttribute("src", neu);
        vorschau.classList.remove("ist-wechsel");
      }, ruhig ? 0 : 200);
    };
    a.addEventListener("mouseenter", zeigen);
    a.addEventListener("focus", zeigen);
    a.addEventListener("click", function () {
      var kat = a.getAttribute("data-zeige-filter");
      if (!kat || !filter) return;
      var knopf = filter.querySelector("[data-filter='" + kat + "']");
      if (knopf) knopf.click();
    });
  });

  /* Lupe: Foto gross ansehen, mit Pfeiltasten blättern */
  var lupe = document.querySelector(".lupe");
  if (lupe && typeof lupe.showModal === "function" && liste) {
    var bild = lupe.querySelector("[data-lupe-bild]");
    var text = lupe.querySelector("[data-lupe-text]");
    var zahl = lupe.querySelector("[data-lupe-zahl]");
    var reihe = [], pos = 0, ausloeser = null;
    var zeigenNr = function (n) {
      pos = (n + reihe.length) % reihe.length;
      var a = reihe[pos].querySelector("a");
      var klein = reihe[pos].querySelector("img");
      bild.src = a.getAttribute("href");
      bild.alt = klein.alt;
      text.textContent = klein.alt;
      zahl.textContent = (pos + 1) + " / " + reihe.length;
    };
    liste.addEventListener("click", function (e) {
      var a = e.target.closest("a[data-lupe]");
      if (!a) return;
      e.preventDefault();
      var li = a.closest("li");
      var nr = li.getAttribute("data-i");
      reihe = originale.filter(function (x) { return !x.hidden; });
      var start = 0;
      reihe.forEach(function (x, i) { if (x.getAttribute("data-i") === nr) start = i; });
      ausloeser = li.hasAttribute("data-kopie") ? originale[parseInt(nr, 10)].querySelector("a") : a;
      zeigenNr(start);
      lupe.showModal();
      lupe.querySelector("[data-lupe-zu]").focus();
    });
    lupe.querySelector("[data-lupe-vor]").addEventListener("click", function () { zeigenNr(pos + 1); });
    lupe.querySelector("[data-lupe-zurueck]").addEventListener("click", function () { zeigenNr(pos - 1); });
    lupe.querySelector("[data-lupe-zu]").addEventListener("click", function () { lupe.close(); });
    lupe.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); zeigenNr(pos + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); zeigenNr(pos - 1); }
    });
    lupe.addEventListener("click", function (e) { if (e.target === lupe) lupe.close(); });
    lupe.addEventListener("close", function () {
      if (ausloeser && aktuell !== "alle") ausloeser.focus();
      else if (ausloeser && !streifen.classList.contains("streifen--laeuft")) ausloeser.focus();
    });
  }
};
/* Demo-Entwurf von Bleron Mustafa, nicht die offizielle Website */
/* Eigenes JavaScript ohne Bibliotheken. Alle Inhalte sind auch ohne JavaScript sichtbar. */
(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js");
  var ruhig = window.matchMedia("(prefers-reduced-motion: reduce)");

  function bereit(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
    else fn();
  }
  function alle(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  bereit(function () {
    var kopf = document.querySelector(".kopf");
    var hero = document.querySelector(".hero");

    /* Hero: Einstieg erst, wenn das Bild da ist */
    if (hero) {
      var bild = hero.querySelector("img");
      var los = function () { window.requestAnimationFrame(function () { hero.classList.add("ist-da"); }); };
      if (bild && !bild.complete) {
        bild.addEventListener("load", los, { once: true });
        bild.addEventListener("error", los, { once: true });
        window.setTimeout(los, 1400);
      } else { los(); }
    }

    /* Kopfzeile: über dem Hero transparent, danach mit Fläche */
    if (kopf) {
      var geplant = false;
      var pruefen = function () {
        geplant = false;
        var grenze = hero ? Math.max(40, hero.offsetHeight - kopf.offsetHeight - 10) : -1;
        kopf.classList.toggle("ist-fest", window.pageYOffset > grenze);
        kopf.classList.toggle("ist-gescrollt", window.pageYOffset > 8);
        document.body.classList.toggle("nach-hero", window.pageYOffset > grenze);
      };
      window.addEventListener("scroll", function () {
        if (!geplant) { geplant = true; window.requestAnimationFrame(pruefen); }
      }, { passive: true });
      window.addEventListener("resize", pruefen);
      pruefen();
    }

    /* Handy-Menü */
    var knopf = document.querySelector(".menu-knopf");
    var menu = document.getElementById("menu");
    if (knopf && menu) {
      var text = knopf.querySelector(".menu-knopf__text");
      var offen = function () { return knopf.getAttribute("aria-expanded") === "true"; };
      var zu = function (fokus) {
        knopf.setAttribute("aria-expanded", "false");
        menu.classList.remove("ist-offen");
        document.body.classList.remove("menu-offen");
        if (text) text.textContent = "Menü";
        window.setTimeout(function () { if (!offen()) menu.hidden = true; }, 380);
        if (fokus !== false) knopf.focus();
      };
      var auf = function () {
        menu.hidden = false;
        window.requestAnimationFrame(function () { menu.classList.add("ist-offen"); });
        knopf.setAttribute("aria-expanded", "true");
        document.body.classList.add("menu-offen");
        if (text) text.textContent = "Schliessen";
        var erster = menu.querySelector("a[href]");
        if (erster) window.setTimeout(function () { erster.focus(); }, 60);
      };
      knopf.addEventListener("click", function () { if (offen()) zu(); else auf(); });
      menu.addEventListener("click", function (e) { if (e.target.closest("a")) zu(false); });
      document.addEventListener("keydown", function (e) {
        if (!offen()) return;
        if (e.key === "Escape") { e.preventDefault(); zu(); return; }
        if (e.key === "Tab") {
          var f = [knopf].concat(alle("a[href], button", menu));
          var i = f.indexOf(document.activeElement);
          if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
          else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
        }
      });
      window.matchMedia("(min-width: 62em)").addEventListener("change", function (m) { if (m.matches && offen()) zu(false); });
    }

    /* Einblenden beim Scrollen (nur transform und opacity) */
    var teile = alle("[data-zeige]");
    if ("IntersectionObserver" in window && !ruhig.matches && teile.length) {
      root.classList.add("zeige-bereit");
      var io = new IntersectionObserver(function (eintraege) {
        eintraege.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add("ist-sichtbar"); io.unobserve(e.target); }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
      teile.forEach(function (t) { io.observe(t); });
    } else {
      teile.forEach(function (t) { t.classList.add("ist-sichtbar"); });
    }

    /* Aktiver Abschnitt in der Navigation */
    var navLinks = alle(".nav a[href^='#']");
    if ("IntersectionObserver" in window && navLinks.length) {
      var karte = {};
      navLinks.forEach(function (a) { var z = document.getElementById(a.getAttribute("href").slice(1)); if (z) karte[z.id] = a; });
      var nio = new IntersectionObserver(function (eintraege) {
        eintraege.forEach(function (e) {
          if (e.isIntersecting && karte[e.target.id]) {
            navLinks.forEach(function (a) { a.removeAttribute("aria-current"); });
            karte[e.target.id].setAttribute("aria-current", "true");
          }
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      Object.keys(karte).forEach(function (id) { nio.observe(document.getElementById(id)); });
      window.addEventListener("scroll", function () {
        if (window.pageYOffset < window.innerHeight * 0.5) navLinks.forEach(function (a) { a.removeAttribute("aria-current"); });
      }, { passive: true });
    }

    /* Öffnungszeiten: «jetzt offen» nach Schweizer Zeit.
       data-zeiten='{"1":[["07:30","12:00"],["13:30","18:00"]], ...}'  (0 = Sonntag) */
    alle("[data-zeiten]").forEach(function (el) {
      var plan;
      try { plan = JSON.parse(el.getAttribute("data-zeiten")); } catch (e) { return; }
      var ausgabe = el.querySelector("[data-status]");
      var tagZeile = function (tag) { return el.querySelector("[data-tag='" + tag + "']"); };
      var jetztCH = function () {
        var teile = new Intl.DateTimeFormat("de-CH", { timeZone: "Europe/Zurich", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
        var w = {}, i;
        for (i = 0; i < teile.length; i++) w[teile[i].type] = teile[i].value;
        var tage = { "So": 0, "Mo": 1, "Di": 2, "Mi": 3, "Do": 4, "Fr": 5, "Sa": 6 };
        var kurz = (w.weekday || "").replace(".", "").slice(0, 2);
        return { tag: tage[kurz], min: parseInt(w.hour, 10) % 24 * 60 + parseInt(w.minute, 10) };
      };
      var inMin = function (s) { var p = s.split(":"); return parseInt(p[0], 10) * 60 + parseInt(p[1], 10); };
      var aktualisieren = function () {
        var j = jetztCH();
        alle("[data-tag]", el).forEach(function (z) { z.classList.remove("ist-heute"); });
        var heute = tagZeile(j.tag);
        if (heute) heute.classList.add("ist-heute");
        if (!ausgabe) return;
        var fenster = plan[String(j.tag)] || [];
        var offenBis = null, naechste = null;
        fenster.forEach(function (f) {
          var a = inMin(f[0]), b = inMin(f[1]);
          if (j.min >= a && j.min < b) offenBis = f[1];
          else if (j.min < a && naechste === null) naechste = f[0];
        });
        if (offenBis) { ausgabe.textContent = "Jetzt geöffnet, bis " + offenBis + " Uhr"; el.classList.add("ist-offen"); }
        else { ausgabe.textContent = naechste ? "Jetzt geschlossen, heute wieder ab " + naechste + " Uhr" : "Jetzt geschlossen"; el.classList.remove("ist-offen"); }
      };
      aktualisieren();
      window.setInterval(aktualisieren, 60000);
    });

    /* Anfrage-Formular: prüft die Eingaben und öffnet eine fertige E-Mail.
       Es werden keine Daten an einen Server geschickt. */
    alle("form[data-mailto]").forEach(function (form) {
      var meldung = form.querySelector("[data-meldung]");
      var zeigen = function (t, gut) {
        if (!meldung) return;
        meldung.textContent = t;
        meldung.classList.toggle("ist-gut", !!gut);
      };
      form.setAttribute("novalidate", "");
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var falle = form.querySelector("[data-falle]");
        if (falle && falle.value) { form.reset(); zeigen("Danke.", true); return; }
        var fehler = null;
        alle("input, textarea, select", form).forEach(function (f) {
          if (f.hasAttribute("data-falle")) return;
          var feldFehler = "";
          var wert = (f.value || "").trim();
          if (f.type === "checkbox") { if (f.required && !f.checked) feldFehler = "Bitte bestätigen."; }
          else if (f.required && !wert) feldFehler = "Bitte ausfüllen.";
          else if (wert && f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(wert)) feldFehler = "Bitte eine gültige E-Mail-Adresse eingeben.";
          else if (wert && f.type === "tel" && !/^[+0-9 ()\/-]{7,20}$/.test(wert)) feldFehler = "Bitte eine gültige Telefonnummer eingeben.";
          else if (f.maxLength > 0 && wert.length > f.maxLength) feldFehler = "Text ist zu lang.";
          var hinweis = document.getElementById(f.id + "-fehler");
          if (hinweis) hinweis.textContent = feldFehler;
          f.setAttribute("aria-invalid", feldFehler ? "true" : "false");
          if (feldFehler && !fehler) fehler = f;
        });
        if (fehler) { zeigen("Bitte die markierten Felder prüfen."); fehler.focus(); return; }
        var zeilen = [];
        alle("[data-mail-feld]", form).forEach(function (f) {
          var w = (f.value || "").trim();
          if (w) zeilen.push(f.getAttribute("data-mail-feld") + ": " + w);
        });
        var betreff = form.getAttribute("data-betreff") || "Anfrage über die Website";
        var link = "mailto:" + form.getAttribute("data-mailto") + "?subject=" + encodeURIComponent(betreff) + "&body=" + encodeURIComponent(zeilen.join("\n") + "\n");
        zeigen("Ihr E-Mail-Programm öffnet sich mit der fertigen Nachricht. Bitte dort auf «Senden» klicken.", true);
        window.location.href = link;
      });
    });

    /* Jahr im Fuss */
    alle("[data-jahr]").forEach(function (el) { el.textContent = String(new Date().getFullYear()); });

    if (typeof window.__seite === "function") window.__seite({ ruhig: ruhig, alle: alle });
  });
})();
