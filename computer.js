// ── Hero computer ─────────────────────────────────────────────────
// The little 1-bit desktop on the hero screen: it boots, opens each project
// below as a window, then restarts. Clicking the screen goes to that project.
// How to add a project: ADDING-PROJECTS.md, section "La pantalla de l'ordinador".
(function () {
  'use strict';

  // One entry per project on the screen, in the order the pointer opens them.
  //   id     short name; the window title is `${label}/`
  //   label  text under the icon
  //   card   the project card's data-modal-title in index.html (where a click goes)
  //   img    1-bit picture made with tools/dither.sh (at most 216x190)
  //   cap    translations.json key of the one-line caption under the picture
  //   icon   16 columns, up to 16 rows: '#' ink, '.' empty (enclosed '.' turn cream)
  const PROJECTS = [
    { id: 'aria', label: 'aria', card: 'Aria/', img: 'src/computer/aria.png', cap: 'pc-cap-aria', icon: [
      '.....######.....', '...##########...', '..####....####..', '.###........###.',
      '.##..........##.', '.##..#....#..##.', '.##..#....#..##.', '.##.#......#.##.',
      '.##...#..#...##.', '.##....##....##.', '.###........###.', '.##.##....##.##.',
      '.##...####...##.', '.##..........##.', '.##..........##.'] },
    { id: 'multitarget', label: 'multitarget', card: 'MultiTarget/', img: 'src/computer/multitarget.png', cap: 'pc-cap-multitarget', icon: [
      '....#......#....', '.##############.', '.##############.', '.#............#.',
      '.#.##..##..##.#.', '.#............#.', '.#.##..##..##.#.', '.#............#.',
      '.#.##..##..####.', '.#..........##..', '.############....'] },
    { id: 'alvolant', label: 'alvolant', card: 'AlVolant/', img: 'src/computer/alvolant.png', cap: 'pc-cap-alvolant', icon: [
      '.##############.', '#..............#', '#.###.###.###..#', '#.###.###.###..#',
      '#..............#', '################', '#.............##', '#..............#',
      '###..######..###', '..#..#....#..#..', '...##......##...'] },
    { id: 'rodinguer', label: 'rödinguer', card: 'Rödinguer/', img: 'src/computer/rodinguer.png', cap: 'pc-cap-rodinguer', icon: [
      '...#########....', '..#....#....#...', '.#.....#.....#..', '###############.',
      '#..............#', '#.............##', '#..............#', '###..######..###',
      '..#..#....#..#..', '...##......##...'] },
    { id: 'near-here', label: 'near-here', card: 'Near-Here/', img: 'src/computer/near-here.png', cap: 'pc-cap-near-here', icon: [
      '.....######.....', '....#......#....', '...#........#...', '...#...##...#...',
      '...#..####..#...', '...#...##...#...', '....#......#....', '.....#....#.....',
      '......#..#......', '.......##.......', '................', '...#.#.#.#.#.#..'] },
  ];

  const pc = document.getElementById('pc');
  if (!pc) return;
  const canvas = pc.querySelector('canvas'), screen = pc.querySelector('.pc-screen');
  const led = pc.querySelector('.pc-led'), mouse = pc.querySelector('.pc-mouse');
  const INK = '#14291D', CREAM = '#FBF8F0', SW = 394, SH = 284;
  const PX8 = "8px 'Press Start 2P'", PX10 = "10px 'Press Start 2P'", MONO = "12px 'Share Tech Mono'", MONO11 = "11px 'Share Tech Mono'";
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');

  // ── text: the site's translations (main.js), with Catalan as a last resort ──
  const DEFAULTS = {
    'pc-menu-file': 'Fitxer', 'pc-menu-edit': 'Edita', 'pc-menu-view': 'Mostra', 'pc-menu-special': 'Especial',
    'pc-empty-trash': 'Neteja la paperera', 'pc-restart': 'Reinicia', 'pc-shutdown': 'Apaga', 'pc-trash': 'Paperera',
    'pc-hello': 'hola!', 'pc-welcome': 'Benvingut/da', 'pc-loading': 'carregant projectes...',
    'pc-open': 'Obre el projecte de la pantalla',
  };
  const say = (key) => (window.siteText && window.siteText(key)) || DEFAULTS[key] || '';

  // ── 1-bit bitmaps ──
  const FACE = [
    '..################..', '.#................#.', '#..................#', '#..#...............#',
    '#...#.........##...#', '#....#........##...#', '#...#..............#', '#..#...............#',
    '#..................#', '#..................#', '#..................#', '.#................#.',
    '..################..'];
  const TRASH = [
    '......####......', '.....#....#.....', '.##############.', '.##############.',
    '..#..........#..', '..#.#..#..#.##..', '..#.#..#..#.##..', '..#.#..#..#.##..',
    '..#.#..#..#.##..', '..#.#..#..#.##..', '..#..........#..', '...##########...'];
  const ARROW = [
    'X.........', 'XX........', 'XoX.......', 'XooX......', 'XoooX.....', 'XooooX....',
    'XoooooX...', 'XooooooX..', 'XoooooooX.', 'XooooXXXXX', 'XooXooX...', 'XoX.XooX..',
    'XX..XooX..', 'X....XooX.', '.....XooX.', '......XX..'];
  const MARK = ['#.......', '.#......', '..#.....', '.#......', '#..####.'];

  // cells not reachable from the edge get a cream fill, so icons sit solid on the pattern
  const prep = (rows) => {
    const h = rows.length, w = rows[0].length, outside = new Set(), q = [];
    const open = (x, y) => rows[y][x] === '.';
    for (let x = 0; x < w; x++) for (const y of [0, h - 1]) if (open(x, y)) q.push([x, y]);
    for (let y = 0; y < h; y++) for (const x of [0, w - 1]) if (open(x, y)) q.push([x, y]);
    while (q.length) {
      const [x, y] = q.pop(), k = y * w + x;
      if (outside.has(k)) continue;
      outside.add(k);
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = x + dx, ny = y + dy;
        if (nx >= 0 && ny >= 0 && nx < w && ny < h && open(nx, ny)) q.push([nx, ny]);
      }
    }
    return { rows, w, h, outside };
  };
  const BM = { FACE: prep(FACE), TRASH: prep(TRASH), ARROW: prep(ARROW), MARK: prep(MARK) };

  const blit = (c, bm, x, y, s, inv) => {
    for (let r = 0; r < bm.h; r++) for (let q = 0; q < bm.w; q++) {
      const ch = bm.rows[r][q];
      let ink;
      if (ch === '#' || ch === 'X') ink = true;
      else if (ch === 'o' || (ch === '.' && !bm.outside.has(r * bm.w + q))) ink = false;
      else continue;
      c.fillStyle = ink !== !!inv ? INK : CREAM;
      c.fillRect(x + q * s, y + r * s, s, s);
    }
  };
  const icon = (c, bm, x, y, inv) => blit(c, bm, x + Math.round((48 - bm.w * 3) / 2), y + Math.round((48 - bm.h * 3) / 2), 3, inv);

  // ── layout: icons fill columns from the right, windows open on the left ──
  const SLOTS_X = [328, 252, 176], SLOTS_Y = [28, 98, 168], NUDGE = [[-6, -2], [4, 4], [-2, 8], [6, -4], [0, 2]];
  const PROJ = PROJECTS.slice(0, SLOTS_X.length * SLOTS_Y.length).map((p, k) => {
    const img = new Image();
    img.src = p.img;
    img.addEventListener('load', () => { if (still.matches) redraw(); });
    return Object.assign({}, p, { bm: prep(p.icon), image: img, ix: SLOTS_X[Math.floor(k / 3)], iy: SLOTS_Y[k % 3], nudge: NUDGE[k % NUDGE.length] });
  });
  const N = PROJ.length;
  if (!N) return;
  const TRASH_AT = { x: 336, y: 236 };
  const ctx = canvas.getContext('2d');

  const winRect = (p) => {
    const iw = p.image.naturalWidth || 216, ih = p.image.naturalHeight || 120;
    ctx.font = MONO;
    const w = Math.max(iw + 12, Math.ceil(ctx.measureText(say(p.cap)).width) + 20, 160), h = ih + 48;
    const x = Math.min(Math.max(8, Math.round((250 - w) / 2) + p.nudge[0]), SW - w - 8);
    const y = Math.min(Math.max(26, Math.round((SH + 20 - h) / 2) + p.nudge[1]), SH - h - 6);
    return { x, y, w, h, iw, ih, ix: Math.round((w - iw) / 2) };
  };

  // menu bar and dropdown sized to the current language
  let menu = null, menuLang = null;
  const menuLayout = () => {
    const lang = document.documentElement.lang;
    if (menu && menuLang === lang) return menu;
    ctx.font = PX8;
    let x = 38;
    const bar = ['pc-menu-file', 'pc-menu-edit', 'pc-menu-view', 'pc-menu-special'].map((k) => {
      const t = say(k), w = Math.ceil(ctx.measureText(t).width), m = { t, x, w };
      x += w + 14;
      return m;
    });
    ctx.font = MONO;
    const items = ['pc-empty-trash', 'pc-restart', 'pc-shutdown'].map(say);
    const dw = Math.max(...items.map((t) => Math.ceil(ctx.measureText(t).width))) + 26;
    const dx = Math.min(bar[3].x - 8, SW - dw - 4);
    menu = { bar, drop: { x: dx, y: 18, w: dw, items } };
    menuLang = lang;
    return menu;
  };

  // ── timeline (ms) ──
  const BOOT_END = 4300, D0 = 4700, C = 4300, R0 = D0 + N * C, L = R0 + 2400;
  const ease = (p) => (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2);
  const lerpPt = (a, b, p) => {
    const e = ease(Math.min(1, Math.max(0, p)));
    return { x: Math.round((a.x + (b.x - a.x) * e) / 2) * 2, y: Math.round((a.y + (b.y - a.y) * e) / 2) * 2 };
  };
  const iconPt = (p) => ({ x: p.ix + 26, y: p.iy + 22 });
  const closePt = (p) => { const r = winRect(p); return { x: r.x + 13, y: r.y + 9 }; };
  const HOME = { x: 196, y: 150 };

  function state(t) {
    const s = { phase: 'boot', t };
    if (t < BOOT_END) return s;
    if (t < D0) { s.phase = 'appear'; return s; }
    if (t < R0) {
      const i = Math.floor((t - D0) / C), u = t - D0 - i * C, p = PROJ[i];
      const from = i ? closePt(PROJ[i - 1]) : HOME;
      s.phase = 'desk'; s.i = i;
      if (u < 900) s.ptr = lerpPt(from, iconPt(p), u / 900);
      else if (u < 2900) s.ptr = iconPt(p);
      else if (u < 3300) s.ptr = lerpPt(iconPt(p), closePt(p), (u - 2900) / 400);
      else s.ptr = closePt(p);
      s.sel = (u >= 900 && u < 1000) || (u >= 1080 && u < 3900) ? i : -1;
      s.down = (u >= 900 && u < 980) || (u >= 1080 && u < 1160) || (u >= 3320 && u < 3400);
      if (u >= 1180 && u < 1480) s.zoom = { p, f: (u - 1180) / 300, open: true };
      if (u >= 1480 && u < 3420) s.win = { p, reveal: Math.min(1, (u - 1480) / 300), pressed: u >= 3320 };
      if (u >= 3420 && u < 3700) s.zoom = { p, f: (u - 3420) / 280, open: false };
      s.led = u >= 1180 && u < 1780 && Math.floor(u / 90) % 3 !== 0;
      return s;
    }
    const u = t - R0, { bar, drop } = menuLayout();
    s.phase = 'restart';
    const esp = { x: bar[3].x + 20, y: 9 }, rein = { x: drop.x + 34, y: drop.y + 6 + 18 + 9 };
    if (u < 800) s.ptr = lerpPt(closePt(PROJ[N - 1]), esp, u / 800);
    else if (u < 900) s.ptr = esp;
    else s.ptr = lerpPt(esp, rein, (u - 900) / 500);
    s.menu = u >= 800 && u < 1700;
    s.hover = s.menu && u >= 1250 ? 1 : -1;
    if (u >= 1500 && u < 1700 && Math.floor(u / 50) % 2) s.hover = -1;
    s.down = (u >= 800 && u < 880) || (u >= 1500 && u < 1580);
    if (u >= 1750) { s.phase = 'off'; s.off = (u - 1750) / 400; }
    return s;
  }

  // ── drawing ──
  const tile = (paint) => {
    const a = document.createElement('canvas');
    a.width = a.height = 8;
    paint(a.getContext('2d'));
    return ctx.createPattern(a, 'repeat');
  };
  const DOTS = tile((g) => { g.fillStyle = INK; g.fillRect(0, 0, 2, 2); g.fillRect(4, 4, 2, 2); });
  const STRIPES = tile((g) => { g.fillStyle = INK; for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) if ((x + y) % 8 < 4) g.fillRect(x, y, 1, 1); });
  const frame = (x, y, w, h, lw = 2) => {
    ctx.fillStyle = INK;
    ctx.fillRect(x, y, w, lw); ctx.fillRect(x, y + h - lw, w, lw); ctx.fillRect(x, y, lw, h); ctx.fillRect(x + w - lw, y, lw, h);
  };
  const text = (str, x, y, font, color = INK, align = 'left') => {
    ctx.font = font; ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = 'top';
    ctx.fillText(str, x, y);
  };
  const label = (str, cx, y, inv) => {
    ctx.font = MONO11;
    const tw = Math.ceil(ctx.measureText(str).width) + 8;
    ctx.fillStyle = inv ? INK : CREAM; ctx.fillRect(Math.round(cx - tw / 2), y, tw, 15);
    text(str, cx, y + 1, MONO11, inv ? CREAM : INK, 'center');
  };

  function menubar(s) {
    const { bar } = menuLayout();
    ctx.fillStyle = CREAM; ctx.fillRect(0, 0, SW, 18);
    ctx.fillStyle = INK; ctx.fillRect(0, 18, SW, 2);
    blit(ctx, BM.MARK, 12, 4, 2);
    bar.forEach((m, k) => {
      const open = k === 3 && s.menu;
      if (open) { ctx.fillStyle = INK; ctx.fillRect(m.x - 6, 0, m.w + 12, 18); }
      text(m.t, m.x, 5, PX8, open ? CREAM : INK);
    });
    const d = new Date();
    text(`${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`, SW - 10, 5, PX8, INK, 'right');
  }
  function desktop(s, shown) {
    ctx.fillStyle = CREAM; ctx.fillRect(0, 0, SW, SH);
    ctx.fillStyle = DOTS; ctx.fillRect(0, 20, SW, SH - 20);
    PROJ.forEach((p, k) => {
      if (k >= shown) return;
      const inv = s.sel === k;
      icon(ctx, p.bm, p.ix, p.iy, inv);
      label(p.label, p.ix + 24, p.iy + 50, inv);
    });
    if (shown > N) {
      blit(ctx, BM.TRASH, TRASH_AT.x + 8, TRASH_AT.y, 2);
      label(say('pc-trash'), TRASH_AT.x + 24, TRASH_AT.y + 28, false);
    }
    menubar(s);
  }
  function windowAt(p, reveal, pressed) {
    const r = winRect(p), { x, y, w, h } = r;
    ctx.fillStyle = INK; ctx.fillRect(x + 4, y + 4, w, h);
    ctx.fillStyle = CREAM; ctx.fillRect(x, y, w, h);
    frame(x, y, w, h);
    ctx.fillStyle = INK;
    for (let yy = y + 4; yy < y + 16; yy += 4) ctx.fillRect(x + 4, yy, w - 8, 2);
    ctx.fillRect(x, y + 18, w, 2);
    ctx.fillStyle = CREAM; ctx.fillRect(x + 6, y + 3, 14, 13);
    ctx.fillStyle = pressed ? INK : CREAM; ctx.fillRect(x + 8, y + 4, 11, 11);
    frame(x + 8, y + 4, 11, 11);
    const title = p.label + '/';
    ctx.font = PX8;
    const tw = Math.ceil(ctx.measureText(title).width) + 14;
    ctx.fillStyle = CREAM; ctx.fillRect(Math.round(x + w / 2 - tw / 2), y + 2, tw, 15);
    text(title, x + w / 2, y + 6, PX8, INK, 'center');
    const steps = Math.floor(reveal * 6) / 6, im = p.image;
    if (steps > 0 && im.complete && im.naturalWidth) {
      const sh = Math.round(r.ih * steps);
      ctx.drawImage(im, 0, 0, r.iw, sh, x + r.ix, y + 26, r.iw, sh);
      frame(x + r.ix - 1, y + 25, r.iw + 2, r.ih + 2, 1);
    }
    if (reveal >= 1) text(say(p.cap), x + w / 2, y + 30 + r.ih, MONO, INK, 'center');
  }
  function zoom(z) {
    const a = { x: z.p.ix, y: z.p.iy, w: 48, h: 48 }, b = winRect(z.p), f = Math.floor(z.f * 6) / 6;
    for (let k = 0; k < 4; k++) {
      let q = f - k * 0.16;
      if (q <= 0 || q > 1) continue;
      if (!z.open) q = 1 - q;
      frame(Math.round(a.x + (b.x - a.x) * q), Math.round(a.y + (b.y - a.y) * q), Math.round(a.w + (b.w - a.w) * q), Math.round(a.h + (b.h - a.h) * q));
    }
  }
  function dropdown(s) {
    const { x, y, w, items } = menuLayout().drop, h = items.length * 18 + 6;
    ctx.fillStyle = INK; ctx.fillRect(x + 3, y + 3, w, h);
    ctx.fillStyle = CREAM; ctx.fillRect(x, y, w, h);
    frame(x, y, w, h);
    items.forEach((it, k) => {
      const iy = y + 3 + k * 18, on = s.hover === k;
      if (on) { ctx.fillStyle = INK; ctx.fillRect(x + 2, iy, w - 4, 18); }
      text(it, x + 12, iy + 3, MONO, on ? CREAM : INK);
    });
  }

  function draw(t) {
    const s = state(t);
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    if (s.phase === 'boot') {
      ctx.fillStyle = INK; ctx.fillRect(0, 0, SW, SH);
      ctx.fillStyle = CREAM;
      if (t < 150) { const w = Math.round(SW * t / 150 / 8) * 8; ctx.fillRect((SW - w) / 2, SH / 2 - 1, w, 2); }
      else if (t < 400) { const hh = Math.max(2, Math.round(SH * Math.floor((t - 150) / 50) / 5)); ctx.fillRect(0, (SH - hh) / 2, SW, hh); }
      else {
        ctx.fillRect(0, 0, SW, SH);
        if (t >= 900 && t < 2300) {
          const fx = (SW - 60) / 2, fy = (SH - 39) / 2 - 10;
          blit(ctx, BM.FACE, fx, fy, 3);
          ctx.fillStyle = INK;
          if (t < 1900) { if (Math.floor((t - 900) / 250) % 2 === 0) ctx.fillRect(fx + 21, fy + 30, 18, 3); }
          else {
            ctx.fillRect(fx + 18, fy + 27, 3, 3); ctx.fillRect(fx + 39, fy + 27, 3, 3); ctx.fillRect(fx + 21, fy + 30, 18, 3);
            text(say('pc-hello'), SW / 2, fy + 51, PX8, INK, 'center');
          }
        }
        if (t >= 2300) {
          const bw = 236, bh = 88, bx = (SW - bw) / 2, by = (SH - bh) / 2;
          ctx.fillStyle = INK; ctx.fillRect(bx + 4, by + 4, bw, bh);
          ctx.fillStyle = CREAM; ctx.fillRect(bx, by, bw, bh);
          frame(bx, by, bw, bh); frame(bx + 5, by + 5, bw - 10, bh - 10);
          text(say('pc-welcome'), SW / 2, by + 18, PX10, INK, 'center');
          text(say('pc-loading'), SW / 2, by + 36, MONO, INK, 'center');
          const px = bx + 22, py = by + 58, pw = bw - 44;
          frame(px, py, pw, 14);
          const k = Math.min(1, Math.max(0, (t - 2500) / 1600));
          ctx.fillStyle = STRIPES; ctx.fillRect(px + 2, py + 2, Math.floor(k * 10) / 10 * (pw - 4), 10);
        }
      }
    } else if (s.phase === 'appear') {
      desktop(s, t < 4360 ? 0 : Math.min(N + 1, Math.floor((t - 4360) / 60) + 1));
    } else if (s.phase === 'desk' || s.phase === 'restart') {
      desktop(s, N + 1);
      if (s.zoom) zoom(s.zoom);
      if (s.win) windowAt(s.win.p, s.win.reveal, s.win.pressed);
      if (s.menu) dropdown(s);
      if (s.ptr) blit(ctx, BM.ARROW, s.ptr.x, s.ptr.y, 2);
    } else {
      ctx.fillStyle = INK; ctx.fillRect(0, 0, SW, SH);
      const o = s.off;
      ctx.fillStyle = CREAM;
      if (o < 0.5) { const hh = Math.max(2, Math.round(SH * (1 - Math.floor(o * 10) / 5))); ctx.fillRect(0, (SH - hh) / 2, SW, hh); }
      else if (o < 1) { const w = Math.round(SW * (1 - Math.floor((o - 0.5) * 12) / 6) / 8) * 8; ctx.fillRect((SW - w) / 2, SH / 2 - 1, w, 2); }
    }
    ctx.restore();
    return s;
  }

  // ── running it ──
  // at least 2x, so the browser's smooth downscale keeps text readable when CSS zoom shrinks the computer
  const dpr = Math.min(3, Math.max(2, Math.ceil(window.devicePixelRatio || 1)));
  canvas.width = SW * dpr; canvas.height = SH * dpr;
  ctx.scale(dpr, dpr);

  let clock = 0, last = 0, drawn = -1, shown = null, visible = true, raf = 0;
  const render = (t) => {
    shown = draw(t);
    led.classList.toggle('on', !!(shown.led || (shown.phase === 'boot' && t > 2400 && t < 4200 && Math.floor(t / 110) % 3)));
    mouse.classList.toggle('down', !!shown.down);
    const pt = shown.ptr || HOME;
    mouse.style.transform = `translate(${Math.round((pt.x - HOME.x) * 0.05)}px, ${Math.round((pt.y - HOME.y) * 0.05)}px)`;
  };
  const STILL_T = D0 + 2200;
  function redraw() { render(still.matches ? STILL_T : clock); }
  const tick = (now) => {
    raf = 0;
    if (!visible || still.matches || document.hidden) { last = 0; return; }
    if (last) clock = (clock + Math.min(100, now - last)) % L;
    last = now;
    if (now - drawn >= 33) { drawn = now; render(clock); }
    raf = requestAnimationFrame(tick);
  };
  const start = () => { if (!raf && visible && !still.matches && !document.hidden) raf = requestAnimationFrame(tick); };

  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; start(); }).observe(pc);
  }
  document.addEventListener('visibilitychange', start);
  still.addEventListener?.('change', () => { redraw(); start(); });
  new MutationObserver(() => { menu = null; screen.setAttribute('aria-label', say('pc-open')); redraw(); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  screen.setAttribute('aria-label', say('pc-open'));
  if (document.fonts) document.fonts.ready.then(() => { menu = null; redraw(); });
  redraw();
  start();

  // ── a click on the screen opens the project it shows ──
  const open = () => {
    const p = shown && (shown.phase === 'desk' || still.matches) ? PROJ[shown.i ?? 0] : null;
    const card = p && document.querySelector(`[data-modal-title="${p.card}"]`);
    const target = card || document.getElementById('projects');
    if (!target) return;
    const archive = target.closest('details');
    if (archive) archive.open = true;
    target.scrollIntoView({ behavior: still.matches ? 'auto' : 'smooth', block: card ? 'center' : 'start' });
    if (card) {
      card.classList.remove('pc-flash');
      void card.offsetWidth;
      card.classList.add('pc-flash');
      setTimeout(() => card.classList.remove('pc-flash'), 1600);
    }
  };
  screen.addEventListener('click', open);
  screen.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
})();
