(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- scroll progress ---- */
  var bar = document.querySelector('.progress');
  var nav = document.querySelector('.nav');
  if (bar || nav) {
    var onScroll = function () {
      var h = document.documentElement;
      if (bar) {
        var max = h.scrollHeight - h.clientHeight;
        bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
      }
      if (nav) nav.classList.toggle('stuck', h.scrollTop > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---- mobile menu ---- */
  var toggle = document.getElementById('navtoggle');
  var links = document.getElementById('navlinks');
  if (toggle && links) {
    var setOpen = function (open) {
      links.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    links.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setOpen(false);
    });
  }

  /* ---- reveal on scroll ---- */
  var rv = document.querySelectorAll('.rv');
  if (rv.length) {
    if (reduce || !('IntersectionObserver' in window)) {
      rv.forEach(function (el) { el.classList.add('in'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
      rv.forEach(function (el) { io.observe(el); });
    }
  }

  /* ---- hero word stagger ---- */
  var words = document.querySelectorAll('.hero h1 .w');
  words.forEach(function (w, i) { w.style.animationDelay = (0.045 * i + 0.12) + 's'; });

  /* ---- card spotlight ---- */
  document.querySelectorAll('.svc-card').forEach(function (c) {
    c.addEventListener('mousemove', function (e) {
      var r = c.getBoundingClientRect();
      c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      c.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  /* ---- counters ---- */
  var nums = document.querySelectorAll('.num[data-to]');
  if (nums.length) {
    var run = function (el) {
      var to = parseFloat(el.dataset.to), suffix = el.dataset.suffix || '';
      var dec = (to % 1 !== 0) ? 1 : 0;
      if (reduce) { el.textContent = to.toFixed(dec) + suffix; return; }
      var t0 = null, dur = 1300;
      var step = function (t) {
        if (!t0) t0 = t;
        var p = Math.min((t - t0) / dur, 1);
        var e = 1 - Math.pow(1 - p, 3);
        el.textContent = (to * e).toFixed(dec) + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    if ('IntersectionObserver' in window) {
      var io2 = new IntersectionObserver(function (en) {
        en.forEach(function (e) { if (e.isIntersecting) { run(e.target); io2.unobserve(e.target); } });
      }, { threshold: 0.6 });
      nums.forEach(function (n) { io2.observe(n); });
    } else { nums.forEach(run); }
  }

  /* ---- nav active state ---- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-links a'));
  if (navLinks.length && 'IntersectionObserver' in window) {
    var secs = navLinks.map(function (a) {
      var href = a.getAttribute('href') || '';
      return href.charAt(0) === '#' ? document.querySelector(href) : null;
    }).filter(Boolean);

    var io3 = new IntersectionObserver(function (en) {
      en.forEach(function (e) {
        if (!e.isIntersecting) return;
        navLinks.forEach(function (a) {
          a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id);
        });
      });
    }, { threshold: 0.2, rootMargin: '-20% 0px -60% 0px' });
    secs.forEach(function (s) { io3.observe(s); });
  }

  /* ---- logo fallback: swap failed icons for a monogram tile ---- */
  document.querySelectorAll('.tile img').forEach(function (img) {
    var swap = function () {
      var s = document.createElement('span');
      s.className = 'mono';
      s.textContent = (img.dataset.abbr || img.alt.slice(0, 2)).toUpperCase();
      img.replaceWith(s);
    };
    img.addEventListener('error', swap);
    if (img.complete && img.naturalWidth === 0) swap();
  });
})();
