/* KARO LAB — client-side motion-blur tool. Images never leave the browser. */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const modal = $('#lab');
  if (!modal) return;

  const MAX_PREVIEW = 1100, MAX_EXPORT = 4096, MAX_BYTES = 40 * 1024 * 1024;
  const DEF = () => ({
    mode: 'camera', view: 'ba', fmt: 'jpeg', split: .5,
    cam: { dir: 'h', int: 'medium', len: 48, angle: 0, mix: 20 },
    lay: { dir: 'r', dist: 64, n: 5, op: 45, blur: 12, vis: 70, angle: 0 },
    film: { grain: 30, warm: 20, contrast: 10 }
  });
  let S = DEF(), img = null, name = '', nw = 0, nh = 0, pw = 0, ph = 0, raf = 0, lastFocus = null, closeT = 0;

  const mq = matchMedia('(max-width:900px)');
  const hist = [], snap = () => JSON.stringify({ mode: S.mode, cam: S.cam, lay: S.lay, film: S.film });
  let last = null;
  const syncUndo = () => { const u = $('[data-lb-undo]', modal); if (u) u.disabled = !hist.length; };
  const commit = () => { const n = snap(); if (n === last) return; if (last !== null) { hist.push(last); if (hist.length > 60) hist.shift(); } last = n; syncUndo(); };
  const undo = () => {
    if (!hist.length) return;
    const p = JSON.parse(hist.pop()); S.mode = p.mode; S.cam = p.cam; S.lay = p.lay; S.film = p.film;
    last = snap(); syncUndo(); syncUI(); schedule();
  };
  const stage = $('.lb-stage', modal), cBefore = $('#lbBefore'), cAfter = $('#lbAfter'), handle = $('.lb-handle', modal);
  const zone = $('.lb-drop', modal), file = $('#lbFile'), meta = $('#lbMeta'), err = $('#lbErr');
  const ctxB = cBefore.getContext('2d'), ctxA = cAfter.getContext('2d', { willReadFrequently: true });

  /* ---------- open / close ---------- */
  const open = (mode) => {
    clearTimeout(closeT);
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.documentElement.classList.add('lb-lock');
    requestAnimationFrame(() => modal.classList.add('is-in'));
    if (mode) { S.mode = mode; syncUI(); if (img) schedule(); }
    setTimeout(() => { const w = $('.lb-win', modal); w.tabIndex = -1; w.focus({ preventScroll: true }); }, 30);
    if (img) fit();
  };
  const close = () => {
    modal.classList.remove('is-in');
    document.documentElement.classList.remove('lb-lock');
    closeT = setTimeout(() => { modal.hidden = true; setTool(''); zReset(true); }, 260);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
    if (location.hash === '#lab') history.replaceState(null, '', location.pathname + location.search);
  };
  $$('[data-lab-open]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); open(b.dataset.labOpen || null); }));
  $('.lb-close', modal).addEventListener('click', close);
  modal.addEventListener('mousedown', e => { if (e.target === modal) close(); });
  addEventListener('keydown', e => {
    if (modal.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key === 'Tab') {
      const f = $$('button:not([disabled]),input:not([disabled]),a[href],[tabindex="0"]', modal).filter(x => x.offsetParent !== null);
      if (!f.length) return;
      const a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });
  if (location.hash === '#lab') open();

  /* ---------- file loading ---------- */
  const T = (en, pl) => document.documentElement.lang === 'pl' ? pl : en;
  const showErr = (m) => { err.textContent = m || ''; err.hidden = !m; };
  const load = (f) => {
    showErr('');
    if (!f) return;
    if (!/^image\/(jpeg|png|webp)$/.test(f.type)) return showErr(T('Please choose a JPG, PNG or WEBP image.','Wybierz zdjęcie w formacie JPG, PNG lub WEBP.'));
    if (f.size > MAX_BYTES) return showErr(T('This file is too large. Please choose an image under 40 MB.','Plik jest za duży. Wybierz zdjęcie mniejsze niż 40 MB.'));
    const url = URL.createObjectURL(f), im = new Image();
    im.onload = () => {
      URL.revokeObjectURL(url);
      img = im; name = f.name; nw = im.naturalWidth; nh = im.naturalHeight;
      modal.classList.add('has-img');
      $('.lb-controls', modal).classList.remove('is-empty');
      meta.textContent = `${f.name.length > 26 ? f.name.slice(0, 23) + '…' : f.name} · ${nw} × ${nh}`;
      zReset(true); S.view = 'result'; applyView(); hist.length = 0; last = snap(); syncUndo();
      fit(); drawBefore(); schedule();
      pill(T('Hold the image to see the original','Przytrzymaj zdjęcie, by zobaczyć oryginał'), 3200);
    };
    im.onerror = () => { URL.revokeObjectURL(url); showErr(T('This image could not be opened. Try another file.','Nie udało się otworzyć zdjęcia. Spróbuj użyć innego pliku.')); };
    im.src = url;
  };
  file.addEventListener('change', () => { load(file.files[0]); file.value = ''; });
  $$('[data-lb-choose]', modal).forEach(b => b.addEventListener('click', () => file.click()));
  ['dragenter', 'dragover'].forEach(t => modal.addEventListener(t, e => { e.preventDefault(); zone.classList.add('is-over'); }));
  ['dragleave', 'drop'].forEach(t => modal.addEventListener(t, e => { e.preventDefault(); if (t === 'drop' || e.target === modal) zone.classList.remove('is-over'); }));
  modal.addEventListener('drop', e => { const f = e.dataTransfer && e.dataTransfer.files[0]; load(f); });

  /* ---------- sizing ---------- */
  const fit = () => {
    if (!img) return;
    const box = $('.lb-stagewrap', modal), bw = box.clientWidth, bh = box.clientHeight;
    const r = nw / nh; let w = bw, h = w / r;
    if (h > bh) { h = bh; w = h * r; }
    stage.style.width = Math.floor(w) + 'px'; stage.style.height = Math.floor(h) + 'px';
    const k = Math.min(1, MAX_PREVIEW / Math.max(nw, nh));
    pw = Math.round(nw * k); ph = Math.round(nh * k);
    zClamp();
    if (cAfter.width !== pw) { cBefore.width = cAfter.width = pw; cBefore.height = cAfter.height = ph; drawBefore(); schedule(); }
  };
  addEventListener('resize', () => { if (!modal.hidden) fit(); });

  /* ---------- rendering ---------- */
  const drawBefore = () => { if (img) { ctxB.clearRect(0, 0, pw, ph); ctxB.drawImage(img, 0, 0, pw, ph); } };
  const rad = d => d * Math.PI / 180;
  const LAYV = { r: [1, 0], l: [-1, 0], u: [0, -1], d: [0, 1], ur: [Math.SQRT1_2, -Math.SQRT1_2] };

  function render(ctx, w, h) {
    const L = Math.max(w, h), c = S.cam, y = S.lay;
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none';
    ctx.clearRect(0, 0, w, h); ctx.drawImage(img, 0, 0, w, h);
    if (S.mode === 'camera') {
      const len = c.len * 0.002 * L, a = rad(c.angle);
      if (len > 0.5) {
        const steps = Math.min(56, Math.max(3, Math.round(len / 2))), dx = Math.cos(a), dy = Math.sin(a);
        ctx.clearRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        for (let i = 1; i <= steps; i++) {
          const t = (i / steps - .5) * len;
          ctx.globalAlpha = 1 / (i + 1);
          ctx.drawImage(img, dx * t, dy * t, w, h);
        }
        ctx.globalAlpha = c.mix / 100; ctx.drawImage(img, 0, 0, w, h);
      }
    } else {
      const v = y.dir === 'custom' ? [Math.cos(rad(y.angle)), -Math.sin(rad(y.angle))] : LAYV[y.dir];
      const dist = y.dist * L / 1000, hasF = 'filter' in ctx;
      for (let i = y.n; i >= 1; i--) {
        const o = dist * i / y.n;
        ctx.globalAlpha = y.op / 100 * (1 - (i - 1) / (y.n + 1) * .5);
        if (hasF) ctx.filter = `blur(${(y.blur * L / 1000 * (i / y.n)).toFixed(2)}px)`;
        ctx.drawImage(img, v[0] * o, v[1] * o, w, h);
      }
      ctx.filter = 'none'; ctx.globalAlpha = y.vis / 100; ctx.drawImage(img, 0, 0, w, h);
    }
    ctx.restore();
    film(ctx, w, h);
  }
  function film(ctx, w, h) {
    const f = S.film; if (!f.grain && !f.warm && !f.contrast) return;
    const id = ctx.getImageData(0, 0, w, h), d = id.data;
    const c = 1 + f.contrast / 100 * .5, wr = f.warm / 100, g = f.grain / 100 * 46;
    const gs = Math.max(1, Math.round(Math.max(w, h) / 1400));
    const cl = v => v < 0 ? 0 : v > 255 ? 255 : v;
    for (let i = 0; i < d.length; i += 4) {
      const n = g ? (Math.random() - .5) * 2 * g : 0;
      d[i] = cl((d[i] - 128) * c + 128 + wr * 20 + n);
      d[i + 1] = cl((d[i + 1] - 128) * c + 128 + wr * 6 + n);
      d[i + 2] = cl((d[i + 2] - 128) * c + 128 - wr * 20 + n);
    }
    ctx.putImageData(id, 0, 0);
  }
  const schedule = () => { if (!img || raf) return; raf = requestAnimationFrame(() => { raf = 0; render(ctxA, pw, ph); }); };

  /* ---------- view + split ---------- */
  const setSplit = (p) => {
    S.split = Math.max(.02, Math.min(.98, p));
    stage.style.setProperty('--split', (S.split * 100) + '%');
    handle.setAttribute('aria-valuenow', Math.round(S.split * 100));
  };
  const applyView = () => {
    stage.dataset.view = S.view;
    $$('[data-lb-view]', modal).forEach(b => b.setAttribute('aria-pressed', b.dataset.lbView === S.view));
  };
  let drag = false;
  const move = e => { const r = stage.getBoundingClientRect(); setSplit((e.clientX - r.left) / r.width); };
  stage.addEventListener('pointerdown', e => { if (S.view !== 'ba' || !img) return; drag = true; stage.setPointerCapture(e.pointerId); move(e); });
  stage.addEventListener('pointermove', e => { if (drag) move(e); });
  ['pointerup', 'pointercancel'].forEach(t => stage.addEventListener(t, () => { drag = false; }));
  handle.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') { setSplit(S.split - .03); e.preventDefault(); } if (e.key === 'ArrowRight') { setSplit(S.split + .03); e.preventDefault(); } });
  $$('[data-lb-view]', modal).forEach(b => b.addEventListener('click', () => { S.view = b.dataset.lbView; applyView(); }));

  /* ---------- mobile: przytrzymaj zdjęcie = oryginał (jak w Lightroom) ---------- */
  const wrap = $('.lb-stagewrap', modal), pl = document.createElement('span');
  pl.className = 'lb-pill'; pl.setAttribute('aria-hidden', 'true'); wrap.appendChild(pl);
  let plT = 0;
  function pill(txt, ms) { pl.textContent = txt; pl.classList.add('on'); clearTimeout(plT); if (ms) plT = setTimeout(() => pl.classList.remove('on'), ms); }
  const unpill = () => { clearTimeout(plT); pl.classList.remove('on'); };
  let holding = false;
  let holdT = 0;
  const startHold = () => { holding = true; stage.dataset.view = 'original'; pill(T('Original', 'Oryginał')); };
  stage.addEventListener('pointerdown', e => {
    if (!img || S.view !== 'result' || ptrs.size > 1) return;
    clearTimeout(holdT); holdT = setTimeout(startHold, 180);
  });
  const release = () => { clearTimeout(holdT); if (!holding) return; holding = false; applyView(); unpill(); };
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(t => stage.addEventListener(t, release));
  stage.addEventListener('contextmenu', e => e.preventDefault());

  /* ---------- zoom (jak w Lightroom): kółko / pinch / podwójne kliknięcie, przeciąganie = przesuwanie ---------- */
  const Z = { s: 1, x: 0, y: 0 }, ptrs = new Map();
  const zc = document.createElement('div');
  zc.className = 'lb-zoom';
  zc.innerHTML = '<button type="button" data-z="out" aria-label="' + T('Zoom out', 'Oddal') + '">−</button><button type="button" data-z="fit" class="lb-zv" aria-label="' + T('Fit to screen', 'Dopasuj do ekranu') + '">100%</button><button type="button" data-z="in" aria-label="' + T('Zoom in', 'Przybliż') + '">+</button>';
  wrap.appendChild(zc);
  const zv = $('.lb-zv', zc);
  /* f = ile px ekranu na 1 px zdjęcia w widoku „Zmieść”; procenty w menu to prawdziwe % pikseli (jak w Lightroom) */
  const zf = () => (stage.offsetWidth / nw) || 1;
  const zMin = () => Math.min(1, 0.06 / zf()), zMax = () => Math.max(8, 16 / zf());
  const zPct = () => Math.round(Z.s * zf() * 100);
  /* desktop: wybór powiększenia pod zdjęciem – „Zmieść 100% ⌄” */
  const zm = document.createElement('div'); zm.className = 'lb-zm';
  zm.innerHTML = '<button type="button" class="lb-zt" aria-haspopup="true" aria-expanded="false"><span></span><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button><ul class="lb-zl" role="menu" hidden></ul>';
  const zl = $('.lb-zt span', zm), zt = $('.lb-zt', zm), zlist = $('.lb-zl', zm);
  $('.lb-bar', modal).insertBefore(zm, $('.lb-bar', modal).firstChild);
  const zmClose = () => { zlist.hidden = true; zt.setAttribute('aria-expanded', 'false'); };
  const CHK = '<svg class="lb-ck" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>';
  const zBuild = () => {
    const fp = Math.round(zf() * 100), cur = zPct();
    const low = [...new Set([6, 12, 25, 33, 50, 66, ...(fp < 100 ? [fp] : [])])].filter(p => p < 100).sort((a, b) => a - b);
    const grp = [low, [100], [200, 300, 400, 800, 1600]];
    const it = (p, lab, k) => '<li><button type="button" role="menuitemradio" data-zp="' + p + '"' + (k ? ' aria-checked="true" class="on"' : '') + '><span>' + lab + '</span>' + (k ? CHK : '') + '</button></li>';
    const sel = grp.flat().includes(cur) ? cur : -1;
    zlist.innerHTML = grp.map(g => g.map(p => it(p, p + '%', p === sel)).join('')).join('<li class="sep" role="separator"></li>') +
      '<li class="sep" role="separator"></li>' + '<li><button type="button" role="menuitem" data-zp="fit"><span>' + T('Fit', 'Zmieść') + '</span></button></li><li><button type="button" role="menuitem" data-zp="fill"><span>' + T('Fill', 'Wypełnij') + '</span></button></li>';
  };
  zt.addEventListener('click', () => { const o = zlist.hidden; if (o) zBuild(); zlist.hidden = !o; zt.setAttribute('aria-expanded', String(o)); });
  zlist.addEventListener('click', e => {
    const b = e.target.closest('[data-zp]'); if (!b || !img) return;
    zmClose(); zSmooth();
    const v = b.dataset.zp, [cx, cy] = zCenter();
    if (v === 'fit') zReset();
    else { Z.x = Z.y = 0; let s = v === 'fill' ? Math.max(wrap.clientWidth / stage.offsetWidth, wrap.clientHeight / stage.offsetHeight) : +v / 100 / zf(); Z.s = Math.min(zMax(), Math.max(zMin(), s)); zClamp(); }
  });
  document.addEventListener('pointerdown', e => { if (!zlist.hidden && !e.target.closest('.lb-zm')) zmClose(); });
  function zClamp() {
    const w = stage.offsetWidth * Z.s, h = stage.offsetHeight * Z.s;
    const mx = Math.max(0, (w - wrap.clientWidth) / 2), my = Math.max(0, (h - wrap.clientHeight) / 2);
    Z.x = Math.min(mx, Math.max(-mx, Z.x)); Z.y = Math.min(my, Math.max(-my, Z.y));
    if (Math.abs(Z.s - 1) < 0.001) { Z.s = 1; Z.x = Z.y = 0; }
    stage.style.transform = Z.s === 1 ? '' : 'translate(' + Z.x + 'px,' + Z.y + 'px) scale(' + Z.s + ')';
    zv.textContent = zPct() + '%';
    if (zl) zl.textContent = Z.s === 1 ? T('Fit', 'Zmieść') + ' ' + zPct() + '%' : zPct() + '%';
    wrap.classList.toggle('is-zoomed', Z.s !== 1);
  }
  function zReset(now) { Z.s = 1; Z.x = Z.y = 0; if (now) stage.classList.remove('zt'); zClamp(); }
  const zSmooth = () => { stage.classList.add('zt'); clearTimeout(zSmooth.t); zSmooth.t = setTimeout(() => stage.classList.remove('zt'), 300); };
  const zCenter = () => { const r = wrap.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  /* przybliż do ns tak, by punkt (px,py) zostal pod kursorem */
  function zoomAt(ns, px, py) {
    ns = Math.min(zMax(), Math.max(zMin(), ns));
    const [cx, cy] = zCenter();
    Z.x = (px - cx) - ((px - cx) - Z.x) * ns / Z.s; Z.y = (py - cy) - ((py - cy) - Z.y) * ns / Z.s; Z.s = ns; zClamp();
  }
  const zStep = f => { if (!img) return; const [cx, cy] = zCenter(); zSmooth(); zoomAt(Z.s * f, cx, cy); };
  zc.addEventListener('click', e => {
    const b = e.target.closest('[data-z]'); if (!b || !img) return;
    if (b.dataset.z === 'in') zStep(1.5); else if (b.dataset.z === 'out') zStep(1 / 1.5); else { zSmooth(); zReset(); }
  });
  zc.addEventListener('pointerdown', e => e.stopPropagation());
  wrap.addEventListener('wheel', e => {
    if (!img || modal.hidden) return;
    e.preventDefault(); stage.classList.remove('zt');
    zoomAt(Z.s * Math.exp(-e.deltaY * (e.ctrlKey ? 0.012 : 0.0018)), e.clientX, e.clientY);
  }, { passive: false });
  let g = null, lastTap = null;
  const gStart = () => {
    const p = [...ptrs.values()], m = p.length > 1 ? [(p[0].x + p[1].x) / 2, (p[0].y + p[1].y) / 2] : [p[0].x, p[0].y];
    g = { s: Z.s, x: Z.x, y: Z.y, mx: m[0], my: m[1], d: p.length > 1 ? Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) : 0, moved: false, n: p.length };
  };
  stage.addEventListener('pointerdown', e => {
    if (!img) return;
    try { getSelection().removeAllRanges(); } catch (_) {}
    e.preventDefault();
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY });
    try { stage.setPointerCapture(e.pointerId); } catch (_) {}
    stage.classList.remove('zt');
    if (ptrs.size > 1) release();
    gStart();
  });
  stage.addEventListener('pointermove', e => {
    const p = ptrs.get(e.pointerId); if (!p || !g) return;
    p.x = e.clientX; p.y = e.clientY;
    const a = [...ptrs.values()];
    if (a.length > 1) {
      g.moved = true;
      const mx = (a[0].x + a[1].x) / 2, my = (a[0].y + a[1].y) / 2, d = Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y);
      const ns = Math.min(zMax(), Math.max(zMin(), g.s * d / (g.d || d))), [cx, cy] = zCenter();
      Z.x = (mx - cx) - ((g.mx - cx) - g.x) * ns / g.s; Z.y = (my - cy) - ((g.my - cy) - g.y) * ns / g.s; Z.s = ns; zClamp();
    } else if (Z.s !== 1) {
      if (!g.moved && Math.hypot(p.x - p.x0, p.y - p.y0) < 6) return;
      if (!g.moved) release();
      g.moved = true; clearTimeout(holdT);
      Z.x = g.x + (p.x - g.mx); Z.y = g.y + (p.y - g.my); zClamp();
    } else if (Math.hypot(p.x - p.x0, p.y - p.y0) > 10) g.moved = true;
  });
  const pEnd = e => {
    const p = ptrs.get(e.pointerId); if (!p) return;
    const wasMoved = g && g.moved, single = g && g.n === 1;
    ptrs.delete(e.pointerId);
    if (ptrs.size) { gStart(); return; }
    g = null;
    if (e.type !== 'pointerup' || wasMoved || !single || holding) { lastTap = null; return; }
    const t = Date.now();
    if (lastTap && t - lastTap.t < 320 && Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 30) {
      lastTap = null; clearTimeout(holdT); zSmooth();
      if (Math.abs(Z.s - 1) > 0.01) zReset(); else zoomAt(2.5, e.clientX, e.clientY);
    } else lastTap = { t, x: e.clientX, y: e.clientY };
  };
  ['pointerup', 'pointercancel'].forEach(t => stage.addEventListener(t, pEnd));
  addEventListener('keydown', e => {
    if (modal.hidden || !img || e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA)$/.test((e.target.tagName || ''))) return;
    if (e.key === '+' || e.key === '=') { e.preventDefault(); zStep(1.5); }
    else if (e.key === '-' || e.key === '_') { e.preventDefault(); zStep(1 / 1.5); }
    else if (e.key === '0') { e.preventDefault(); zSmooth(); zReset(); }
  });
  /* desktop: „Zmień zdjęcie” na dole prawego panelu (ta sama ikona co na mobile) */
  const rb = document.createElement('button');
  rb.type = 'button'; rb.className = 'lb-replace';
  const ic = $('.lb-add svg', modal);
  rb.innerHTML = (ic ? ic.outerHTML : '') + '<span>' + T('Replace image', 'Zmień zdjęcie') + '</span>';
  rb.addEventListener('click', () => file.click());
  $('.lb-side', modal).appendChild(rb);
  $('[data-lb-undo]', modal).addEventListener('click', undo);
  /* klawisz \ = podgląd oryginału (jak w Lightroom) */
  const hk = e => e.key === '\\' && !modal.hidden && img && !e.repeat;
  document.addEventListener('keydown', e => { if (hk(e)) { holding = true; stage.dataset.view = 'original'; pill(T('Original', 'Oryginał')); } });
  document.addEventListener('keyup', e => { if (e.key === '\\') release(); });
  /* panel eksportu zamyka się po kliknięciu poza nim */
  document.addEventListener('pointerdown', e => {
    if (modal.hidden || side.dataset.tool !== 'export') return;
    if (e.target.closest('.lb-foot') || e.target.closest('[data-lb-tool="export"]')) return;
    setTool('');
  });
  document.addEventListener('keydown', e => {
    if (modal.hidden || !(e.ctrlKey || e.metaKey) || e.shiftKey || e.key.toLowerCase() !== 'z') return;
    e.preventDefault(); undo();
  });

  /* ---------- controls ---------- */
  const INT = { subtle: 20, medium: 48, strong: 75, extreme: 100 };
  const DIRA = { h: 0, v: 90, d: 45 };
  const fill = (inp) => { const mn = +inp.min, mx = +inp.max; inp.style.setProperty('--p', ((inp.value - mn) / (mx - mn) * 100) + '%'); };
  function syncUI() {
    $$('[data-lb-mode]', modal).forEach(b => b.setAttribute('aria-pressed', b.dataset.lbMode === S.mode));
    $$('[data-lb-panel]', modal).forEach(p => { p.hidden = p.dataset.lbPanel !== S.mode; });
    $$('input[data-g]', modal).forEach(i => { i.value = S[i.dataset.g][i.dataset.k]; $('output', i.closest('.lb-sl')).textContent = i.value + (i.dataset.u || ''); fill(i); });
    $$('button[data-g]', modal).forEach(b => b.setAttribute('aria-pressed', String(S[b.dataset.g][b.dataset.k]) === b.dataset.v));
    $$('[data-lb-fmt]', modal).forEach(b => b.setAttribute('aria-pressed', b.dataset.lbFmt === S.fmt));
    const ca = $('[data-lb-customangle]', modal); if (ca) ca.hidden = S.lay.dir !== 'custom';
    applyView(); setSplit(S.split); applyAcc();
  }
  $$('[data-lb-mode]', modal).forEach(b => b.addEventListener('click', () => { S.mode = b.dataset.lbMode; syncUI(); schedule(); commit(); }));

  /* ---------- pasek narzędzi (mobile): jedna funkcja naraz ---------- */
  const side = $('.lb-side', modal);
  function setTool(t) {
    side.dataset.tool = t;
    $$('[data-lb-tool]', modal).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lbTool === t)));
    if (t === 'camera' || t === 'layer') { S.mode = t; syncUI(); schedule(); commit(); }
    requestAnimationFrame(() => { if (img) fit(); });
  }
  $$('[data-lb-tool]', modal).forEach(b => b.addEventListener('click', () => setTool(side.dataset.tool === b.dataset.lbTool ? '' : b.dataset.lbTool)));
  /* ---------- desktop: sekcje rozwijane (accordion) jak w Lightroom ---------- */
  const secs = [['camera', $('[data-lb-panel="camera"]', modal)], ['layer', $('[data-lb-panel="layer"]', modal)], ['film', $('[data-lb-film]', modal)]];
  const ttl = document.createElement('p'); ttl.className = 'lb-edit'; ttl.textContent = T('Edit', 'Edycja');
  $('.lb-scroll', modal).before(ttl);
  let openSec = 'camera';
  secs.forEach(([k, el]) => {
    const h = document.createElement('button'); h.type = 'button'; h.className = 'lb-acch'; h.dataset.acc = k;
    const label = k === 'film' ? $('.lb-gl--up', el).textContent : $('[data-lb-mode="' + k + '"]', modal).textContent;
    h.innerHTML = '<span></span><i aria-hidden="true"></i>'; h.firstChild.textContent = label;
    el.classList.add('lb-accb'); el.before(h);
    h.addEventListener('click', () => {
      if (openSec === k && (k === 'film' || S.mode === k)) openSec = null;
      else { openSec = k; if (k !== 'film' && S.mode !== k) { S.mode = k; syncUI(); schedule(); commit(); } }
      applyAcc();
    });
  });
  function applyAcc() {
    if ((openSec === 'camera' || openSec === 'layer') && openSec !== S.mode) openSec = S.mode;
    secs.forEach(([k, el]) => {
      const open = openSec === k;
      el.classList.toggle('is-closed', !open);
      const h = $('[data-acc="' + k + '"]', modal);
      h.setAttribute('aria-expanded', String(open));
      h.classList.toggle('is-active', k !== 'film' && S.mode === k);
    });
  }
  $$('input[data-g]', modal).forEach(i => i.addEventListener('input', () => {
    const g = i.dataset.g, k = i.dataset.k; S[g][k] = +i.value;
    if (g === 'cam' && k === 'angle') S.cam.dir = 'custom';
    if (g === 'cam' && k === 'len') S.cam.int = Object.keys(INT).find(n => INT[n] === +i.value) || '';
    syncUI(); schedule();
  }));
  $$('input[data-g]', modal).forEach(i => i.addEventListener('change', commit));
  $$('button[data-g]', modal).forEach(b => b.addEventListener('click', () => {
    const g = b.dataset.g, k = b.dataset.k, v = b.dataset.v; S[g][k] = v;
    if (g === 'cam' && k === 'dir' && DIRA[v] !== undefined) S.cam.angle = DIRA[v];
    if (g === 'cam' && k === 'int') S.cam.len = INT[v];
    syncUI(); schedule(); commit();
  }));
  $$('[data-lb-fmt]', modal).forEach(b => b.addEventListener('click', () => { S.fmt = b.dataset.lbFmt; syncUI(); }));
  $('[data-lb-reset]', modal).addEventListener('click', () => { const keep = { view: S.view }; S = DEF(); S.view = keep.view; syncUI(); schedule(); commit(); });

  /* ---------- export ---------- */
  $('[data-lb-download]', modal).addEventListener('click', () => {
    if (!img) return;
    const k = Math.min(1, MAX_EXPORT / Math.max(nw, nh)), w = Math.round(nw * k), h = Math.round(nh * k);
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    render(cv.getContext('2d', { willReadFrequently: true }), w, h);
    const type = S.fmt === 'png' ? 'image/png' : 'image/jpeg', ext = S.fmt === 'png' ? 'png' : 'jpg';
    cv.toBlob(b => {
      if (!b) return showErr(T('Export failed. Try a smaller image.','Eksport się nie udał. Spróbuj z mniejszym zdjęciem.'));
      const a = document.createElement('a'), base = name.replace(/\.[^.]+$/, '') || 'image';
      a.href = URL.createObjectURL(b); a.download = `karo-lab-${base}.${ext}`;
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    }, type, .92);
  });

  syncUI();
})();
