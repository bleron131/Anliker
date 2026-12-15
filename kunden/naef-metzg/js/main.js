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
        var text = typeof form.__mailText === "function" ? form.__mailText() : zeilen.join("\n") + "\n";
        var link = "mailto:" + form.getAttribute("data-mailto") + "?subject=" + encodeURIComponent(betreff) + "&body=" + encodeURIComponent(text);
        zeigen("Ihr E-Mail-Programm öffnet sich mit der fertigen Nachricht. Bitte dort auf «Senden» klicken.", true);
        window.location.href = link;
      });
    });

    /* Jahr im Fuss */
    alle("[data-jahr]").forEach(function (el) { el.textContent = String(new Date().getFullYear()); });

    if (typeof window.__seite === "function") window.__seite({ ruhig: ruhig, alle: alle });
  });
})();

/* NÄF-metzg: Der Stempel dreht nur, solange er sichtbar ist */
window.__seite = function (h) {
  shop(h);
  if (h.ruhig.matches || !("IntersectionObserver" in window)) return;
  h.alle(".stempel svg").forEach(function (s) {
    new IntersectionObserver(function (e) { s.style.animationPlayState = e[0].isIntersecting ? "running" : "paused"; }).observe(s);
  });
};

/* Online-Shop: Mengen, Auswahl, Richtwert und Prüfung vor dem Senden */
function shop(h) {
  var form = document.querySelector("form[data-shop]");
  if (!form) return;
  var artikel = h.alle("[data-artikel]", form);
  var wunsch = document.getElementById("b-wunsch");
  var feld = document.getElementById("b-liste");
  var liste = document.querySelector("[data-korb-liste]");
  var leer = document.querySelector("[data-korb-leer]");
  var summeZeile = document.querySelector("[data-korb-summe-zeile]");
  var summe = document.querySelector("[data-korb-summe]");
  var leiste = document.querySelector("[data-korb-leiste]");
  var chf = function (x) { return "CHF " + x.toFixed(2); };

  var menge = function (a) {
    var i = a.querySelector("[data-menge]");
    var v = parseInt(i.value, 10);
    return isNaN(v) || v < 0 ? 0 : v;
  };
  var setzen = function (a, v) {
    var i = a.querySelector("[data-menge]");
    var max = parseInt(i.max, 10) || 9999;
    i.value = String(Math.max(0, Math.min(max, v)));
    aktualisieren();
  };

  var aktualisieren = function () {
    var zeilen = [];
    var total = 0;
    var anzahl = 0;
    while (liste.firstChild) liste.removeChild(liste.firstChild);
    artikel.forEach(function (a) {
      var m = menge(a);
      a.classList.toggle("ist-gewaehlt", m > 0);
      if (!m) return;
      var kg = a.getAttribute("data-einheit") === "kg";
      var preis = parseFloat(a.getAttribute("data-preis"));
      var betrag = kg ? preis * m / 1000 : preis * m;
      var text = (kg ? m + " g " : m + " Stk. ") + a.getAttribute("data-name");
      total += betrag;
      anzahl += 1;
      zeilen.push(text + " (ca. " + chf(betrag) + ")");
      var li = document.createElement("li");
      var name = document.createElement("span");
      name.textContent = text;
      var wert = document.createElement("span");
      wert.textContent = chf(betrag);
      li.appendChild(name);
      li.appendChild(wert);
      liste.appendChild(li);
    });
    var hatWunsch = wunsch ? wunsch.value.trim().replace(/\s*\n\s*/g, ", ") : "";
    if (hatWunsch) {
      anzahl += 1;
      zeilen.push("Diverses Fleisch: " + hatWunsch + " (nach Gewicht)");
      var li = document.createElement("li");
      var name = document.createElement("span");
      name.textContent = "Diverses Fleisch: " + hatWunsch;
      var wert = document.createElement("span");
      wert.textContent = "nach Gewicht";
      li.appendChild(name);
      li.appendChild(wert);
      liste.appendChild(li);
    }
    if (total > 0) zeilen.push("Richtwert total: ca. " + chf(total) + (hatWunsch ? ", ohne Diverses Fleisch" : ""));
    feld.value = zeilen.length ? "\n" + zeilen.join("\n") : "";
    leer.hidden = anzahl > 0;
    summeZeile.hidden = total === 0;
    summe.textContent = chf(total);
    if (anzahl) document.getElementById("b-liste-fehler").textContent = "";
    if (leiste) {
      leiste.classList.toggle("ist-aktiv", anzahl > 0);
      leiste.querySelector("[data-korb-zahl]").textContent = String(anzahl);
      leiste.querySelector("[data-korb-wort]").textContent = anzahl === 1 ? "Position" : "Positionen";
      leiste.querySelector("[data-korb-summe-kurz]").textContent = total > 0 ? "ca. " + chf(total) : "nach Gewicht";
    }
  };

  artikel.forEach(function (a) {
    var i = a.querySelector("[data-menge]");
    var schritt = parseInt(i.step, 10) || 1;
    a.querySelector("[data-plus]").addEventListener("click", function () { setzen(a, menge(a) + schritt); });
    a.querySelector("[data-minus]").addEventListener("click", function () { setzen(a, menge(a) - schritt); });
    i.addEventListener("input", aktualisieren);
    i.addEventListener("change", function () {
      var v = menge(a);
      setzen(a, Math.round(v / schritt) * schritt);
    });
  });
  if (wunsch) wunsch.addEventListener("input", aktualisieren);

  /* Abholtag: frühestens morgen */
  var tag = document.getElementById("b-tag");
  var ort = document.getElementById("b-ort");
  var morgen = new Date();
  morgen.setDate(morgen.getDate() + 1);
  var zwei = function (n) { return (n < 10 ? "0" : "") + n; };
  tag.min = morgen.getFullYear() + "-" + zwei(morgen.getMonth() + 1) + "-" + zwei(morgen.getDate());

  var tagText = document.getElementById("b-tag-text");
  var tage = ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"];
  var tagSetzen = function () {
    if (!tag.value) { tagText.value = ""; return; }
    var p = tag.value.split("-");
    var d = new Date(parseInt(p[0], 10), parseInt(p[1], 10) - 1, parseInt(p[2], 10));
    tagText.value = tage[d.getDay()] + ", " + p[2] + "." + p[1] + "." + p[0];
  };
  tag.addEventListener("input", tagSetzen);
  tag.addEventListener("change", tagSetzen);

  /* Leiste ausblenden, solange der Bestellteil sichtbar ist */
  var bestellen = document.getElementById("bestellen");
  if (leiste && bestellen && "IntersectionObserver" in window) {
    new IntersectionObserver(function (e) { leiste.classList.toggle("ist-versteckt", e[0].isIntersecting); }, { threshold: 0.15 }).observe(bestellen);
  }

  var tagFehler = function () {
    if (!tag.value) return "";
    var p = tag.value.split("-");
    var d = new Date(parseInt(p[0], 10), parseInt(p[1], 10) - 1, parseInt(p[2], 10));
    if (tag.value < tag.min) return "Bitte frühestens morgen wählen.";
    if (d.getDay() === 0) return "Am Sonntag ist keine Abholung möglich.";
    if (d.getDay() === 3 && ort.value.indexOf("Mosnang") === 0) return "In Mosnang ist am Mittwoch geschlossen. Bitte einen anderen Tag oder Wil wählen.";
    return "";
  };

  /* Läuft vor der allgemeinen Formularprüfung */
  form.addEventListener("submit", function (e) {
    tagSetzen();
    if (form.querySelector("[data-falle]").value) return;
    var tf = tagFehler();
    var leerFehler = feld.value ? "" : "Bitte mindestens ein Produkt wählen.";
    document.getElementById("b-tag-fehler").textContent = tf;
    tag.setAttribute("aria-invalid", tf ? "true" : "false");
    document.getElementById("b-liste-fehler").textContent = leerFehler;
    if (tf || leerFehler) {
      e.preventDefault();
      e.stopImmediatePropagation();
      var meldung = form.querySelector("[data-meldung]");
      meldung.textContent = "Bitte die markierten Angaben prüfen.";
      meldung.classList.remove("ist-gut");
      if (tf) tag.focus();
      else document.getElementById("fleisch").scrollIntoView({ behavior: h.ruhig.matches ? "auto" : "smooth" });
    }
  }, true);

  /* Übersichtliche Bestell-Mail mit Abschnitten */
  var wert = function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ""; };
  form.__mailText = function () {
    var z = [];
    var name = wert("b-name");
    z.push("Guten Tag", "", "ich möchte gerne folgende Bestellung aufgeben.", "");
    z.push("ABHOLUNG");
    z.push("Ort: " + (ort.value ? ort.options[ort.selectedIndex].text : ""));
    z.push("Tag: " + tagText.value);
    var menu = document.getElementById("b-menu").value;
    var ausf = document.getElementById("b-ausf").value;
    var pers = wert("b-pers");
    var zusatz = [];
    if (ausf) zusatz.push("Ausführung: " + ausf);
    if (pers) zusatz.push(pers + (pers === "1" ? " Person" : " Personen"));
    z.push("Bestellung für: " + (menu || "Allgemeines Sortiment") + (zusatz.length ? " (" + zusatz.join(", ") + ")" : ""));
    var gruppen = [["fleisch", "FLEISCH"], ["saucen", "SAUCEN (je 150 g)"], ["teig", "TEIGARTIKEL"]];
    var total = 0;
    gruppen.forEach(function (g) {
      var teil = [];
      artikel.forEach(function (a) {
        var m = menge(a);
        if (!m || !a.closest("#" + g[0])) return;
        var kg = a.getAttribute("data-einheit") === "kg";
        var preis = parseFloat(a.getAttribute("data-preis"));
        var betrag = kg ? preis * m / 1000 : preis * m;
        total += betrag;
        var n = a.getAttribute("data-name").replace(/^Sauce /, "");
        teil.push("- " + (kg ? m + " g " : m + " × ") + n + " – ca. " + chf(betrag));
      });
      if (g[0] === "fleisch") {
        var w = wunsch ? wunsch.value.trim().replace(/\s*\n\s*/g, ", ") : "";
        if (w) teil.push("- Diverses Fleisch: " + w + " – nach Gewicht");
      }
      if (teil.length) { z.push("", g[1]); z = z.concat(teil); }
    });
    if (total > 0) z.push("", "Richtwert total: ca. " + chf(total), "(Fleisch wird nach effektivem Gewicht verrechnet.)");
    var bem = wert("b-text");
    if (bem) z.push("", "BEMERKUNG", bem);
    z.push("", "KONTAKT", "Name: " + name, "Telefon: " + wert("b-tel"), "E-Mail: " + wert("b-mail"));
    z.push("", "Vielen Dank und freundliche Grüsse", name, "");
    return z.join("\n");
  };

  /* Gewählte Abholung und Empfehlung überall anzeigen, wie im bisherigen Shop */
  var menuWahl = document.getElementById("b-menu");
  var ausfWahl = document.getElementById("b-ausf");
  var persWahl = document.getElementById("b-pers");
  var setzeText = function (sel, text) { h.alle(sel).forEach(function (el) { el.textContent = text; }); };
  var wahlZeigen = function () {
    tagSetzen();
    var menu = menuWahl.value;
    var ausf = ausfWahl.value;
    var pers = parseInt(persWahl.value, 10);
    var zusatz = [];
    if (ausf) zusatz.push("Ausführung: " + ausf);
    if (pers > 0) zusatz.push(pers + (pers === 1 ? " Person" : " Personen"));
    setzeText("[data-wahl-ort]", ort.value ? ort.options[ort.selectedIndex].text : "noch nicht gewählt");
    setzeText("[data-wahl-tag]", tagText.value || "noch nicht gewählt");
    setzeText("[data-wahl-menu]", (menu || "Allgemeines Sortiment") + (zusatz.length ? " (" + zusatz.join(", ") + ")" : ""));
    setzeText("[data-ausf-text]", ausf === "Platte" ? "Auf der Platte" : "In der Schale");
    var betreff = "Bestellung Online-Shop";
    if (ort.value) betreff += " – Abholung " + ort.value.split(",")[0] + (tagText.value ? ", " + tagText.value : "");
    form.setAttribute("data-betreff", betreff);
    var geaendert = false;
    artikel.forEach(function (a) {
      var nur = a.getAttribute("data-nur");
      if (!nur) return;
      var zeigen = nur === menu;
      a.hidden = !zeigen;
      if (!zeigen && menge(a) > 0) { a.querySelector("[data-menge]").value = "0"; geaendert = true; }
    });
    if (geaendert) aktualisieren();
  };
  h.alle("[data-wahl]").forEach(function (el) { el.hidden = false; });
  [ort, menuWahl, ausfWahl].forEach(function (el) { el.addEventListener("change", wahlZeigen); });
  [tag, persWahl].forEach(function (el) { el.addEventListener("input", wahlZeigen); el.addEventListener("change", wahlZeigen); });
  wahlZeigen();

  aktualisieren();
}
