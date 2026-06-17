/* ============================================================
   VecomProjects — main.js
   Lichtgewicht, geen dependencies. Alle interactie & animatie.
   ============================================================ */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Jaartal in footer ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Nav: shadow bij scrollen ---------- */
  var nav = document.getElementById('nav');
  var progress = document.querySelector('.scroll-progress span');

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (nav) nav.classList.toggle('scrolled', y > 20);

    if (progress) {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      var pct = h > 0 ? (y / h) * 100 : 0;
      progress.style.width = pct + '%';
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobiel menu ---------- */
  var burger = document.getElementById('burger');
  var navMobile = document.getElementById('navMobile');
  function closeMenu() {
    if (!burger || !navMobile) return;
    burger.setAttribute('aria-expanded', 'false');
    navMobile.classList.remove('open');
  }
  if (burger && navMobile) {
    burger.addEventListener('click', function () {
      var open = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', String(!open));
      navMobile.classList.toggle('open', !open);
    });
    navMobile.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeMenu);
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry, i) {
        if (entry.isIntersecting) {
          var el = entry.target;
          // kleine stagger voor groepen
          var siblings = Array.prototype.indexOf.call(
            el.parentElement.querySelectorAll('[data-reveal]'), el
          );
          el.style.transitionDelay = Math.min(siblings, 6) * 70 + 'ms';
          el.classList.add('in');
          io.unobserve(el);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Tellers ---------- */
  var counted = false;
  function runCounters() {
    if (counted) return;
    var stats = document.querySelectorAll('[data-count]');
    if (!stats.length) return;
    var first = stats[0].getBoundingClientRect();
    if (first.top > window.innerHeight - 60) return;
    counted = true;
    stats.forEach(function (el) {
      var target = parseFloat(el.getAttribute('data-count'));
      var suffix = el.getAttribute('data-suffix') || '';
      var dur = 1500, start = performance.now();
      function tick(now) {
        var p = Math.min((now - start) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      }
      if (reduceMotion) { el.textContent = target + suffix; }
      else requestAnimationFrame(tick);
    });
  }
  window.addEventListener('scroll', runCounters, { passive: true });
  runCounters();

  /* ---------- Cursor glow (alleen desktop / fijne pointer) ---------- */
  var fine = window.matchMedia('(pointer:fine)').matches;
  var glow = document.querySelector('.cursor-glow');
  if (glow && fine && !reduceMotion) {
    var gx = 0, gy = 0, cx = 0, cy = 0;
    document.addEventListener('mousemove', function (e) {
      gx = e.clientX; gy = e.clientY; glow.style.opacity = '1';
    });
    (function loop() {
      cx += (gx - cx) * 0.12;
      cy += (gy - cy) * 0.12;
      glow.style.transform = 'translate(' + cx + 'px,' + cy + 'px) translate(-50%,-50%)';
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- 3D tilt op kaarten ---------- */
  if (fine && !reduceMotion) {
    document.querySelectorAll('[data-tilt]').forEach(function (el) {
      var max = 8;
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform =
          'perspective(800px) rotateX(' + (-py * max) + 'deg) rotateY(' +
          (px * max) + 'deg) translateY(-4px)';
      });
      el.addEventListener('mouseleave', function () {
        el.style.transform = '';
      });
    });
  }

  /* ---------- Magnetische knoppen ---------- */
  if (fine && !reduceMotion) {
    document.querySelectorAll('.magnetic').forEach(function (btn) {
      btn.addEventListener('mousemove', function (e) {
        var r = btn.getBoundingClientRect();
        var mx = e.clientX - r.left - r.width / 2;
        var my = e.clientY - r.top - r.height / 2;
        btn.style.transform = 'translate(' + mx * 0.18 + 'px,' + my * 0.28 + 'px)';
      });
      btn.addEventListener('mouseleave', function () {
        btn.style.transform = '';
      });
    });
  }

  /* ---------- Floating hero parallax ---------- */
  if (fine && !reduceMotion) {
    var floats = document.querySelectorAll('[data-float]');
    var hero = document.querySelector('.hero');
    if (hero && floats.length) {
      hero.addEventListener('mousemove', function (e) {
        var r = hero.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        floats.forEach(function (el) {
          var depth = parseFloat(el.getAttribute('data-float')) || 1;
          el.style.transform =
            'translate(' + px * depth * 18 + 'px,' + py * depth * 18 + 'px)';
        });
      });
    }
  }

  /* ---------- Smooth anchor scroll (met nav-offset) ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (id === '#' || id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.pageYOffset - 72;
      window.scrollTo({ top: top, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  });

  /* ---------- Contactformulier (client-side demo) ---------- */
  var form = document.getElementById('contactForm');
  var note = document.getElementById('formNote');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.name.value.trim();
      var email = form.email.value.trim();
      var msg = form.message.value.trim();
      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!name || !emailOk || !msg) {
        note.textContent = 'Vul je naam, een geldig e-mailadres en een bericht in.';
        note.className = 'form__note err';
        form.classList.add('shake');
        setTimeout(function () { form.classList.remove('shake'); }, 500);
        return;
      }
      note.textContent = 'Bedankt ' + name + '! Je aanvraag is genoteerd — we nemen snel contact op. ✨';
      note.className = 'form__note ok';
      form.reset();
    });
  }
})();
