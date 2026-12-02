/* ==========================================================================
   ANAILDE ALMEIDA — TERAPIA INTEGRATIVA — app
   ========================================================================== */
(function () {
  'use strict';
  var C = window.SITE_CONFIG;
  var root = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]; }); };
  var hasGSAP = !!(window.gsap && window.ScrollTrigger);
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches && !root.classList.contains('force-motion');
  var motion = hasGSAP && root.classList.contains('motion-ok') && !reduce;

  /* ---------- links ---------- */
  var wa = function (msg) { return 'https://wa.me/' + C.contact.whatsapp.number + '?text=' + encodeURIComponent(msg); };
  $$('[data-wa]').forEach(function (a) { a.href = wa(C.messages.general); });
  $$('[data-wa-presencial]').forEach(function (a) { a.href = wa(C.messages.presencial); });
  $$('[data-instagram]').forEach(function (a) { a.href = C.contact.instagram.url; });
  $$('[data-tiktok]').forEach(function (a) { a.href = C.contact.tiktok.url; });
  var set = function (sel, txt) { $$(sel).forEach(function (el) { el.textContent = txt; }); };
  set('[data-wa-display]', C.contact.whatsapp.display);
  set('[data-ig-handle]', C.contact.instagram.handle);
  set('[data-tt-handle]', C.contact.tiktok.handle);
  set('[data-motto]', C.person.motto);
  set('[data-role]', C.person.role + ' · ' + C.person.specialty);
  set('[data-presencial-text]', C.modes.presencial);
  set('[data-year]', new Date().getFullYear());

  /* ---------- temas (você se identifica?) ---------- */
  var themes = $('[data-render="themes"]');
  if (themes) themes.innerHTML = C.themes.map(function (t) {
    return '<li data-anim><a class="theme" href="' + wa(C.messages.theme.replace('{tema}', t.title)) + '" target="_blank" rel="noopener">' +
      '<span class="theme__icon"><svg aria-hidden="true"><use href="#i-' + esc(t.icon) + '"/></svg></span>' +
      '<h3>' + esc(t.title) + '</h3><blockquote>“' + esc(t.quote) + '”</blockquote><p>' + esc(t.text) + '</p>' +
      '<span class="theme__cta">Quero conversar sobre isso <svg aria-hidden="true"><use href="#i-wa"/></svg></span></a></li>';
  }).join('');

  // fita: os temas passando como letreiro (4 cópias para emendar sem buraco)
  var ribbon = $('[data-ribbon]');
  if (ribbon) {
    var one = C.themes.map(function (t) { return '<span>' + esc(t.title) + '</span><i></i>'; }).join('');
    ribbon.innerHTML = one + one + one + one;
  }

  /* ---------- sobre ---------- */
  var pillars = $('[data-render="pillars"]');
  if (pillars) pillars.innerHTML = C.person.focus.map(function (f) { return '<li data-anim>' + esc(f) + '</li>'; }).join('');

  /* ---------- reflexões ---------- */
  var refl = $('[data-render="reflections"]');
  if (refl) refl.innerHTML = C.reflections.map(function (r) {
    return '<li data-anim><a href="' + C.contact.instagram.url + '" target="_blank" rel="noopener" aria-label="' + esc(r.alt) + ' (abre o Instagram)"><picture><source srcset="' + esc(r.src) + '.webp" type="image/webp"><img src="' + esc(r.src) + '.jpg" alt="' + esc(r.alt) + '" loading="lazy" decoding="async"></picture></a></li>';
  }).join('');

  /* ---------- FAQ + JSON-LD ---------- */
  var faq = $('[data-render="faq"]');
  if (faq) {
    var items = C.faq.map(function (f) { return { q: f.q, a: f.a.replace(/\{whatsapp\}/g, C.contact.whatsapp.display) }; });
    faq.innerHTML = items.map(function (f, i) { return '<details data-anim' + (i === 0 ? ' open' : '') + '><summary>' + esc(f.q) + '</summary><p>' + esc(f.a) + '</p></details>'; }).join('');
    var ld = document.createElement('script');
    ld.type = 'application/ld+json';
    ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map(function (f) { return { '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }; }) });
    document.head.appendChild(ld);
  }

  /* ---------- respire comigo (1 minuto: 4s inspira, 4s expira) ---------- */
  var br = $('[data-breathe]');
  if (br) {
    var label = $('[data-breathe-label]'), sub = $('[data-breathe-sub]'), timer = null;
    var stop = function () {
      clearInterval(timer); timer = null; br.classList.remove('is-on');
      label.textContent = 'Respire comigo'; sub.textContent = '1 minuto, agora';
    };
    br.addEventListener('click', function () {
      if (timer) { stop(); return; }
      var t = 0;
      br.classList.add('is-on');
      var tick = function () {
        var left = 60 - t;
        if (left <= 0) { stop(); label.textContent = 'Muito bem 🌿'; sub.textContent = 'Volte sempre que precisar'; return; }
        label.textContent = (t % 8) < 4 ? 'Inspire…' : 'Expire…';
        sub.textContent = left + 's · toque para parar';
        t++;
      };
      tick();
      timer = setInterval(tick, 1000);
    });
  }

  /* ---------- nav ---------- */
  var nav = $('[data-nav]');
  var onScroll = function () { nav.classList.toggle('is-scrolled', window.scrollY > 10); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- animações ---------- */
  if (!motion) { root.classList.remove('motion-ok'); return; }
  root.classList.add('motion-ready');
  gsap.registerPlugin(ScrollTrigger);

  if (window.Lenis) {
    var lenis = new Lenis({ lerp: .1 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href');
        if (id.length < 2) return;
        var el = $(id);
        if (!el) return;
        e.preventDefault();
        lenis.scrollTo(el, { offset: -parseInt(getComputedStyle(root).getPropertyValue('--nav-h'), 10) - 8 });
      });
    });
  }

  gsap.timeline({ defaults: { ease: 'expo.out' } })
    .to('.hero__title .line > span', { y: 0, duration: 1.3, stagger: .12 })
    .to('[data-hero]:not(.hero__title)', { opacity: 1, y: 0, duration: 1, stagger: .08 }, '-=1')
    .to('[data-hero-visual]', { opacity: 1, scale: 1, duration: 1.5 }, '-=1.3')
    .from('.hero__sig', { opacity: 0, x: 30, duration: 1.4 }, '-=1')
    .from('.breathe', { opacity: 0, y: 20, duration: 1 }, '-=1');

  // a mancha atrás da foto "respira" devagar
  gsap.to('.blob', { borderRadius: '44% 56% 58% 42% / 46% 58% 42% 54%', rotation: 8, scale: 1.04, duration: 7, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  gsap.to('.portrait img', { yPercent: 6, scale: 1.05, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  ScrollTrigger.batch('[data-anim]', {
    start: 'top 88%',
    once: true,
    onEnter: function (els) { gsap.to(els, { opacity: 1, y: 0, duration: 1.1, stagger: .08, ease: 'expo.out', overwrite: true }); },
  });
})();
