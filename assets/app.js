/* ==========================================================
   Elite Family — hub behaviour
   reveal · counter · header shrink · progress · FAQ
   ========================================================== */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- welcome intro ---------- */
  var intro = document.getElementById('intro');
  var seen = false;
  try { seen = sessionStorage.getItem('ef_intro') === '1'; } catch (e) {}

  function closeIntro() {
    if (!intro || intro.classList.contains('gone')) return;
    intro.classList.add('gone');
    try { sessionStorage.setItem('ef_intro', '1'); } catch (e) {}
    document.body.style.overflow = '';
    setTimeout(function () { if (intro && intro.parentNode) intro.parentNode.removeChild(intro); }, 800);
  }

  if (!intro || reduce || seen) {
    if (intro && intro.parentNode) intro.parentNode.removeChild(intro);
  } else {
    document.body.style.overflow = 'hidden';
    setTimeout(closeIntro, 2400);
    intro.addEventListener('click', closeIntro);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' || e.key === 'Enter') closeIntro();
    });
  }

  /* ---------- reveal on scroll ---------- */
  var items = document.querySelectorAll('.reveal');
  function showAll() { items.forEach(function (el) { el.classList.add('in'); }); }

  if (reduce || !('IntersectionObserver' in window)) {
    showAll();
  } else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -7% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
    setTimeout(function () { if (!document.querySelector('.reveal.in')) showAll(); }, 3000);
    window.addEventListener('pagehide', showAll);
  }

  /* ---------- stat counter ---------- */
  function countUp(el, target) {
    if (reduce) { el.textContent = target; return; }
    var done = false;
    function finish() {
      if (done) return;
      done = true;
      el.textContent = target;
      el.classList.add('pop');
    }
    var dur = 900, t0 = null;
    function step(t) {
      if (done) return;
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(step);
      else finish();
    }
    requestAnimationFrame(step);
    /* safety: agar rAF na chale to bhi final number dikhe */
    setTimeout(finish, 1600);
  }

  var strip = document.querySelector('.strip');
  if (strip && 'IntersectionObserver' in window) {
    var done = false;
    var so = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting || done) return;
        done = true;
        strip.querySelectorAll('b').forEach(function (b) {
          var n = parseInt(b.textContent, 10);
          if (!isNaN(n)) { b.textContent = '0'; countUp(b, n); }
        });
        so.disconnect();
      });
    }, { threshold: 0.4 });
    so.observe(strip);
  }

  /* ---------- header shrink + progress + back to top ---------- */
  var bar = document.getElementById('progress');
  var totop = document.getElementById('totop');
  var hdr = document.querySelector('.hdr');
  var ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var y = window.scrollY || document.documentElement.scrollTop;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar) bar.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
      if (hdr) {
        hdr.classList.toggle('shrink', y > 90);
        hdr.style.boxShadow = y > 10 ? '0 6px 22px -18px rgba(30,25,10,.55)' : 'none';
      }
      if (totop) totop.classList.toggle('show', y > 640);
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (totop) {
    totop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });
  }

  /* ---------- smooth in-page scroll ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (!id || id === '#') return;
      var el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      if (history.replaceState) history.replaceState(null, '', id);
    });
  });

  /* ---------- FAQ: one open at a time ---------- */
  var faqs = document.querySelectorAll('details.faq');
  faqs.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (!d.open) return;
      faqs.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });
})();
