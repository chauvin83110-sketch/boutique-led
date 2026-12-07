/* Éclat Rubis : animations (GSAP + ScrollTrigger)
   Personnalité « Premium » : une courbe (power2.out), trois durées (0.35 / 0.6 / 1.2 s), pas de rebond.
   Un seul grand moment : la lumière du héros qui s'allume. Le reste reste calme.
   Tout est désactivé si la personne a demandé moins d'animations. */
(function () {
  'use strict';

  var root = document.documentElement;
  var EASE = 'power2.out';
  var D = { quick: 0.35, std: 0.6, slow: 1.2 };

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  function showAll(scope) {
    (scope || document).querySelectorAll('[data-er-reveal]').forEach(function (el) {
      el.style.opacity = 1;
    });
  }

  /* Ce qui doit marcher même sans GSAP : galerie au doigt et barre d'achat fixe. */
  function initGallery() {
    document.querySelectorAll('[data-er-gallery]').forEach(function (g) {
      var track = g.querySelector('[data-er-gallery-track]');
      var dots = g.querySelector('[data-er-gallery-dots]');
      if (!track || !dots) return;
      var n = track.children.length;
      if (n < 2) return;
      for (var i = 0; i < n; i++) dots.appendChild(document.createElement('i'));
      var current = -1;
      function update() {
        var idx = Math.round(track.scrollLeft / track.clientWidth);
        if (idx === current) return;
        current = idx;
        Array.prototype.forEach.call(dots.children, function (d, j) { d.classList.toggle('is-on', j === idx); });
      }
      var ticking = false;
      track.addEventListener('scroll', function () {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(function () { ticking = false; update(); });
      }, { passive: true });
      update();
    });
  }

  function initSticky() {
    document.querySelectorAll('[data-er-sticky]').forEach(function (bar) {
      var scope = bar.closest('[data-er-product]') || document;
      var button = scope.querySelector('[data-er-buy-button]');
      if (!button || !('IntersectionObserver' in window)) return;
      bar.hidden = false;
      var io = new IntersectionObserver(function (entries) {
        var e = entries[0];
        /* La barre apparaît dès que le bouton principal n'est pas à l'écran (dès l'arrivée sur téléphone). */
        bar.classList.toggle('is-on', !e.isIntersecting);
      });
      io.observe(button);
    });
  }

  function initDialogs() {
    document.querySelectorAll('[data-er-dialog-open]').forEach(function (btn) {
      var d = document.getElementById(btn.getAttribute('data-er-dialog-open'));
      if (!d || !d.showModal) { btn.hidden = true; return; }
      btn.addEventListener('click', function () { d.showModal(); });
      d.addEventListener('click', function (ev) {
        if (ev.target === d || ev.target.closest('[data-er-dialog-close]')) d.close();
      });
    });
  }

  function initPopup() {
    var d = document.querySelector('[data-er-popup]');
    if (!d || !d.showModal) return;
    var KEY = 'er-popup';
    var store = { get: function () { try { return localStorage.getItem(KEY); } catch (e) { return null; } },
                  set: function (v) { try { localStorage.setItem(KEY, v); } catch (e) {} } };
    var done = d.querySelector('[data-er-popup-done]');
    var open = function () { if (!d.open && !document.querySelector('dialog[open]')) d.showModal(); };
    d.addEventListener('click', function (ev) {
      if (ev.target === d || ev.target.closest('[data-er-popup-close]')) d.close();
    });
    d.addEventListener('close', function () { if (store.get() !== 'done') store.set(String(Date.now())); });
    if (window.Shopify && Shopify.designMode) {
      document.addEventListener('shopify:section:select', function (ev) { if (ev.target.contains(d)) open(); });
      document.addEventListener('shopify:section:deselect', function (ev) { if (ev.target.contains(d) && d.open) d.close(); });
      return;
    }
    if (done) { store.set('done'); open(); return; }
    if (d.querySelector('[data-er-popup-error]')) { open(); return; }
    var seen = store.get();
    if (seen === 'done') return;
    var days = parseFloat(d.getAttribute('data-days')) || 7;
    if (seen && Date.now() - parseFloat(seen) < days * 864e5) return;
    var delay = (parseFloat(d.getAttribute('data-delay')) || 20) * 1000;
    setTimeout(open, delay);
    // Intention de sortie : souris qui quitte la page par le haut (ordinateur)
    // ou remontée rapide vers le haut après avoir lu (mobile).
    document.addEventListener('mouseout', function (ev) {
      if (!ev.relatedTarget && ev.clientY <= 0) open();
    });
    var lastY = window.scrollY, maxY = lastY;
    window.addEventListener('scroll', function () {
      var y = window.scrollY;
      if (y > maxY) maxY = y;
      if (maxY > 600 && lastY - y > 250) open();
      lastY = y;
    }, { passive: true });
  }

  ready(function () {
    initDialogs();
    initPopup();
    initGallery();
    initSticky();
    if (!window.gsap || !window.ScrollTrigger) {
      root.classList.remove('er-js');
      return;
    }
    gsap.registerPlugin(ScrollTrigger);

    var mm = gsap.matchMedia();

    mm.add(
      {
        motion: '(prefers-reduced-motion: no-preference)',
        reduce: '(prefers-reduced-motion: reduce)',
        desktop: '(min-width: 800px)'
      },
      function (ctx) {
        var c = ctx.conditions;
        if (c.reduce) {
          showAll();
          document.querySelectorAll('[data-er-count]').forEach(function (el) {
            el.textContent = el.getAttribute('data-er-count');
          });
          return;
        }

        initHero();
        initReveals();
        initCounts();
        initRitual(false); /* plus de section bloquée au défilement : pas d’espace vide, textes toujours lisibles */
        initStagger();
        initTimeline();
        initAccordions();
      }
    );

    /* Héros : on « allume » le masque. La lueur rouge monte, puis le titre apparaît ligne par ligne. */
    function initHero() {
      document.querySelectorAll('.er-hero').forEach(function (hero) {
        var glow = hero.querySelector('.er-hero__glow');
        var lines = hero.querySelectorAll('.er-line > span');
        var rest = hero.querySelectorAll('[data-er-reveal]');

        var tl = gsap.timeline({ defaults: { ease: EASE } });
        if (glow) tl.fromTo(glow, { opacity: 0, scale: 0.85 }, { opacity: 0.85, scale: 1, duration: D.slow, ease: 'power1.inOut' });
        if (lines.length) tl.from(lines, { yPercent: 110, duration: D.std * 1.3, stagger: 0.12 }, '-=0.6');
        if (rest.length) tl.fromTo(rest, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: D.std, stagger: 0.08 }, '-=0.35');

        /* Couche d'ambiance : la lumière respire très lentement, comme un masque allumé. */
        if (glow) {
          tl.add(function () {
            gsap.to(glow, { opacity: 0.65, scale: 1.04, duration: 5, ease: 'sine.inOut', yoyo: true, repeat: -1 });
          });
        }
      });
    }

    /* Apparitions au défilement. On s'appuie sur IntersectionObserver (natif, fiable sur
       tous les téléphones, y compris les navigateurs d'Instagram et TikTok) et non sur
       ScrollTrigger : un texte ne doit jamais rester invisible. */
    function onVisible(els, cb) {
      els = Array.prototype.slice.call(els);
      if (!els.length) return;
      if (!('IntersectionObserver' in window)) { cb(els); return; }
      var io = new IntersectionObserver(function (entries) {
        var batch = [];
        entries.forEach(function (e) {
          if (e.isIntersecting) { batch.push(e.target); io.unobserve(e.target); }
        });
        if (batch.length) cb(batch);
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0 });
      els.forEach(function (el) { io.observe(el); });
    }

    function initReveals() {
      var targets = Array.prototype.filter.call(document.querySelectorAll('[data-er-reveal]'), function (el) {
        return !el.closest('.er-hero');
      });
      if (!targets.length) return;
      gsap.set(targets, { opacity: 0, y: 20 });
      onVisible(targets, function (batch) {
        gsap.to(batch, { opacity: 1, y: 0, duration: D.std, ease: EASE, stagger: 0.08, overwrite: true });
      });
    }

    /* Chiffres qui défilent jusqu'à leur valeur (comparaison de prix). */
    function initCounts() {
      document.querySelectorAll('[data-er-count]').forEach(function (el) {
        var end = parseFloat(el.getAttribute('data-er-count'));
        var obj = { v: 0 };
        el.textContent = '0';
        onVisible([el], function () {
          gsap.to(obj, {
            v: end,
            duration: D.slow,
            ease: 'power1.out',
            onUpdate: function () { el.textContent = Math.round(obj.v); },
            onComplete: function () { el.textContent = el.getAttribute('data-er-count'); }
          });
        });
      });
    }

    /* Rituel : sur ordinateur, la section reste en place et le cadran fait ses 10 minutes au défilement. */
    function initRitual(isDesktop) {
      document.querySelectorAll('.er-ritual').forEach(function (section) {
        var arc = section.querySelector('.er-ritual__arc');
        var minutes = section.querySelector('.er-ritual__minutes');
        var steps = section.querySelectorAll('.er-ritual__step');
        if (!arc) return;
        var len = arc.getTotalLength();
        gsap.set(arc, { strokeDasharray: len, strokeDashoffset: len });

        if (!isDesktop) {
          onVisible([section], function () {
            gsap.to(arc, {
              strokeDashoffset: 0,
              duration: D.slow * 1.5,
              ease: 'power1.inOut',
              onUpdate: function () {
                if (minutes) minutes.textContent = Math.round(this.progress() * 10);
              }
            });
          });
          return;
        }

        section.classList.add('is-scrubbing');
        var state = { p: 0 };
        gsap.to(state, {
          p: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: '+=' + Math.round(window.innerHeight * 1.2),
            pin: true,
            scrub: 0.6
          },
          onUpdate: function () {
            var p = state.p;
            arc.style.strokeDashoffset = String(len * (1 - p));
            if (minutes) minutes.textContent = Math.round(p * 10);
            var active = Math.min(steps.length - 1, Math.floor(p * steps.length));
            steps.forEach(function (s, i) { s.classList.toggle('is-active', i === active); });
          }
        });
        if (steps[0]) steps[0].classList.add('is-active');
      });
    }

    /* Listes et cartes : les éléments arrivent l'un après l'autre. */
    function initStagger() {
      document.querySelectorAll('[data-er-stagger]').forEach(function (list) {
        var items = list.children;
        if (!items.length) return;
        gsap.set(items, { opacity: 0, y: 14 });
        onVisible([list], function () {
          gsap.to(items, { opacity: 1, y: 0, duration: D.std, ease: EASE, stagger: 0.07, clearProps: 'transform' });
        });
      });
    }

    /* Livraison : le trait rubis avance d'une étape à l'autre. */
    function initTimeline() {
      document.querySelectorAll('[data-er-timeline]').forEach(function (tl) {
        var dots = tl.querySelectorAll('.er-timeline__dot');
        tl.style.setProperty('--er-tl', 0);
        gsap.set(dots, { scale: 0.4, opacity: 0 });
        onVisible([tl], function () {
          var t = gsap.timeline();
          t.to(tl, { '--er-tl': 1, duration: D.slow, ease: 'power1.inOut' }, 0);
          t.to(dots, { scale: 1, opacity: 1, duration: D.quick, ease: EASE, stagger: D.slow / 2.2 }, 0);
        });
      });
    }

    /* Questions : ouverture et fermeture en douceur. */
    function initAccordions() {
      document.querySelectorAll('.er-accordion, .er-faq details').forEach(function (d) {
        var summary = d.querySelector('summary');
        var body = summary && summary.nextElementSibling;
        if (!body || d.erBound) return;
        d.erBound = true;
        summary.addEventListener('click', function (ev) {
          ev.preventDefault();
          gsap.killTweensOf(body);
          if (d.open) {
            gsap.to(body, {
              height: 0, opacity: 0, duration: D.quick, ease: EASE,
              onComplete: function () { d.open = false; gsap.set(body, { clearProps: 'height,opacity' }); }
            });
          } else {
            d.open = true;
            gsap.fromTo(body, { height: 0, opacity: 0 }, { height: 'auto', opacity: 1, duration: D.quick, ease: EASE, clearProps: 'height,opacity' });
          }
        });
      });
    }

    /* Les polices et images changent la hauteur des sections : on recalcule une fois tout chargé. */
    window.addEventListener('load', function () { ScrollTrigger.refresh(); });

    /* Filet de sécurité : tout ce qui est déjà passé à l'écran et resterait caché est affiché. */
    function rescue() {
      var limit = window.innerHeight;
      document.querySelectorAll('[data-er-reveal], [data-er-stagger] > *, .er-timeline__dot').forEach(function (el) {
        if (parseFloat(getComputedStyle(el).opacity) < 0.05 && el.getBoundingClientRect().top < limit) {
          gsap.to(el, { opacity: 1, y: 0, duration: D.quick, overwrite: true });
        }
      });
    }
    var rescueTimer;
    window.addEventListener('scroll', function () {
      clearTimeout(rescueTimer);
      rescueTimer = setTimeout(rescue, 900);
    }, { passive: true });
    setTimeout(rescue, 2500);
  });
})();
