/* SafeStep · Tether Space — interazioni del sito */
(function () {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  /* ---------- Nav: sfondo dopo lo scroll + sezione attiva ---------- */
  const nav = document.getElementById('nav');
  const onScrollNav = () => nav.classList.toggle('is-scrolled', window.scrollY > 24);
  onScrollNav();
  window.addEventListener('scroll', onScrollNav, { passive: true });

  const links = [...document.querySelectorAll('.nav__links a')];
  const sections = links
    .map(a => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        links.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(s => spy.observe(s));
  }

  /* ---------- Titolo: decodifica al caricamento ---------- */
  const glyphs = '!<>-_\\/[]{}=+*^?#01ABCDEFXYZ';
  function scramble(el, delay) {
    const target = el.textContent;
    const frames = 26;
    let frame = 0;
    el.style.minWidth = el.offsetWidth + 'px';
    const queue = [...target].map((ch, i) => ({
      ch,
      start: Math.floor(Math.random() * 8) + i * 0.6,
      end: Math.floor(Math.random() * 10) + 12 + i * 0.6
    }));
    const tick = () => {
      let out = '';
      let done = 0;
      queue.forEach(q => {
        if (q.ch === ' ' || frame >= q.end) { out += q.ch; done++; }
        else if (frame >= q.start) out += glyphs[Math.floor(Math.random() * glyphs.length)];
        else out += ' ';
      });
      el.textContent = out;
      if (done < queue.length && frame < frames + target.length) {
        frame++;
        requestAnimationFrame(() => setTimeout(tick, 28));
      } else {
        el.textContent = target;
      }
    };
    setTimeout(tick, delay);
  }
  if (!reduce) {
    document.querySelectorAll('[data-scramble]').forEach((el, i) => scramble(el, 150 + i * 260));
  }

  /* ---------- Hero: figura dietro un vetro rigato ---------- */
  const hero = document.querySelector('.hero');
  const reedsBox = document.querySelector('.reeds');
  const reeds = [];

  // Disegna una figura sfocata una volta sola come immagine: animare un'immagine
  // costa pochissimo, ridisegnare ogni volta l'SVG con distorsione e sfocatura no.
  function figureSvg(name, blur, w, h) {
    const shape = document.getElementById('shape-' + name);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-80 -100 560 700" width="${w}" height="${h}">
      <defs>
        <linearGradient id="f" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#7A82FF"/><stop offset=".22" stop-color="#3424FF"/>
          <stop offset=".5" stop-color="#1700E8"/><stop offset=".85" stop-color="#070450"/>
        </linearGradient>
        <filter id="w" x="-30%" y="-20%" width="160%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency=".011 .019" numOctaves="2" seed="7" result="n"/>
          <feDisplacementMap in="SourceGraphic" in2="n" scale="46" xChannelSelector="R" yChannelSelector="G" result="d"/>
          <feGaussianBlur in="d" stdDeviation="${blur}"/>
        </filter>
      </defs>
      <g fill="url(#f)" filter="url(#w)">${shape ? shape.innerHTML : ''}</g></svg>`;
  }
  function rasterize(svg, w, h) {
    return new Promise(resolve => {
      const img = new Image();
      img.onload = () => {
        const c = document.createElement('canvas');
        c.width = w; c.height = h;
        c.getContext('2d').drawImage(img, 0, 0, w, h);
        c.toBlob(blob => resolve(blob ? URL.createObjectURL(blob) : null), 'image/webp', .92);
      };
      img.onerror = () => resolve(null);
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    });
  }

  async function buildReeds() {
    if (!hero || !reedsBox) return;
    const fig = reedsBox.dataset.figure || 'standing-hero';
    const box = reedsBox.getBoundingClientRect();
    const k = Math.min(window.devicePixelRatio || 1, 1.5) * .75; // è sfocata: basta meno risoluzione
    const W = Math.round(box.width * 1.4 * k), H = Math.round(box.height * 1.4 * k);
    const [softUrl, sharpUrl] = await Promise.all([
      rasterize(figureSvg(fig, 18, W, H), W, H),
      rasterize(figureSvg(fig, 6, W, H), W, H)
    ]);
    if (!softUrl) return; // resta la figura SVG statica
    const n = window.innerWidth < 640 ? 4 : 6;
    hero.style.setProperty('--reeds', n);
    reedsBox.innerHTML = '';
    for (let i = 0; i < n; i++) {
      const reed = document.createElement('div');
      reed.className = 'reed';
      const left = i === 0 ? '-40%' : (i / n * 100) + '%';
      const right = i === n - 1 ? '-40%' : (100 - (i + 1) / n * 100) + '%';
      reed.style.clipPath = `inset(-40% ${right} -40% ${left})`;
      const holder = document.createElement('div');
      holder.className = 'reed__img';
      const soft = new Image(); soft.className = 'soft'; soft.alt = ''; soft.src = softUrl;
      holder.appendChild(soft);
      let sharp = null;
      if (sharpUrl) { sharp = new Image(); sharp.className = 'sharp'; sharp.alt = ''; sharp.src = sharpUrl; holder.appendChild(sharp); }
      reed.appendChild(holder);
      reedsBox.appendChild(reed);
      reeds.push({ img: holder, sharp, k: i - (n - 1) / 2, phase: i * 1.7 });
    }
    // anche la seconda figura sullo sfondo diventa un'immagine
    const ghost = document.querySelector('.ghost');
    if (ghost) {
      const gUrl = await rasterize(figureSvg(reedsBox.dataset.ghost || 'outline3-full', 22, Math.round(W * .6), Math.round(H * .6)), Math.round(W * .6), Math.round(H * .6));
      if (gUrl) {
        const g = new Image(); g.className = 'ghost'; g.alt = ''; g.src = gUrl;
        ghost.replaceWith(g);
      }
    }
    if (reduce) drawFigure(9000);
  }

  /* ---------- Hero: pulire il vetro ---------- */
  // Dove passi il cursore (o il dito) il vetro si pulisce e la figura si vede
  // più nitida; poi si riappanna. All'apertura parte pulito e si appanna.
  const wipeCanvas = document.querySelector('.wipe');
  const hint = document.querySelector('.wipe-hint');
  let wipe = null;
  if (wipeCanvas && hero && !reduce) wipe = makeWipe(wipeCanvas);
  if (hint && !finePointer) hint.querySelector('.wipe-hint__text').textContent = 'strofina il vetro col dito';

  function makeWipe(cv) {
    const ctx = cv.getContext('2d');
    const mask = document.createElement('canvas');
    const mctx = mask.getContext('2d');
    const sharp = document.createElement('canvas');
    const R = Math.min(window.devicePixelRatio || 1, 2) * .6; // risoluzione ridotta: è comunque sfocato
    let ready = false, activeUntil = 0, cleared = true, prevT = 0, last = null, travelled = 0;

    // stessa figura della hero, meno sfocata: la si vede dove il vetro è pulito
    const figName = (reedsBox && reedsBox.dataset.figure) || 'standing-hero';
    const shape = document.getElementById('shape-' + figName);
    const svgSrc = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-80 -100 560 700" width="560" height="700">
      <defs>
        <linearGradient id="f" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#7A82FF"/><stop offset=".22" stop-color="#3424FF"/>
          <stop offset=".5" stop-color="#1700E8"/><stop offset=".85" stop-color="#070450"/>
        </linearGradient>
        <filter id="w" x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency=".011 .019" numOctaves="2" seed="7" result="n"/>
          <feDisplacementMap in="SourceGraphic" in2="n" scale="46" xChannelSelector="R" yChannelSelector="G" result="d"/>
          <feGaussianBlur in="d" stdDeviation="3"/>
        </filter>
      </defs>
      <g fill="url(#f)" filter="url(#w)">${shape ? shape.innerHTML : ''}</g></svg>`;
    const img = new Image();
    img.onload = () => { resize(); ready = true; fogAll(); };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgSrc);

    function resize() {
      const r = cv.getBoundingClientRect();
      cv.width = mask.width = sharp.width = Math.max(1, Math.round(r.width * R));
      cv.height = mask.height = sharp.height = Math.max(1, Math.round(r.height * R));
      const sctx = sharp.getContext('2d');
      // dietro il vetro pulito anche lo sfondo è più scuro e definito
      sctx.fillStyle = 'rgba(14, 10, 90, .09)';
      sctx.fillRect(0, 0, sharp.width, sharp.height);
      sctx.drawImage(img, 0, 0, sharp.width, sharp.height);
    }
    // all'apertura il vetro è pulito e si appanna piano
    function fogAll() {
      mctx.fillStyle = '#fff';
      mctx.fillRect(0, 0, mask.width, mask.height);
      activeUntil = performance.now() + 3500;
    }
    window.addEventListener('resize', () => { if (ready) resize(); });

    function stroke(x0, y0, x1, y1) {
      const rad = Math.max(cv.width, cv.height) * .09;
      const dist = Math.hypot(x1 - x0, y1 - y0);
      const steps = Math.max(1, Math.ceil(dist / (rad * .3)));
      mctx.globalCompositeOperation = 'source-over';
      for (let i = 0; i <= steps; i++) {
        const x = x0 + (x1 - x0) * i / steps, y = y0 + (y1 - y0) * i / steps;
        const g = mctx.createRadialGradient(x, y, 0, x, y, rad);
        g.addColorStop(0, 'rgba(255,255,255,.7)');
        g.addColorStop(.55, 'rgba(255,255,255,.35)');
        g.addColorStop(1, 'rgba(255,255,255,0)');
        mctx.fillStyle = g;
        mctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
      }
      activeUntil = performance.now() + 3000;
    }

    hero.addEventListener('pointermove', e => {
      if (!ready) return;
      const r = cv.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width * cv.width;
      const y = (e.clientY - r.top) / r.height * cv.height;
      if (last && e.timeStamp - last.t < 120) {
        stroke(last.x, last.y, x, y);
        travelled += Math.hypot(e.clientX - last.cx, e.clientY - last.cy);
        if (hint && travelled > 260 && x > 0 && x < cv.width && y > 0 && y < cv.height) hint.classList.add('is-gone');
      }
      last = { x, y, cx: e.clientX, cy: e.clientY, t: e.timeStamp };
    });
    hero.addEventListener('pointerleave', () => { last = null; });

    return {
      frame(xPct, yPct, scale) {
        if (!ready) return;
        const now = performance.now();
        const w = cv.width, h = cv.height;
        if (now > activeUntil) {
          // vetro di nuovo appannato del tutto: non c'è niente da disegnare
          if (!cleared) { ctx.clearRect(0, 0, w, h); mctx.clearRect(0, 0, mask.width, mask.height); cleared = true; }
          prevT = now;
          return;
        }
        cleared = false;
        // il vetro si riappanna a velocità costante, indipendente dai fotogrammi
        const dt = Math.min(now - (prevT || now), 100);
        prevT = now;
        mctx.globalCompositeOperation = 'destination-out';
        mctx.fillStyle = `rgba(0,0,0,${(1 - Math.pow(.965, dt / 16.7)).toFixed(4)})`;
        mctx.fillRect(0, 0, mask.width, mask.height);
        ctx.globalCompositeOperation = 'source-over';
        ctx.clearRect(0, 0, w, h);
        ctx.save();
        // stessa posizione della figura dietro le fasce (il box figura è 1/1.4 del canvas)
        ctx.translate(w / 2 + xPct / 100 * w / 1.4, h / 2 + yPct / 100 * h / 1.4);
        ctx.scale(scale, scale);
        ctx.drawImage(sharp, -w / 2, -h / 2, w, h);
        ctx.restore();
        ctx.globalCompositeOperation = 'destination-in';
        ctx.drawImage(mask, 0, 0);
        ctx.globalCompositeOperation = 'source-over';
      }
    };
  }

  // posizione del cursore, ammorbidita
  let tx = 0, ty = 0, cx = 0, cy = 0;
  if (hero && finePointer && !reduce) {
    hero.addEventListener('pointermove', e => {
      const r = hero.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width - .5;
      ty = (e.clientY - r.top) / r.height - .5;
    });
    hero.addEventListener('pointerleave', () => { tx = 0; ty = 0; });
  }

  // un frame: la figura cammina, si avvicina al vetro e si allontana
  function drawFigure(t) {
    const walk = Math.sin(t * .00011) * 7 + Math.sin(t * .00027) * 2.5; // %
    const near = (Math.sin(t * .00019 - 1.2) + 1) / 2;                  // 0 lontana, 1 vicina
    const sway = Math.sin(t * .0006) * 1.2;
    cx += (tx - cx) * .05;
    cy += (ty - cy) * .05;
    const scale = 1 + near * .07;
    reeds.forEach(r => {
      // ogni fascia sposta l'immagine in modo diverso, come una scanalatura del vetro
      const refract = r.k * (5 + near * 9) + Math.sin(t * .0009 + r.phase) * 1.6;
      const x = walk + refract * .55 + cx * (6 + r.k * 3);
      const y = sway + Math.sin(t * .0005 + r.phase) * .8 + cy * 3;
      r.img.style.transform = `translate3d(${x.toFixed(2)}%, ${y.toFixed(2)}%, 0) scale(${scale.toFixed(3)})`;
      if (r.sharp) r.sharp.style.opacity = (near * near * .55).toFixed(3);
    });
    if (wipe) wipe.frame(walk + cx * 6, sway + cy * 3, scale);
  }

  buildReeds();
  if (hero && reedsBox) {
    if (!reduce) {
      let running = true;
      let raf = 0;
      const loop = t => { drawFigure(t); if (running) raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
      // si ferma quando la hero non è visibile
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(([e]) => {
          if (e.isIntersecting && !running) { running = true; raf = requestAnimationFrame(loop); }
          else if (!e.isIntersecting) { running = false; cancelAnimationFrame(raf); }
        }).observe(hero);
      }
    }
  }

  /* ---------- Card: alone che segue il cursore ---------- */
  if (finePointer) {
    document.querySelectorAll('.glow').forEach(card => {
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
  }

  /* ---------- Schermate: inclinazione 3D ---------- */
  if (finePointer && !reduce) {
    document.querySelectorAll('.tilt').forEach(el => {
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5;
        const y = (e.clientY - r.top) / r.height - .5;
        el.style.setProperty('--ry', (x * 14).toFixed(2) + 'deg');
        el.style.setProperty('--rx', (y * -10).toFixed(2) + 'deg');
      });
      el.addEventListener('pointerleave', () => {
        el.style.setProperty('--rx', '0deg');
        el.style.setProperty('--ry', '0deg');
      });
    });
  }

  /* ---------- Numeri: contatori quando entrano in vista ---------- */
  function countUp(el) {
    const to = +el.dataset.count;
    if (reduce || to < 5) { el.textContent = to; return; }
    const dur = 1400;
    const t0 = performance.now();
    const step = now => {
      const p = Math.min((now - t0) / dur, 1);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  const stats = document.querySelectorAll('.stat');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in');
        const n = e.target.querySelector('[data-count]');
        if (n) countUp(n);
        io.unobserve(e.target);
      });
    }, { threshold: .4 });
    stats.forEach(s => io.observe(s));
  } else {
    stats.forEach(s => s.classList.add('is-in'));
  }

  /* ---------- Roadmap: la linea si riempie con lo scroll ---------- */
  const timeline = document.getElementById('timeline');
  if (timeline) {
    let ticking = false;
    const update = () => {
      const r = timeline.getBoundingClientRect();
      const anchor = window.innerHeight * .6;
      const p = Math.min(Math.max((anchor - r.top) / r.height, 0), 1);
      timeline.style.setProperty('--progress', p.toFixed(3));
      ticking = false;
    };
    update();
    window.addEventListener('scroll', () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener('resize', update);
  }
  /* ---------- Personas: una alla volta a fuoco ---------- */
  const people = [...document.querySelectorAll('.person')];
  people.forEach(p => {
    p.querySelector('.person__toggle').addEventListener('click', () => {
      people.forEach(o => {
        const open = o === p;
        o.classList.toggle('is-open', open);
        o.querySelector('.person__toggle').setAttribute('aria-expanded', open);
      });
    });
  });

  /* ---------- Citazioni: si mettono a fuoco al centro dello schermo ---------- */
  const quotes = [...document.querySelectorAll('.quote blockquote p')];
  if (quotes.length && !reduce) {
    let qTick = false;
    const focusQuotes = () => {
      const vh = window.innerHeight;
      quotes.forEach(q => {
        const r = q.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        const d = Math.abs(r.top + r.height / 2 - vh * .5) / (vh * .5);
        const blur = Math.min(Math.max((d - .45) * 15, 0), 8);
        q.style.setProperty('--qb', blur.toFixed(1) + 'px');
        q.style.setProperty('--qo', (1 - Math.min(Math.max(d - .6, 0), .5)).toFixed(2));
      });
      qTick = false;
    };
    focusQuotes();
    window.addEventListener('scroll', () => { if (!qTick) { qTick = true; requestAnimationFrame(focusQuotes); } }, { passive: true });
  }

  /* ---------- Cursore di vetro + anteprima delle copertine ---------- */
  const cursor = document.querySelector('.cursor');
  const peek = document.querySelector('.peek');
  if (cursor && finePointer && !reduce) {
    let mx = -100, my = -100, px = -100, py = -100, on = false;
    window.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      mx = e.clientX; my = e.clientY;
      if (!on) { on = true; px = mx; py = my; cursor.classList.add('is-on'); }
    }, { passive: true });
    document.addEventListener('pointerleave', () => { on = false; cursor.classList.remove('is-on'); });
    document.addEventListener('pointerover', e => {
      cursor.classList.toggle('is-link', !!e.target.closest('a, button'));
    });
    const follow = () => {
      px += (mx - px) * .22; py += (my - py) * .22;
      cursor.style.transform = `translate3d(${px}px, ${py}px, 0)`;
      if (peek && peek.classList.contains('is-on')) {
        const w = peek.offsetWidth, h = peek.offsetHeight;
        let x = mx + 28, y = my - h - 18;
        if (x + w > window.innerWidth - 12) x = mx - w - 28;
        if (y < 12) y = my + 28;
        peek.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
      requestAnimationFrame(follow);
    };
    requestAnimationFrame(follow);

    if (peek) {
      const img = peek.querySelector('img');
      document.querySelectorAll('[data-cover]').forEach((a, i) => {
        const pre = new Image(); pre.src = a.dataset.cover;
        a.addEventListener('pointerenter', () => {
          img.src = a.dataset.cover;
          peek.style.setProperty('--rot', (i % 2 ? 3 : -3) + 'deg');
          peek.classList.add('is-on');
        });
        a.addEventListener('pointerleave', () => peek.classList.remove('is-on'));
      });
    }
  }
})();
