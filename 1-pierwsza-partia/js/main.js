(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Kraków clock */
  const clock = $('#clock'), tz = $('#tz');
  const tick = () => {
    const d = new Date();
    clock.textContent = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Warsaw', hour: '2-digit', minute: '2-digit', hour12: false }).format(d);
    const p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Warsaw', timeZoneName: 'short' }).formatToParts(d).find(x => x.type === 'timeZoneName');
    if (p) tz.textContent = p.value.replace('GMT+1', 'CET').replace('GMT+2', 'CEST');
  };
  if (clock) { tick(); setInterval(tick, 30000); }



  /* intro otwierające stronę (Home, raz na sesję): gradient, imię, kurtyna w górę */
  let introDone = Promise.resolve();
  const pageIsHome = !!$('.hero h1');
  const playIntro = () => {
    $$('.opn').forEach(x => x.remove()); document.documentElement.classList.remove('opn-on');
    const pl = document.documentElement.lang === 'pl';
    const el = document.createElement('div'); el.className = 'opn'; el.setAttribute('role', 'presentation');
    el.innerHTML = `<div class="opn__w" aria-hidden="true"><span>K</span><span>A</span><span>R</span><span>O</span></div><button type="button" class="opn__skip">${pl ? 'Pomiń' : 'Skip'}</button>`;
    document.body.appendChild(el); document.documentElement.classList.add('opn-on');
    return new Promise(res => {
      let ended = false;
      const end = () => { if (ended) return; ended = true; el.classList.add('out'); setTimeout(() => { el.remove(); document.documentElement.classList.remove('opn-on'); }, 1100); setTimeout(res, 500); };
      /* litery: K lewy dół, A prawy dół, R prawy góra, O lewy góra; co "cyk" o jeden róg zgodnie z zegarem */
      const W = innerWidth, H = innerHeight, pad = Math.max(16, W * .025);
      const L = [...el.querySelectorAll('.opn__w span')];
      const pos = L.map((s, i) => {
        const r = s.getBoundingClientRect(), right = W - pad - r.width - r.left, top = pad - r.top, left = pad - r.left;
        const TL = [left, top], TR = [right, top], BR = [right, 0], Z = [0, 0];
        return [[Z], [BR, Z], [TR, BR, Z], [TL, TR, BR, Z]][i];
      });
      const set = (i, p) => { L[i].style.translate = p[0] + 'px ' + p[1] + 'px'; };
      L.forEach((s, i) => set(i, pos[i][0]));
      el.getBoundingClientRect();
      el.classList.add('go');
      [1000, 2200, 3400].forEach((ms, k) => setTimeout(() => { for (let i = 1; i < 4; i++) if (k + 1 < pos[i].length) set(i, pos[i][k + 1]); }, ms));
      setTimeout(end, 4900);
      el.addEventListener('click', end);
    });
  };
  if (pageIsHome && !reduce) {
    let seen = false;
    try { seen = !!sessionStorage.getItem('introSeen'); if (!seen) sessionStorage.setItem('introSeen', '1'); } catch (e) {}
    if (!seen) introDone = playIntro();
  }

  /* hero: nagłówek słowo po słowie */
  const h1 = $('.hero h1');
  if (h1 && !reduce) {
    const words = h1.textContent.trim().split(/\s+/);
    h1.setAttribute('aria-label', words.join(' '));
    const brAt = h1.querySelector('br.hbr') ? h1.innerHTML.split(/<br[^>]*>/)[0].replace(/<[^>]+>/g, ' ').trim().split(/\s+/).length : -1;
    h1.innerHTML = words.map((w, i) => `<span class="w" aria-hidden="true"><span style="--i:${i}">${w}</span></span>` + (i + 1 === brAt ? '<br class="hbr">' : '')).join(' ');
    h1.classList.remove('reveal'); h1.classList.add('split');
    introDone.then(() => requestAnimationFrame(() => requestAnimationFrame(() => h1.classList.add('in'))));
  }

  /* hero: tło lekko podąża za kursorem (desktop) */
  const hbg = $('.hero__bg');
  if (hbg && !reduce && matchMedia('(hover:hover) and (pointer:fine)').matches) {
    let tx = 0, ty = 0, cx = 0, cy = 0, run = false;
    const loop = () => { cx += (tx - cx) * .06; cy += (ty - cy) * .06; hbg.style.setProperty('--px', cx.toFixed(1) + 'px'); hbg.style.setProperty('--py', cy.toFixed(1) + 'px'); if (Math.abs(tx - cx) > .1 || Math.abs(ty - cy) > .1) requestAnimationFrame(loop); else run = false; };
    addEventListener('pointermove', e => { tx = (e.clientX / innerWidth - .5) * -60; ty = (e.clientY / innerHeight - .5) * -40; if (!run) { run = true; requestAnimationFrame(loop); } }, { passive: true });
  }

  /* licznik lat doświadczenia */
  const exp = $('.about__col:nth-child(3) .about__lines span');
  if (exp && !reduce && 'IntersectionObserver' in window) {
    const m = exp.textContent.match(/^(\d+)(.*)$/);
    if (m) {
      const end = +m[1], rest = m[2]; exp.textContent = '0' + rest;
      new IntersectionObserver((es, o) => es.forEach(e => { if (!e.isIntersecting) return; o.disconnect(); const t0 = performance.now(); const st = t => { const p = Math.min(1, (t - t0) / 1200); exp.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + rest; if (p < 1) requestAnimationFrame(st); }; requestAnimationFrame(st); }), { threshold: .6 }).observe(exp);
    }
  }

  /* wszystkie zdjęcia pobieramy od razu; animacje wejścia startują dopiero, gdy obrazy są zdekodowane — bez „wskakiwania” zdjęć w trakcie ruchu */
  $$('img[loading="lazy"]').forEach(i => { i.loading = 'eager'; });
  const imgReady = (el) => {
    const imgs = [...el.querySelectorAll('img')];
    if (!imgs.length) return Promise.resolve();
    const one = (i) => (i.complete ? Promise.resolve() : new Promise(r => { i.addEventListener('load', r, { once: true }); i.addEventListener('error', r, { once: true }); })).then(() => (i.decode ? i.decode().catch(() => {}) : 0));
    return Promise.race([Promise.all(imgs.map(one)), new Promise(r => setTimeout(r, 1500))]);
  };

  /* reveal on scroll */
  const els = $$('.reveal, .reveal-fade');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((es) => es.forEach(e => { if (e.isIntersecting) { const t = e.target; io.unobserve(t); imgReady(t).then(() => t.classList.add('in')); } }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    els.forEach(el => io.observe(el));
  } else els.forEach(el => el.classList.add('in'));

  /* mobile menu */
  const menu = $('#menu'), burger = $('#burger');
  const setMenu = (o) => {
    menu.classList.toggle('open', o);
    menu.setAttribute('aria-hidden', String(!o));
    burger.setAttribute('aria-expanded', String(o));
    document.body.style.overflow = o ? 'hidden' : '';
  };
  burger && burger.addEventListener('click', () => setMenu(true));
  $('#menuClose') && $('#menuClose').addEventListener('click', () => setMenu(false));
  $$('#menu a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  /* client logos marquee: shows only when the logo strip exists */
  const logos = $('#logos'), li = $('#logosImg');
  if (logos && li) {
    const show = () => {
      logos.hidden = false;
      const track = $('.marquee__track', logos), set = $('.marquee__set', logos);
      track.appendChild(set.cloneNode(true));
      $('.marquee__set:last-child img', logos).alt = '';
      const w = li.naturalWidth / (li.naturalWidth > 6000 ? 2 : 1);
      logos.style.setProperty('--dur', Math.max(40, Math.round((li.naturalHeight ? li.naturalWidth / li.naturalHeight : 100) * 0.6)) + 's');
    };
    li.complete ? (li.naturalWidth ? show() : 0) : li.addEventListener('load', show);
  }

  /* skills band: duplicate the set so the loop is seamless */
  const bt = $('#bandTrack');
  if (bt) { const s = $('.band__set', bt); bt.appendChild(s.cloneNode(true)); bt.style.animationDuration = '70s'; }

  /* process carousel */
  const steps = $('#steps'), cards = steps ? $$('.step', steps) : [];
  if (steps) {
    const prev = $('#prev'), next = $('#next');
    const setActive = (i) => cards.forEach((c, k) => c.classList.toggle('is-active', k === i));
    const stepW = () => cards[0].getBoundingClientRect().width + 24;
    const idx = () => Math.round(steps.scrollLeft / stepW());
    const go = (d) => steps.scrollTo({ left: Math.max(0, (idx() + d) * stepW()), behavior: reduce ? 'auto' : 'smooth' });
    const edge = () => { prev.disabled = steps.scrollLeft < 8; next.disabled = steps.scrollLeft + steps.clientWidth >= steps.scrollWidth - 8; };
    prev.addEventListener('click', () => go(-1)); next.addEventListener('click', () => go(1));
    steps.addEventListener('scroll', () => { edge(); }, { passive: true }); edge();
    cards.forEach((c, i) => {
      c.addEventListener('mouseenter', () => setActive(i));
      c.addEventListener('focusin', () => setActive(i));
      c.addEventListener('click', () => setActive(i));
    });
    steps.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); });
    // drag to scroll with the mouse
    let down = false, sx = 0, sl = 0, moved = false;
    steps.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; sl = steps.scrollLeft; });
    addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 4) { moved = true; steps.style.scrollSnapType = 'none'; steps.scrollLeft = sl - dx; } });
    addEventListener('pointerup', () => { if (!down) return; down = false; steps.style.scrollSnapType = ''; if (moved) steps.scrollTo({ left: idx() * stepW(), behavior: 'smooth' }); });
  }

  /* inspiracje: wejście kafelków, głębokie podążanie za kursorem, falujący akcent */
  const insp = $('.insp');
  if (insp && !reduce && matchMedia('(min-width:721px)').matches) {
    const tiles = $$('.tile', insp);
    tiles.forEach((t, i) => t.style.setProperty('--i', i));
    insp.classList.add('insp--anim');
    if ('IntersectionObserver' in window) new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { o.disconnect(); imgReady(insp).then(() => insp.classList.add('in')); } }), { threshold: .25 }).observe(insp);
    else insp.classList.add('in');
    const st = tiles.map((t, i) => ({ t, k: (parseFloat(getComputedStyle(t).getPropertyValue('--s')) || 120) / 120 * 34 + (i % 3) * 6, x: 0, y: 0 }));
    let tx = 0, ty = 0, run = false;
    const loop = () => { let moving = false; st.forEach(o => { const gx = -tx * o.k, gy = -ty * o.k; o.x += (gx - o.x) * .08; o.y += (gy - o.y) * .08; if (Math.abs(gx - o.x) > .1 || Math.abs(gy - o.y) > .1) moving = true; o.t.style.setProperty('--px', o.x.toFixed(1) + 'px'); o.t.style.setProperty('--py', o.y.toFixed(1) + 'px'); }); if (moving) requestAnimationFrame(loop); else run = false; };
    insp.addEventListener('pointermove', e => { const r = insp.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width - .5; ty = (e.clientY - r.top) / r.height - .5; if (!run) { run = true; requestAnimationFrame(loop); } });
    insp.addEventListener('pointerleave', () => { tx = 0; ty = 0; if (!run) { run = true; requestAnimationFrame(loop); } });
  }

  /* About: How I work */
  const hiw = $('#hiw');
  if (hiw) {
    const items = $$('.hiw__s', hiw), dot = $('.hiw__line i');
    const place = () => { const a = $('.hiw__s.is-active', hiw), box = hiw.parentElement; if (!a || !dot || !getComputedStyle(dot.parentElement).display.match(/block|flex/)) return;
      dot.style.top = (a.querySelector('.hiw__n').getBoundingClientRect().top - dot.parentElement.getBoundingClientRect().top + 9) + 'px'; };
    /* kropka śledzi numer klatka po klatce, dopóki trwa animacja rozwijania (bez osobnego przejścia = bez „skoku”) */
    let raf = 0;
    const follow = () => { cancelAnimationFrame(raf); const t0 = performance.now(); const step = () => { place(); if (performance.now() - t0 < 760) raf = requestAnimationFrame(step); }; raf = requestAnimationFrame(step); };
    const set = (i) => { items.forEach((it, k) => { it.classList.toggle('is-active', k === i); it.querySelector('button').setAttribute('aria-expanded', k === i); }); follow(); };
    let cur = 0, timer = null, touched = false;
    items.forEach((it, i) => { const b = it.querySelector('button'); b.addEventListener('click', () => { touched = true; clearInterval(timer); if (pinned) { scrollTo({ top: sec.getBoundingClientRect().top + scrollY + i * SEG + 8, behavior: reduce ? 'auto' : 'smooth' }); return; } cur = i; set(i); }); b.addEventListener('mouseenter', () => { if (!pinned && matchMedia('(hover:hover)').matches) { touched = true; clearInterval(timer); cur = i; set(i); } }); });
    /* desktop: scroll-driven. The section pins and the active step changes every ~200px of scroll (about two wheel clicks) */
    const SEG = 200, sec = hiw.closest('.hiw'), inner = sec && sec.firstElementChild;
    const pinOn = () => !reduce && innerWidth > 720;
    let pinned = false;
    const layout = () => {
      const on = pinOn();
      if (on !== pinned) { pinned = on; sec.classList.toggle('hiw--pin', on); if (on) { clearInterval(timer); touched = true; } }
      sec.style.height = on ? (inner.offsetHeight + SEG * items.length) + 'px' : '';
    };
    const onScroll = () => {
      if (!pinned) return;
      const sc = Math.max(0, -sec.getBoundingClientRect().top);
      const i = Math.min(items.length - 1, Math.floor(sc / SEG));
      if (i !== cur) { cur = i; set(i); }
    };
    if (sec && inner) { layout(); addEventListener('resize', layout); addEventListener('scroll', onScroll, { passive: true }); addEventListener('load', layout); }
    if (!reduce && !pinned && 'IntersectionObserver' in window) {
      new IntersectionObserver((es) => es.forEach(e => { clearInterval(timer); if (e.isIntersecting && !touched) timer = setInterval(() => { cur = (cur + 1) % items.length; set(cur); }, 4500); }), { threshold: .5 }).observe(hiw);
    }
    addEventListener('resize', place); addEventListener('load', place); place();
  }

  /* About: FAQ accordion */
  $$('.faq__i').forEach(it => { const b = $('button', it); b.addEventListener('click', () => { const open = !it.classList.contains('is-open'); $$('.faq__i').forEach(o => { o.classList.remove('is-open'); $('button', o).setAttribute('aria-expanded', 'false'); }); if (open) { it.classList.add('is-open'); b.setAttribute('aria-expanded', 'true'); } }); });

  /* KARO LAB: scale tile illustrations with their column */
  const lts = $$('.lt');
  if (lts.length) {
    const fit = () => lts.forEach(t => { const i = t.firstElementChild; if (i && t.clientWidth) i.style.transform = `scale(${t.clientWidth / 281})`; });
    fit(); addEventListener('resize', fit); addEventListener('load', fit);
    if ('ResizeObserver' in window) { const ro = new ResizeObserver(fit); lts.forEach(t => ro.observe(t)); }
  }

  /* ——— więcej ruchu ——— */
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  if (!reduce) {
    /* pasek postępu przewijania */
    const bar = document.createElement('div'); bar.className = 'sp'; bar.setAttribute('aria-hidden', 'true'); document.body.appendChild(bar);
    /* nagłówek chowa się przy scrollu w dół */
    const nav = $('.nav'), hbgS = $('.hero__bg'); let lastY = scrollY, tick2 = false;
    const onScroll = () => {
      const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${h > 0 ? Math.min(1, y / h) : 0})`;
      if (nav) { const menuOpen = document.body.classList.contains('menu-open') || $('.menu.open'); nav.classList.toggle('nav--hide', y > 240 && y > lastY + 4 && !menuOpen); if (y < lastY - 4 || y < 240) nav.classList.remove('nav--hide'); }
      if (hbgS && y < innerHeight * 1.2) hbgS.style.setProperty('--sy', (y * .22).toFixed(1) + 'px');
      lastY = y; tick2 = false;
    };
    addEventListener('scroll', () => { if (!tick2) { tick2 = true; requestAnimationFrame(onScroll); } }, { passive: true });
    onScroll();
    /* nagłówki sekcji słowo po słowie */
    const heads = $$('.h2, .asec__l h2, .process__head h2, .testi__head h2').filter(h => h.children.length === 0);
    if (heads.length && 'IntersectionObserver' in window) {
      const hio = new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); o.unobserve(e.target); } }), { threshold: .4 });
      heads.forEach(h => { const w = h.textContent.trim().split(/\s+/); h.setAttribute('aria-label', w.join(' ')); h.innerHTML = w.map((t, i) => `<span class="w" aria-hidden="true"><span style="--i:${i}">${t}</span></span>`).join(' '); h.classList.add('sp-h'); hio.observe(h); });
    }
  }
  if (!reduce && fine) {
    /* magnetyczne przyciski */
    $$('.btn').forEach(b => {
      if (b.closest('.card__bar') && !b.closest('.card--text')) return;
      b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.translate = `${((e.clientX - r.left) / r.width - .5) * 10}px ${((e.clientY - r.top) / r.height - .5) * 8}px`; });
      b.addEventListener('pointerleave', () => { b.style.translate = ''; });
    });
    /* kursor „View” na kartach portfolio */
    const cards = $$('.card:not(.card--text)');
    if (cards.length) {
      const cur = document.createElement('div'); cur.className = 'cur'; cur.setAttribute('aria-hidden', 'true'); cur.textContent = document.documentElement.lang === 'pl' ? 'Zobacz' : 'View'; document.body.appendChild(cur);
      let cx = 0, cy = 0, x = 0, y = 0, on = false, run2 = false;
      const lp = () => { x += (cx - x) * .2; y += (cy - y) * .2; cur.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%) scale(${on ? 1 : .4})`; if (on || Math.abs(cx - x) > .5 || Math.abs(cy - y) > .5) requestAnimationFrame(lp); else run2 = false; };
      cards.forEach(c => {
        c.addEventListener('pointerenter', e => { cx = x = e.clientX; cy = y = e.clientY; on = true; cur.classList.add('on'); if (!run2) { run2 = true; requestAnimationFrame(lp); } });
        c.addEventListener('pointermove', e => { cx = e.clientX; cy = e.clientY; });
        c.addEventListener('pointerleave', () => { on = false; cur.classList.remove('on'); });
      });
    }
  }
})();
