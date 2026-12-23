(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = matchMedia('(max-width: 900px)');

  // Menu mobile
  const burger = $('.burger'), nav = $('#nav');
  const setMenu = open => { burger.setAttribute('aria-expanded', open); nav.classList.toggle('open', open); };
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('click', e => { if (!e.target.closest('.top')) setMenu(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); burger.focus(); }
  });

  // Copie de l'identifiant Discord
  const copy = $('.copy'), status = $('.status');
  copy.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(copy.dataset.copy); status.textContent = 'Identifiant copié.'; }
    catch { status.textContent = 'Copie impossible. Saisissez « delaisses » dans Discord.'; }
  });

  // Apparition progressive
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -10% 0px' });
    $$('[data-reveal]').forEach(el => io.observe(el));
  } else $$('[data-reveal]').forEach(el => el.classList.add('in'));

  // Profondeur discrète autour du logo (souris uniquement)
  const hero = $('.hero'), stage = $('.stage');
  if (hero && matchMedia('(pointer: fine)').matches) {
    hero.addEventListener('pointermove', e => {
      if (reduced.matches) return;
      stage.style.setProperty('--px', `${(e.clientX / innerWidth - .5) * 14}px`);
      stage.style.setProperty('--py', `${(e.clientY / innerHeight - .5) * 14}px`);
    });
  }

  // Pages juridiques : sommaire, progression, retour en haut
  const toc = $('.toc');
  if (!toc) return;
  const links = $$('a', toc), clauses = $$('.clause'), bar = $('.progress i'),
        current = $('.toc-current'), toTop = $('.totop'), article = $('article');

  const syncToc = () => { toc.open = !mobile.matches; };
  syncToc(); mobile.addEventListener('change', syncToc);
  links.forEach(a => a.addEventListener('click', () => { if (mobile.matches) toc.open = false; }));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && mobile.matches && toc.open) { toc.open = false; $('summary', toc).focus(); }
  });

  let ticking = false;
  const update = () => {
    ticking = false;
    const max = article.offsetTop + article.offsetHeight - innerHeight;
    bar.style.transform = `scaleX(${Math.min(1, Math.max(0, scrollY / Math.max(1, max)))})`;
    toTop.classList.toggle('show', scrollY > 600);
    let index = 0;
    clauses.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * .35) index = i; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) index = clauses.length - 1;
    clauses.forEach((s, i) => s.classList.toggle('active', i === index));
    links.forEach((a, i) => i === index ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current'));
    current.textContent = links[index].textContent;
  };
  const schedule = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  update();

  toTop.addEventListener('click', () => {
    scrollTo({ top: 0, behavior: reduced.matches ? 'auto' : 'smooth' });
    $('#contenu').setAttribute('tabindex', '-1');
    $('#contenu').focus({ preventScroll: true });
  });
})();
