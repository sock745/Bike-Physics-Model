// Hedge Cycles site

// ---- SPONSORS ----------------------------------------------------------
// Add one line per sponsor. The "Current sponsors" block stays hidden
// until this list has at least one entry.
//   name:  company or person
//   gives: what they provide (one short line)
//   tier:  optional label, e.g. "Founding partner"
//   url:   optional link to their site
const SPONSORS = [
  // { name: 'Example Machine Co.', gives: 'CNC machining for the rear linkage', tier: 'Founding partner', url: 'https://example.com' },
];
// ------------------------------------------------------------------------

// Rear linkage poses from top-out to bottom-out (kinematics model, placeholder hardpoints)
const LINKAGE = {"poses":[[-418.0,20.0,-225.0,350.0,-438.8,32.0,-46.0,380.0],[-418.4,23.5,-224.6,353.0,-439.2,35.6,-45.0,378.8],[-418.9,27.1,-224.2,356.1,-439.6,39.2,-43.9,377.7],[-419.2,30.6,-223.6,359.1,-439.9,42.8,-43.0,376.5],[-419.6,34.1,-223.0,362.0,-440.3,46.4,-42.0,375.2],[-419.9,37.7,-222.4,365.0,-440.5,50.0,-41.1,374.0],[-420.2,41.2,-221.6,367.9,-440.8,53.6,-40.2,372.7],[-420.4,44.8,-220.9,370.9,-441.0,57.2,-39.4,371.5],[-420.6,48.3,-220.0,373.7,-441.2,60.8,-38.5,370.2],[-420.8,51.9,-219.1,376.6,-441.3,64.4,-37.7,368.9],[-421.0,55.4,-218.1,379.5,-441.4,68.1,-37.0,367.5],[-421.1,59.0,-217.0,382.3,-441.5,71.7,-36.2,366.2],[-421.2,62.6,-215.9,385.1,-441.5,75.3,-35.5,364.8],[-421.2,66.1,-214.7,387.8,-441.5,79.0,-34.9,363.5],[-421.2,69.7,-213.5,390.6,-441.5,82.6,-34.2,362.1],[-421.2,73.2,-212.2,393.3,-441.4,86.2,-33.6,360.7],[-421.2,76.8,-210.8,396.0,-441.3,89.9,-33.0,359.2],[-421.1,80.3,-209.4,398.6,-441.2,93.5,-32.5,357.8],[-421.0,83.9,-207.8,401.3,-441.0,97.2,-32.0,356.4],[-420.9,87.5,-206.3,403.9,-440.8,100.8,-31.5,354.9],[-420.7,91.0,-204.7,406.4,-440.6,104.5,-31.1,353.4],[-420.5,94.6,-203.0,409.0,-440.3,108.1,-30.7,351.9],[-420.2,98.1,-201.2,411.5,-440.0,111.8,-30.3,350.4],[-420.0,101.7,-199.4,413.9,-439.6,115.4,-29.9,348.9],[-419.6,105.2,-197.5,416.3,-439.3,119.0,-29.6,347.4],[-419.3,108.7,-195.6,418.7,-438.9,122.7,-29.4,345.8],[-418.9,112.3,-193.6,421.1,-438.4,126.3,-29.1,344.3],[-418.5,115.8,-191.5,423.4,-437.9,130.0,-28.9,342.7],[-418.1,119.4,-189.4,425.7,-437.4,133.6,-28.8,341.1],[-417.6,122.9,-187.2,427.9,-436.9,137.2,-28.6,339.5],[-417.1,126.4,-184.9,430.1,-436.3,140.9,-28.5,337.9],[-416.6,129.9,-182.6,432.2,-435.7,144.5,-28.5,336.3],[-416.0,133.4,-180.2,434.3,-435.0,148.1,-28.5,334.7],[-415.4,136.9,-177.7,436.4,-434.3,151.8,-28.5,333.1],[-414.8,140.4,-175.2,438.4,-433.6,155.4,-28.6,331.5],[-414.1,143.9,-172.7,440.3,-432.8,159.0,-28.7,329.8],[-413.4,147.4,-170.0,442.2,-432.0,162.6,-28.8,328.2],[-412.7,150.9,-167.3,444.1,-431.2,166.2,-29.0,326.5],[-411.9,154.4,-164.5,445.9,-430.3,169.8,-29.2,324.9],[-411.1,157.9,-161.7,447.6,-429.4,173.4,-29.5,323.2],[-410.3,161.3,-158.8,449.2,-428.5,177.0,-29.8,321.5]],"static":{"A":[-35.0,70.0],"D":[-95.0,335.0],"S0":[-14.0,164.0],"st":[0,0,-121.5,422.9],"tt":[-113.2,394.1,207.6,530.3],"dt":[18,20,187.5,197.5],"mt":[-38.0,128.0,-14.0,164.0]}};

