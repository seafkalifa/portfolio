/* ============================================================
   Saif Khalifa — portfolio interactions
   Vanilla JS. No libraries. Everything is transform/opacity only.
   ============================================================ */
(function () {
  'use strict';

  var root = document.documentElement;

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  /* ---------- kinetic headline ---------- */
  function splitHeadline(el) {
    var tokens = [];
    Array.prototype.slice.call(el.childNodes).forEach(function (node) {
      if (node.nodeType === 3) {
        var parts = node.textContent.split(/(\s+)/);
        var frag = document.createDocumentFragment();
        parts.forEach(function (part) {
          if (!part.trim()) { frag.appendChild(document.createTextNode(part)); return; }
          var outer = document.createElement('span'); outer.className = 'tok';
          var inner = document.createElement('span'); inner.className = 'tok__i';
          inner.textContent = part;
          outer.appendChild(inner); frag.appendChild(outer); tokens.push(inner);
        });
        el.replaceChild(frag, node);
      } else if (node.nodeType === 1) {
        var o = document.createElement('span'); o.className = 'tok';
        var i = document.createElement('span'); i.className = 'tok__i';
        el.insertBefore(o, node); o.appendChild(i); i.appendChild(node);
        tokens.push(i);
      }
    });
    tokens.forEach(function (t, idx) { t.style.setProperty('--i', idx); });
    return tokens;
  }

  var headline = document.querySelector('[data-split]');
  if (headline) {
    splitHeadline(headline);
    requestAnimationFrame(function () {
      setTimeout(function () { headline.classList.add('is-in'); }, 90);
    });
    /* safety: never leave the headline hidden if the transition never runs */
    setTimeout(function () { headline.classList.add('is-in'); }, 1400);
  }

  /* ---------- scroll reveals ---------- */
  var revealables = document.querySelectorAll('.reveal, .section__head');
  if ('IntersectionObserver' in window && !reduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    revealables.forEach(function (el) { io.observe(el); });
  } else {
    revealables.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- nav state ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a'));
  var sections = navLinks.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  if ('IntersectionObserver' in window) {
    var navIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        navLinks.forEach(function (a, i) {
          a.classList.toggle('is-active', sections[i] === e.target);
        });
      });
    }, { rootMargin: '-45% 0px -45% 0px' });
    sections.forEach(function (s) { if (s) navIO.observe(s); });
  }

  /* ---------- scroll-driven: progress, header, parallax ---------- */
  var bar = document.getElementById('progressBar');
  var head = document.querySelector('.site-head');
  var portrait = document.querySelector('[data-parallax]');
  var marks = Array.prototype.slice.call(document.querySelectorAll('.section__bg'));
  var ticking = false;

  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? clamp(y / max, 0, 1) : 0) + ')';
    if (head) head.classList.toggle('is-stuck', y > 12);

    if (!reduced) {
      var vh = window.innerHeight;
      if (portrait) {
        var r = portrait.getBoundingClientRect();
        if (r.bottom > 0 && r.top < vh) {
          var mid = (r.top + r.height / 2 - vh / 2) / vh;
          portrait.style.setProperty('--py', (mid * -26).toFixed(2) + 'px');
        }
      }
      marks.forEach(function (m) {
        var mr = m.getBoundingClientRect();
        if (mr.bottom > -200 && mr.top < vh + 200) {
          m.style.setProperty('--bgY', ((mr.top - vh / 2) * 0.05).toFixed(2) + 'px');
        }
      });
    }
    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  onScroll();

  /* ---------- pointer: hero light, tilt, magnets ---------- */
  if (fine && !reduced) {
    var hero = document.querySelector('.hero');
    if (hero) {
      hero.addEventListener('pointermove', function (e) {
        var r = hero.getBoundingClientRect();
        hero.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        hero.style.setProperty('--my', (e.clientY - r.top) + 'px');
      }, { passive: true });
    }

    var tilts = Array.prototype.slice.call(document.querySelectorAll('[data-tilt]'));
    tilts.forEach(function (el) {
      var raf = null, tx = 0, ty = 0;
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width;
        var py = (e.clientY - r.top) / r.height;
        el.style.setProperty('--mx', (px * 100) + '%');
        el.style.setProperty('--my', (py * 100) + '%');
        tx = (0.5 - py) * 7;
        ty = (px - 0.5) * 9;
        if (!raf) {
          raf = requestAnimationFrame(function () {
            el.style.setProperty('--rx', tx.toFixed(2) + 'deg');
            el.style.setProperty('--ry', ty.toFixed(2) + 'deg');
            raf = null;
          });
        }
      }, { passive: true });
      el.addEventListener('pointerleave', function () {
        el.style.setProperty('--rx', '0deg');
        el.style.setProperty('--ry', '0deg');
      });
    });

    var magnets = Array.prototype.slice.call(document.querySelectorAll('[data-magnetic]'));
    magnets.forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var dx = (e.clientX - (r.left + r.width / 2)) / r.width;
        var dy = (e.clientY - (r.top + r.height / 2)) / r.height;
        el.style.setProperty('--mxp', (dx * 10).toFixed(2) + 'px');
        el.style.setProperty('--myp', (dy * 8).toFixed(2) + 'px');
      }, { passive: true });
      el.addEventListener('pointerleave', function () {
        el.style.setProperty('--mxp', '0px');
        el.style.setProperty('--myp', '0px');
      });
    });
  }

  /* ---------- copy email ---------- */
  var toast = document.getElementById('toast');
  var toastTimer;
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      var done = function () {
        if (!toast) return;
        toast.textContent = 'Copied';
        toast.classList.add('is-on');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { toast.classList.remove('is-on'); }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, done);
      } else {
        var ta = document.createElement('textarea');
        ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); } catch (err) {}
        document.body.removeChild(ta); done();
      }
    });
  });

  /* ---------- year ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* enables the JS-only animation styles; if anything above threw, the page stays visible */
  root.classList.add('js');
})();
