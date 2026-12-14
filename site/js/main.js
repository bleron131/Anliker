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

    /* ---------- Einblenden beim Scrollen ---------- */
    var ziele = document.querySelectorAll("[data-einblenden], .leistung, .perioden");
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
        if (kontakt) {
          new IntersectionObserver(function (e) {
            kontaktSichtbar = e[0].isIntersecting;
            aktualisieren();
          }, { rootMargin: "0px 0px -35% 0px" }).observe(kontakt);
        }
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