{
  const root = document.documentElement;
  const body = document.body;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasIO = 'IntersectionObserver' in window;

  /* ---------- Logo copies: footer, giant wordmark, favicon ---------- */
  const mk = document.querySelector('.head .logo .mk');
  const wd = document.querySelector('.head .logo .wd');
  const footLogo = document.getElementById('foot-logo');
  if (mk && wd && footLogo) { footLogo.append(mk.cloneNode(true), wd.cloneNode(true)); }
  const giant = document.getElementById('giant');
  if (wd && giant) giant.append(wd.cloneNode(true));
  if (mk) {
    const path = mk.querySelector('path').getAttribute('d');
    const ico = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-61.7 -231.2 730.9 730.9"><rect x="-61.7" y="-231.2" width="730.9" height="730.9" fill="#F5D000"/><path d="${path}" fill="#111111" fill-rule="evenodd"/></svg>`;
    const link = document.createElement('link');
    link.rel = 'icon'; link.type = 'image/svg+xml';
    link.href = 'data:image/svg+xml,' + encodeURIComponent(ico);
    document.head.appendChild(link);
  }

  /* ---------- Mountain bike figure reuses the hero drawing ---------- */
  const heroSvg = document.querySelector('#hero-art svg');
  const mtbFig = document.getElementById('mtb-fig');
  if (heroSvg && mtbFig) mtbFig.appendChild(heroSvg.cloneNode(true));

  /* ---------- Status bar, header position ---------- */
  const closeBar = document.querySelector('.bar .x');
  try { if (sessionStorage.getItem('hc-nobar')) body.classList.add('nobar'); } catch (e) { /* storage blocked */ }
  if (closeBar) closeBar.addEventListener('click', () => {
    body.classList.add('nobar');
    try { sessionStorage.setItem('hc-nobar', '1'); } catch (e) { /* storage blocked */ }
  });
  let ticking = false;
  const onScroll = () => { body.classList.toggle('down', window.scrollY > 40); ticking = false; };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  const menuBtn = document.querySelector('.menu-btn');
  const panel = document.getElementById('panel');
  if (menuBtn && panel) {
    const setMenu = (open) => {
      panel.classList.toggle('open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.textContent = open ? 'Close' : 'Menu';
    };
    menuBtn.addEventListener('click', () => setMenu(!panel.classList.contains('open')));
    panel.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  }

  /* ---------- Hero tagline: letters sharpen in a random order ---------- */
  const tag = document.getElementById('tagline');
  if (tag) {
    const text = tag.textContent;
    tag.setAttribute('aria-label', text);
    tag.innerHTML = '';
    text.split(' ').forEach((word, wi) => {
      if (wi) tag.appendChild(document.createTextNode(' '));
      const w = document.createElement('span');
      w.className = 'w'; w.setAttribute('aria-hidden', 'true');
      [...word].forEach((ch) => {
        const s = document.createElement('span');
        s.className = 'c'; s.textContent = ch;
        s.style.transitionDelay = `${(0.3 + Math.random() * 1.2).toFixed(2)}s`;
        w.appendChild(s);
      });
      tag.appendChild(w);
    });
    requestAnimationFrame(() => requestAnimationFrame(() => tag.classList.add('on')));
  }

  /* ---------- Reveal on scroll ---------- */
  const once = (els, cls, opts) => {
    if (!hasIO || reduce) { els.forEach((t) => t.classList.add(cls)); return; }
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add(cls); revealObserver.unobserve(e.target); } });
    }, opts);
    els.forEach((t) => revealObserver.observe(t));
  };
  once([...document.querySelectorAll('.rv, .lbl')], 'in', { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  once([...document.querySelectorAll('.draw')], 'on', { threshold: 0.15 });

  /* ---------- Hotspots ---------- */
  const spots = [...document.querySelectorAll('.hs button')];
  spots.forEach((b) => b.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = b.getAttribute('aria-expanded') !== 'true';
    spots.forEach((o) => o.setAttribute('aria-expanded', 'false'));
    b.setAttribute('aria-expanded', String(open));
  }));
  document.addEventListener('click', () => spots.forEach((o) => o.setAttribute('aria-expanded', 'false')));

  /* ---------- Interactive rear suspension ---------- */
  const rig = document.getElementById('rig');
  if (rig) {
    const svg = rig.querySelector('svg');
    const range = document.getElementById('travel');
    const out = document.getElementById('travel-out');
    const auto = document.getElementById('rig-auto');
    const P = LINKAGE.poses, S = LINKAGE.static;
    const NS = 'http://www.w3.org/2000/svg';
    const mkEl = (tag, attrs) => { const el = document.createElementNS(NS, tag); Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v)); svg.appendChild(el); return el; };
    const Y = (v) => -v;
    mkEl('line', { x1: -900, y1: 334, x2: 260, y2: 334, class: 'gr' });
    ['st', 'tt', 'dt', 'mt'].forEach((k) => { const s = S[k]; mkEl('line', { x1: s[0], y1: Y(s[1]), x2: s[2], y2: Y(s[3]), class: 'tube' }); });
    mkEl('circle', { cx: 0, cy: 0, r: 34, class: 'bb' });
    mkEl('polyline', { class: 'path', points: P.map((p) => `${p[4]},${Y(p[5])}`).join(' ') });
    const tyre = mkEl('circle', { r: 366, class: 'tyre' });
    const rim = mkEl('circle', { r: 308, class: 'rim' });
    const cs = mkEl('line', { class: 'stay' });
    const ss = mkEl('line', { class: 'stay' });
    const drop = mkEl('line', { class: 'stay' });
    const shock = mkEl('line', { class: 'shock' });
    const rocker = mkEl('polygon', { class: 'rocker' });
    [S.A, S.D, S.S0].forEach((p) => mkEl('circle', { cx: p[0], cy: Y(p[1]), r: 9, class: 'pv' }));
    const movPins = [0, 1, 2].map(() => mkEl('circle', { r: 9, class: 'pv' }));
    const axle = mkEl('circle', { r: 16, class: 'axle' });

    const draw = (f) => {
      const n = P.length - 1;
      const i = Math.min(n - 1, Math.floor(f * n)), t = f * n - i;
      const p = P[i].map((v, k) => v + (P[i + 1][k] - v) * t);
      const [bx, by, cx, cy, ax, ay, ex, ey] = p;
      [tyre, rim, axle].forEach((el) => { el.setAttribute('cx', ax); el.setAttribute('cy', Y(ay)); });
      const L = (el, x1, y1, x2, y2) => { el.setAttribute('x1', x1); el.setAttribute('y1', Y(y1)); el.setAttribute('x2', x2); el.setAttribute('y2', Y(y2)); };
      L(cs, S.A[0], S.A[1], bx, by);
      L(ss, bx, by, cx, cy);
      L(drop, bx, by, ax, ay);
      L(shock, ex, ey, S.S0[0], S.S0[1]);
      rocker.setAttribute('points', `${S.D[0]},${Y(S.D[1])} ${cx},${Y(cy)} ${ex},${Y(ey)}`);
      [[bx, by], [cx, cy], [ex, ey]].forEach((q, k) => { movPins[k].setAttribute('cx', q[0]); movPins[k].setAttribute('cy', Y(q[1])); });
      out.textContent = `${Math.round(f * 100)}%`;
    };
    const set = (v) => { const f = Math.max(0, Math.min(1, v)); range.value = String(Math.round(f * 1000)); draw(f); };

    let raf = null, t0 = null, userPaused = false;
    const cycle = (t) => {
      if (t0 === null) t0 = t;
      const s = ((t - t0) / 1000) % 2.3;
      const v = s < 0.35 ? s / 0.35 : Math.max(0, 1 - (s - 0.35) / 1.1);
      set(0.3 + 0.68 * Math.pow(v, 1.2));
      raf = requestAnimationFrame(cycle);
    };
    const startAuto = () => { if (reduce || raf) return; t0 = null; raf = requestAnimationFrame(cycle); auto.setAttribute('aria-pressed', 'true'); auto.textContent = 'Pause'; };
    const stopAuto = () => { if (raf) cancelAnimationFrame(raf); raf = null; auto.setAttribute('aria-pressed', 'false'); auto.textContent = 'Play'; };
    range.addEventListener('input', () => { userPaused = true; stopAuto(); set(range.value / 1000); });
    auto.addEventListener('click', () => { if (raf) { userPaused = true; stopAuto(); } else { userPaused = false; startAuto(); } });
    set(0.3);
    if (reduce) { auto.textContent = 'Play'; auto.setAttribute('aria-pressed', 'false'); }
    if (hasIO) {
      const rigObserver = new IntersectionObserver((en) => {
        if (en[0].isIntersecting && !userPaused) startAuto(); else if (!en[0].isIntersecting) stopAuto();
      }, { threshold: 0.4 });
      rigObserver.observe(rig);
    }
  }

  /* ---------- Sponsor list ---------- */
  const wrap = document.getElementById('sponsor-wrap');
  const list = document.getElementById('sponsor-list');
  if (wrap && list && SPONSORS.length) {
    const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const safeUrl = (u) => (/^https?:\/\//i.test(u || '') ? u : '');
    list.innerHTML = SPONSORS.map((s) => {
      const url = safeUrl(s.url);
      const name = url ? `<a href="${esc(url)}">${esc(s.name)} ↗</a>` : esc(s.name);
      return `<div class="sp">${s.tier ? `<span class="tag now">${esc(s.tier)}</span>` : ''}<b>${name}</b>${s.gives ? `<span>${esc(s.gives)}</span>` : ''}</div>`;
    }).join('');
    wrap.hidden = false;
  }

  /* ---------- Copy email address ---------- */
  const outc = document.getElementById('copied');
  document.querySelectorAll('.copy-address').forEach((btn) => {
    btn.addEventListener('click', () => {
      const addr = btn.closest('.mail-row')?.querySelector('.mail');
      if (!addr) return;
      const select = () => {
        const r = document.createRange();
        r.selectNodeContents(addr);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(r);
        outc.textContent = 'Address selected. Press Ctrl+C or Cmd+C to copy.';
      };
      try { navigator.clipboard.writeText(addr.textContent.trim()).then(() => { outc.textContent = 'Copied.'; }, select); } catch (e) { select(); }
    });
  });

  /* ---------- Footer year ---------- */
  const yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();
}
