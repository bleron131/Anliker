/* Demo-Entwurf von Bleron Mustafa, nicht die offizielle Website */
/* Elektro Peter Anliker AG – eigenes JavaScript, keine Bibliotheken.
   Wird im <head> geladen, damit die Klasse "js" vor dem ersten Zeichnen gesetzt ist. */

(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js");

  var weniger = window.matchMedia("(prefers-reduced-motion: reduce)");

  function bereit(fn) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn);
    } else {
      fn();
    }
  }

  bereit(function () {
    var header = document.querySelector(".site-header");
    var hero = document.querySelector(".hero");

    /* ---------- Hero: Einstiegs-Animation ---------- */
    if (hero) {
      var heroBild = hero.querySelector(".hero__bild img");
      var starten = function () {
        window.requestAnimationFrame(function () {
          hero.classList.add("ist-geladen");
        });
      };
      if (heroBild && !heroBild.complete) {
        heroBild.addEventListener("load", starten, { once: true });
        heroBild.addEventListener("error", starten, { once: true });
        /* Sicherheitsnetz, falls das Bild sehr langsam lädt */
        window.setTimeout(starten, 1200);
      } else {
        starten();
      }
    }

    /* ---------- Kopfzeile: fest werden nach dem Hero ---------- */
    if (header && hero) {
      var grenze = 0;
      var kopfGeplant = false;
      var messen = function () {
        grenze = hero.offsetHeight - header.offsetHeight;
      };
      var kopfPruefen = function () {
        kopfGeplant = false;
        header.classList.toggle("ist-fest", window.pageYOffset > grenze);
      };
      var kopfPlanen = function () {
        if (!kopfGeplant) {
          kopfGeplant = true;
          window.requestAnimationFrame(kopfPruefen);
        }
      };
      messen();
      kopfPruefen();
      window.addEventListener("scroll", kopfPlanen, { passive: true });
      window.addEventListener("resize", function () {
        messen();
        kopfPlanen();
      });
    } else if (header) {
      header.classList.add("ist-fest");
    }

    /* ---------- Mobiles Menü ---------- */
    var knopf = document.querySelector(".menu-knopf");
    var menu = document.getElementById("mobilmenu");

    if (knopf && menu) {
      var knopfText = knopf.querySelector(".menu-knopf__text");
      var zuletztFokus = null;

      /* Reihenfolge wie im Dokument: zuerst der Knopf, dann die Links im Menü */
      var fokussierbare = function () {
        var liste = menu.querySelectorAll("a[href], button:not([disabled])");
        return [knopf].concat(Array.prototype.slice.call(liste));
      };

      var oeffnen = function () {
        zuletztFokus = document.activeElement;
        menu.hidden = false;
        /* einen Frame warten, damit der Übergang greift */
        window.requestAnimationFrame(function () {
          menu.classList.add("ist-offen");
        });
        knopf.setAttribute("aria-expanded", "true");
        if (knopfText) knopfText.textContent = "Schliessen";
        document.body.classList.add("menu-offen");
        var erster = menu.querySelector("a[href]");
        if (erster) erster.focus();
      };

      var schliessen = function (fokusZurueck) {
        menu.classList.remove("ist-offen");
        knopf.setAttribute("aria-expanded", "false");
        if (knopfText) knopfText.textContent = "Menü";
        document.body.classList.remove("menu-offen");
        window.setTimeout(function () {
          if (knopf.getAttribute("aria-expanded") === "false") menu.hidden = true;
        }, 360);
        if (fokusZurueck !== false) {
          (zuletztFokus && zuletztFokus.focus ? zuletztFokus : knopf).focus();
        }
      };

      knopf.addEventListener("click", function () {
        if (knopf.getAttribute("aria-expanded") === "true") {
          schliessen();
        } else {
          oeffnen();
        }
      });

      menu.addEventListener("click", function (ev) {
        var link = ev.target.closest("a");
        if (link) schliessen(false);
      });

      document.addEventListener("keydown", function (ev) {
        if (knopf.getAttribute("aria-expanded") !== "true") return;
        if (ev.key === "Escape") {
          ev.preventDefault();
          schliessen();
          return;
        }
        if (ev.key === "Tab") {
          var f = fokussierbare();
          var erstes = f[0];
          var letztes = f[f.length - 1];
          if (ev.shiftKey && document.activeElement === erstes) {
            ev.preventDefault();
            letztes.focus();
          } else if (!ev.shiftKey && document.activeElement === letztes) {
            ev.preventDefault();
            erstes.focus();
          }
        }
      });

      window.matchMedia("(min-width: 64em)").addEventListener("change", function (mq) {
        if (mq.matches && knopf.getAttribute("aria-expanded") === "true") schliessen(false);
      });
    }

    /* ---------- Intro: Wörter einzeln einpacken (ohne innerHTML) ---------- */
    var lichtText = document.querySelector("[data-licht]");
    var woerter = [];
    if (lichtText) {
      var teile = lichtText.textContent.trim().split(/\s+/);
      while (lichtText.firstChild) lichtText.removeChild(lichtText.firstChild);
      teile.forEach(function (wort, i) {
        var span = document.createElement("span");
        span.className = "wort";
        span.textContent = wort;
        lichtText.appendChild(span);
        if (i < teile.length - 1) lichtText.appendChild(document.createTextNode(" "));
        woerter.push(span);
      });
    }

    /* ---------- Stromkreis: Leitung als eigenes Element ---------- */
    var kreis = document.querySelector(".stromkreis");
    var fluss = null;
    var knoten = [];
    if (kreis) {
      fluss = document.createElement("span");
      fluss.className = "stromkreis__fluss";
      fluss.setAttribute("aria-hidden", "true");
      kreis.insertBefore(fluss, kreis.firstChild);
      knoten = Array.prototype.slice.call(kreis.querySelectorAll("li"));
    }

    /* ---------- Einblenden beim Scrollen ---------- */
    var ziele = document.querySelectorAll("[data-einblenden], [data-maske], .leistung, .skala-block");
    if (weniger.matches || !("IntersectionObserver" in window)) {
      Array.prototype.forEach.call(ziele, function (el) {
        el.classList.add("ist-sichtbar");
      });
    } else {
      var beobachter = new IntersectionObserver(
        function (eintraege, obs) {
          eintraege.forEach(function (e) {
            if (e.isIntersecting) {
              e.target.classList.add("ist-sichtbar");
              obs.unobserve(e.target);
            }
          });
        },
        { rootMargin: "0px 0px -12% 0px", threshold: 0.05 }
      );
      Array.prototype.forEach.call(ziele, function (el) {
        beobachter.observe(el);
      });
    }

    /* ---------- Aktiver Navigationspunkt ---------- */
    var navLinks = document.querySelectorAll('.hauptnav a[href^="#"]');
    (function () {
      if (!navLinks.length || !("IntersectionObserver" in window)) return;
      var nachId = {};
      Array.prototype.forEach.call(navLinks, function (a) {
        nachId[a.getAttribute("href").slice(1)] = a;
      });
      var obs = new IntersectionObserver(
        function (eintraege) {
          eintraege.forEach(function (e) {
            if (!e.isIntersecting) return;
            var link = nachId[e.target.id];
            Array.prototype.forEach.call(navLinks, function (a) {
              a.classList.toggle("ist-aktiv", a === link);
              if (a === link) {
                a.setAttribute("aria-current", "location");
              } else {
                a.removeAttribute("aria-current");
              }
            });
          });
        },
        { rootMargin: "-45% 0px -50% 0px" }
      );
      Object.keys(nachId).forEach(function (id) {
        var abschnitt = document.getElementById(id);
        if (abschnitt) obs.observe(abschnitt);
      });
    })();

    /* ---------- Scroll-gesteuerte Bewegungen (ein gemeinsamer Takt) ---------- */
    var takte = [];
    var taktGeplant = false;
    var taktLauf = function () {
      taktGeplant = false;
      var h = window.innerHeight;
      takte.forEach(function (fn) { fn(h); });
    };
    var taktPlanen = function () {
      if (!taktGeplant) {
        taktGeplant = true;
        window.requestAnimationFrame(taktLauf);
      }
    };
    var begrenzen = function (wert) { return Math.max(0, Math.min(1, wert)); };

    if (weniger.matches) {
      woerter.forEach(function (w) { w.classList.add("an"); });
      knoten.forEach(function (k) { k.classList.add("ist-an"); });
    } else {
      /* Intro: Wörter gehen nacheinander an wie Licht */
      if (lichtText && woerter.length) {
        takte.push(function (h) {
          var r = lichtText.getBoundingClientRect();
          if (r.bottom < -h || r.top > h * 1.5) return;
          var p = begrenzen((h * 0.88 - r.top) / (r.height + h * 0.38));
          var anzahl = Math.round(p * woerter.length);
          woerter.forEach(function (w, i) { w.classList.toggle("an", i < anzahl); });
        });
      }

      /* Stromkreis: Leitung füllt sich, Kontakte schalten ein */
      if (kreis && fluss) {
        takte.push(function (h) {
          var r = kreis.getBoundingClientRect();
          if (r.bottom < -h || r.top > h * 1.5) return;
          var p = begrenzen((h * 0.62 - r.top) / r.height);
          fluss.style.setProperty("--fluss", p.toFixed(3));
          var erreicht = p * r.height;
          knoten.forEach(function (k) {
            k.classList.toggle("ist-an", k.offsetTop + 10 <= erreicht + 2);
          });
        });
      }

      /* Hero: Inhalt gleitet schneller weg als das Bild */
      var heroInhalt = hero ? hero.querySelector(".hero__inhalt") : null;
      var heroBildRahmen = hero ? hero.querySelector(".hero__bild") : null;
      if (heroInhalt && heroBildRahmen) {
        takte.push(function (h) {
          var y = window.pageYOffset;
          if (y > h * 1.2) return;
          heroInhalt.style.transform = "translate3d(0," + (y * 0.32).toFixed(1) + "px,0)";
          heroInhalt.style.opacity = (1 - begrenzen(y / (h * 0.75))).toFixed(3);
          heroBildRahmen.style.transform = "translate3d(0," + (y * 0.18).toFixed(1) + "px,0)";
        });
      }
    }
    window.addEventListener("scroll", taktPlanen, { passive: true });
    window.addEventListener("resize", taktPlanen);
    taktPlanen();

    /* ---------- Bildband: leichte Parallaxe (nur transform) ---------- */
    var band = document.querySelector(".bildband");
    if (band && !weniger.matches && "IntersectionObserver" in window) {
      var bandBild = band.querySelector("img");
      var aktiv = false;
      var geplant = false;

      var zeichnen = function () {
        geplant = false;
        var r = band.getBoundingClientRect();
        var h = window.innerHeight;
        /* Fortschritt von -1 (unten) bis 1 (oben) */
        var p = (r.top + r.height / 2 - h / 2) / (h / 2 + r.height / 2);
        p = Math.max(-1, Math.min(1, p));
        bandBild.style.transform = "translate3d(0," + (p * 6).toFixed(2) + "%,0)";
      };
      var beimScrollen = function () {
        if (aktiv && !geplant) {
          geplant = true;
          window.requestAnimationFrame(zeichnen);
        }
      };
      new IntersectionObserver(function (e) {
        aktiv = e[0].isIntersecting;
        if (aktiv) beimScrollen();
      }).observe(band);
      window.addEventListener("scroll", beimScrollen, { passive: true });
    }

    /* ---------- Mobile Aktionsleiste ---------- */
    var leiste = document.querySelector(".aktionsleiste");
    if (leiste) {
      var kontakt = document.getElementById("kontakt");
      if (hero && "IntersectionObserver" in window) {
        var heroSichtbar = true;
        var kontaktSichtbar = false;
        var aktualisieren = function () {
          leiste.classList.toggle("ist-sichtbar", !heroSichtbar && !kontaktSichtbar);
        };
        new IntersectionObserver(function (e) {
          heroSichtbar = e[0].isIntersecting;
          aktualisieren();
        }, { rootMargin: "0px 0px -40% 0px" }).observe(hero);
        /* Ausblenden, wo die Seite selbst schon einen Anruf-Knopf zeigt */
        var eigeneKnoepfe = [kontakt, document.querySelector(".stoerung")].filter(Boolean);
        var sichtbarSet = {};
        eigeneKnoepfe.forEach(function (bereich, i) {
          new IntersectionObserver(function (e) {
            sichtbarSet[i] = e[0].isIntersecting;
            kontaktSichtbar = Object.keys(sichtbarSet).some(function (k) { return sichtbarSet[k]; });
            aktualisieren();
          }, { rootMargin: "0px 0px -35% 0px" }).observe(bereich);
        });
      } else {
        leiste.classList.add("ist-sichtbar");
      }
    }

    /* ---------- Anliegen vorwählen (z. B. "Sicherheitsnachweis anfragen") ---------- */
    var auswahl = document.getElementById("f-anliegen");
    Array.prototype.forEach.call(document.querySelectorAll("[data-anliegen]"), function (link) {
      link.addEventListener("click", function () {
        if (auswahl) auswahl.value = link.getAttribute("data-anliegen");
      });
    });

    /* ---------- Kontaktformular ---------- */
    var form = document.getElementById("anfrage");
    if (form) {
      var empfaenger = form.getAttribute("data-empfaenger");
      var status = form.querySelector(".formular__status");
      var felder = {
        name: form.querySelector("#f-name"),
        email: form.querySelector("#f-email"),
        telefon: form.querySelector("#f-telefon"),
        anliegen: form.querySelector("#f-anliegen"),
        nachricht: form.querySelector("#f-nachricht"),
        honig: form.querySelector("#f-website")
      };
      var emailMuster = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      var telefonMuster = /^[0-9+()\/.\s-]{6,25}$/;

      var fehlerSetzen = function (feld, text) {
        var ausgabe = document.getElementById(feld.id + "-fehler");
        if (text) {
          feld.setAttribute("aria-invalid", "true");
          if (ausgabe) ausgabe.textContent = text;
        } else {
          feld.removeAttribute("aria-invalid");
          if (ausgabe) ausgabe.textContent = "";
        }
      };

      var pruefen = function (feld) {
        var wert = feld.value.trim();
        switch (feld.id) {
          case "f-name":
            if (!wert) return "Bitte geben Sie Ihren Namen an.";
            if (wert.length < 2) return "Der Name ist zu kurz.";
            if (wert.length > 80) return "Bitte höchstens 80 Zeichen.";
            return "";
          case "f-email":
            if (!wert) return "Bitte geben Sie Ihre E-Mail-Adresse an.";
            if (wert.length > 120 || !emailMuster.test(wert)) {
              return "Bitte prüfen Sie die E-Mail-Adresse, zum Beispiel name@beispiel.ch.";
            }
            return "";
          case "f-telefon":
            if (wert && !telefonMuster.test(wert)) {
              return "Bitte nur Ziffern, Leerzeichen und + verwenden, zum Beispiel 044 321 34 62.";
            }
            return "";
          case "f-nachricht":
            if (!wert) return "Bitte beschreiben Sie kurz Ihr Anliegen.";
            if (wert.length < 10) return "Bitte schreiben Sie mindestens 10 Zeichen.";
            if (wert.length > 2000) return "Bitte höchstens 2000 Zeichen.";
            return "";
          default:
            return "";
        }
      };

      ["name", "email", "telefon", "nachricht"].forEach(function (key) {
        var feld = felder[key];
        if (!feld) return;
        feld.addEventListener("blur", function () {
          if (feld.value.trim() || feld.hasAttribute("aria-invalid")) {
            fehlerSetzen(feld, pruefen(feld));
          }
        });
        feld.addEventListener("input", function () {
          if (feld.hasAttribute("aria-invalid")) fehlerSetzen(feld, pruefen(feld));
        });
      });

      form.setAttribute("novalidate", "");

      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        status.textContent = "";
        status.className = "formular__status";

        /* Honeypot: von Menschen unsichtbar, von Bots oft ausgefüllt */
        if (felder.honig && felder.honig.value) {
          status.textContent = "Danke. Ihre Anfrage wurde vorbereitet.";
          status.classList.add("ist-ok");
          return;
        }

        var erstesFehlerfeld = null;
        ["name", "email", "telefon", "nachricht"].forEach(function (key) {
          var feld = felder[key];
          var text = pruefen(feld);
          fehlerSetzen(feld, text);
          if (text && !erstesFehlerfeld) erstesFehlerfeld = feld;
        });

        if (erstesFehlerfeld) {
          status.textContent = "Bitte korrigieren Sie die markierten Felder.";
          status.classList.add("ist-fehler");
          erstesFehlerfeld.focus();
          return;
        }

        var anliegen = felder.anliegen.value;
        var zeilen = [
          "Anliegen: " + anliegen,
          "",
          felder.nachricht.value.trim(),
          "",
          "--",
          felder.name.value.trim(),
          felder.email.value.trim()
        ];
        if (felder.telefon.value.trim()) zeilen.push("Telefon: " + felder.telefon.value.trim());

        var betreff = "Anfrage über die Website: " + anliegen;
        var ziel =
          "mailto:" + empfaenger +
          "?subject=" + encodeURIComponent(betreff) +
          "&body=" + encodeURIComponent(zeilen.join("\r\n"));

        window.location.href = ziel;

        status.textContent =
          "Ihr E-Mail-Programm öffnet sich mit der fertigen Nachricht. Bitte senden Sie sie dort ab. " +
          "Falls sich nichts öffnet, schreiben Sie direkt an " + empfaenger + " oder rufen Sie an: 044 321 34 62.";
        status.classList.add("ist-ok");
      });
    }
  });
})();
