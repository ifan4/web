(() => {
  'use strict';

  const S = window.SITE;
  const root = document.documentElement;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const esc = (v = '') =>
    String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const pad = (n) => String(n).padStart(2, '0');
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');

  const svg = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const ICON = {
    engineer: svg('<path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16"/>'),
    teacher: svg('<path d="M2 9.5 12 5l10 4.5L12 14 2 9.5Z"/><path d="M6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5M22 9.5V15"/>'),
    arrow: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    arrowUp: svg('<path d="M7 17 17 7M8 7h9v9"/>'),
    camera: svg('<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>'),
    expand: svg('<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>'),
    eye: svg('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>'),
    download: svg('<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>'),
    check: svg('<path d="m5 12.5 4.5 4.5L19 7"/>'),
  };

  let mode = root.dataset.mode === 'teacher' ? 'teacher' : 'engineer';
  const galleries = new Map();

  /* ================================================================
     Rendering
     ================================================================ */

  // A photo slot: styled placeholder underneath, real image on top once it loads.
  function media(p = {}, i = 0, alt = '') {
    return (
      `<span class="ph" data-v="${i % 4}">${ICON.camera}<span class="ph-cap">${esc(p.caption || '')}</span></span>` +
      (p.src
        ? `<img src="${esc(p.src)}" alt="${esc(alt)}" loading="lazy" decoding="async" onload="this.classList.add('ok')" onerror="this.remove()">`
        : '')
    );
  }

  const tags = (list = []) => `<div class="tags">${list.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>`;

  function subHead(title, note, id = '') {
    return `<header class="sub-head reveal"${id ? ` id="${id}"` : ''}><h3>${esc(title)}</h3><p>${esc(note)}</p></header>`;
  }

  function gallery(id, photos, alt) {
    if (!photos || !photos.length) return '';
    const shown = photos.slice(0, 3);
    const extra = photos.length - shown.length;
    return `<div class="xp-gallery">
      <p class="gal-label"><span>${ICON.camera}Documentation</span><span>${photos.length} photo${photos.length > 1 ? 's' : ''}</span></p>
      <div class="gal" data-n="${shown.length}">
        ${shown
          .map(
            (p, i) => `<button type="button" class="gal-item" data-gallery="${id}" data-index="${i}"
              aria-label="Open photo ${i + 1} of ${photos.length}${p.caption ? ': ' + esc(p.caption) : ''}">
              ${media(p, i, `${alt}, ${p.caption || ''}`)}
              ${i === 2 && extra > 0 ? `<span class="gal-more">+${extra}</span>` : ''}
              <span class="gal-zoom" aria-hidden="true">${ICON.expand}</span>
            </button>`
          )
          .join('')}
      </div>
    </div>`;
  }

  function experience(x, i) {
    const id = `${mode}-${x.id}`;
    galleries.set(id, { title: `${x.org}, ${x.role}`, photos: x.photos || [] });
    const open = i === 0;
    const solo = !(x.photos && x.photos.length);
    return `<article class="xp reveal${open ? ' open' : ''}">
      <h4 class="xp-h">
        <button class="xp-head" type="button" aria-expanded="${open}" aria-controls="xp-${id}">
          <span class="xp-index">${pad(i + 1)}</span>
          <span class="xp-main">
            <span class="xp-org">${esc(x.org)}${x.current ? '<span class="now"><i></i>Now</span>' : ''}</span>
            <span class="xp-role">${esc(x.role)}</span>
          </span>
          <span class="xp-meta">
            <span class="xp-period">${esc(x.period)}</span>
            <span class="xp-loc">${esc(x.location)} · ${esc(x.type)}</span>
          </span>
          <span class="xp-toggle" aria-hidden="true"><i></i><i></i></span>
        </button>
      </h4>
      <div class="xp-body" id="xp-${id}"${open ? '' : ' inert'}> 
        <div class="xp-inner"><div class="xp-grid${solo ? ' solo' : ''}">
          <div class="xp-detail">
            ${x.alias ? `<p class="xp-alias">${esc(x.alias)}</p>` : ''}
            <p class="xp-summary">${esc(x.summary)}</p>
            <ul class="xp-points">${x.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
            ${tags(x.stack)}
          </div>
          ${gallery(id, x.photos, x.org)}
        </div></div>
      </div>
    </article>`;
  }

  function project(p, i) {
    const id = `${mode}-p-${p.id}`;
    const photos = p.photos || [];
    galleries.set(id, { title: p.name, photos });
    const mediaBlock = photos.length
      ? `<button type="button" class="card-media" data-gallery="${id}" data-index="0" aria-label="View ${photos.length} photos of ${esc(p.name)}">
          ${media(photos[0], i, p.name)}
          <span class="card-count">${ICON.camera}${photos.length}</span>
          <span class="gal-zoom" aria-hidden="true">${ICON.expand}</span>
        </button>`
      : `<span class="card-num" aria-hidden="true">${pad(i + 1)}</span>`;
    return `<article class="card spot reveal" style="--d:${(i % 3) * 0.1}s">
      ${mediaBlock}
      <div class="card-body">
        <p class="card-kicker">${esc(p.year)} · ${esc(p.kind)}</p>
        <h4>${esc(p.name)}</h4>
        <p>${esc(p.desc)}</p>
        ${tags(p.stack)}
        ${p.link ? `<a class="card-link" href="${esc(p.link)}" target="_blank" rel="noopener">Visit ${ICON.arrowUp}</a>` : ''}
      </div>
    </article>`;
  }

  /* A small look at the other mode, with a way across. `go` names the section
     to land on after the switch, so the visitor sees the same part in full. */
  function peek(other, go, body, more) {
    const O = S.modes[other];
    return `<aside class="peek reveal" style="--c:var(--${other === 'engineer' ? 'eng' : 'edu'})" aria-label="A look at Ifana as ${esc(O.title)}">
      <div class="peek-head">
        <p class="peek-k">${ICON[other]}Meanwhile, as ${esc(O.title)}</p>
        <button type="button" class="peek-cta" data-set-mode="${other}" data-go="${go}">Switch to ${esc(O.label)} mode ${ICON.arrow}</button>
      </div>
      <div class="peek-body" aria-hidden="true">
        ${body}
      </div>
      <p class="peek-more">${more}</p>
    </aside>`;
  }

  // A teaser: names are readable, the finer details are softly blurred.
  function peekExperience(other) {
    const list = S.modes[other].experiences;
    const rows = list
      .slice(0, 3)
      .map(
        (x, i) => `<li>
          <span class="pk-org">${esc(x.org)}${x.current ? '<span class="now"><i></i>Now</span>' : ''}</span>
          <span class="pk-role${i ? ' pk-blur' : ''}">${esc(x.role)}</span>
          <span class="pk-period${i ? ' pk-blur' : ''}">${esc(x.period)}</span>
        </li>`
      )
      .join('');
    const n = list.length;
    return peek(other, 'work-xp', `<ul class="peek-list">${rows}</ul>`,
      `${n} ${other === 'teacher' ? 'teaching' : 'engineering'} roles, with photos and details, in ${esc(S.modes[other].label)} mode.`);
  }

  function peekToolkit(other) {
    const groups = S.modes[other].toolkit.slice(0, 3);
    const total = S.modes[other].toolkit.reduce((n, g) => n + g.items.length, 0);
    const shown = groups
      .map(
        (g, i) => `<div class="pk-tk">
          <h5>${esc(g.group)}</h5>
          <ul${i ? ' class="pk-blur"' : ''}>${g.items.slice(0, 3).map((t) => `<li class="tag">${esc(t)}</li>`).join('')}</ul>
        </div>`
      )
      .join('');
    return peek(other, 'work-tk', `<div class="peek-tk">${shown}</div>`,
      `${total} ${other === 'teacher' ? 'subjects and tools I teach' : 'tools I build with'}, in ${esc(S.modes[other].label)} mode.`);
  }
  function renderWork() {
    galleries.clear();
    const M = S.modes[mode];
    const other = mode === 'engineer' ? 'teacher' : 'engineer';
    const O = S.modes[other];
    const L = M.labels;

    $('#mode-root').innerHTML = `
      <header class="mode-hero">
        <div>
          <p class="sec-index reveal">02 · Ifana as ${esc(M.title)}</p>
          <h2 class="sec-title reveal">${M.headline}</h2>
        </div>
        <div class="mode-intro reveal" style="--d:.1s">
          <span class="mode-badge">${ICON[mode]}${esc(M.badge)}</span>
          <p>${esc(M.intro)}</p>
        </div>
      </header>

      <div class="stats">
        ${M.stats
          .map(
            (s, i) => `<div class="stat reveal" style="--d:${i * 0.1}s">
              <div class="stat-value"><span data-count="${s.value}">${s.value}</span><small>${esc(s.suffix)}</small></div>
              <p>${esc(s.label)}</p>
            </div>`
          )
          .join('')}
      </div>

      ${subHead(L.experience, L.experienceNote, 'work-xp')}
      <div class="ledger">${M.experiences.map(experience).join('')}</div>
      ${peekExperience(other)}

      ${subHead(L.projects, L.projectsNote)}
      <div class="cards">${M.projects.map(project).join('')}</div>

      ${subHead(L.toolkit, L.toolkitNote, 'work-tk')}
      <div class="toolkit">
        ${M.toolkit
          .map(
            (g, i) => `<div class="tk reveal" style="--d:${(i % 3) * 0.08}s">
              <h5>${esc(g.group)}</h5>
              <ul>${g.items.map((t) => `<li class="tag">${esc(t)}</li>`).join('')}</ul>
            </div>`
          )
          .join('')}
      </div>
      ${peekToolkit(other)}

      ${subHead(L.highlights, L.highlightsNote)}
      <ul class="hl-list">
        ${M.highlights
          .map(
            (h) => `<li class="hl reveal">
              <span class="hl-year">${esc(h.year)}</span>
              <span class="hl-title">${esc(h.title)}<small>${esc(h.detail)}</small></span>
              <span class="hl-role">${esc(h.role)}</span>
            </li>`
          )
          .join('')}
      </ul>

      <aside class="switch-cta spot reveal" style="--c:var(--${other === 'engineer' ? 'eng' : 'edu'})">
        <div>
          <p class="cta-k">${ICON[other]}The other half</p>
          <h4>${esc(O.cta.title)}</h4>
          <p>${esc(O.cta.text)}</p>
        </div>
        <button type="button" class="btn btn-c magnetic" data-set-mode="${other}">${esc(O.cta.button)} ${ICON.arrow}</button>
      </aside>`;

    observeReveals($('#mode-root'));
  }

  function renderText() {
    const T = S.modes[mode].text;
    $$('[data-mode-text]').forEach((el) => {
      const v = T[el.dataset.modeText];
      if (v != null) el.textContent = v;
    });
    $$('[data-mode-html]').forEach((el) => {
      const v = T[el.dataset.modeHtml];
      if (v != null) el.innerHTML = v;
    });
    document.title = T.docTitle;
  }

  function renderMarquee() {
    const words = S.modes[mode].marquee;
    const row = words.map((w) => `<span>${esc(w)}</span><i>✦</i>`).join('');
    $('#marquee').innerHTML = row + row;
  }

  function renderDocs() {
    const docs = S.documents.filter((d) => !d.hidden).sort((a, b) => (b.mode === mode) - (a.mode === mode));
    $('#doc-grid').innerHTML = docs
      .map((d, i) => {
        const match = d.mode === mode;
        const ready = !!d.file;
        const tag = match
          ? '<span class="doc-badge">Matches your lens</span>'
          : d.mode
            ? `<span class="doc-tag">${esc(S.modes[d.mode].label)}</span>`
            : '';
        const actions = ready
          ? `<button type="button" class="btn btn-ghost btn-sm" data-doc="${esc(d.id)}">${ICON.eye}Preview</button>
             <a class="btn btn-primary btn-sm" href="${esc(d.file)}" download>${ICON.download}Download</a>`
          : '<span class="doc-soon">Coming soon</span>';
        return `<article class="doc spot reveal${match ? ' match' : ''}${ready ? '' : ' pending'}" style="--d:${i * 0.08}s">
          <div class="doc-top">
            <div class="doc-sheet" aria-hidden="true"><b>${esc(d.format)}</b><i></i><i></i><i></i><i></i></div>
            ${tag}
          </div>
          <div class="doc-text"><h4>${esc(d.title)}</h4><p>${esc(d.desc)}</p></div>
          <p class="doc-meta">${esc(d.meta)}</p>
          <div class="doc-actions">${actions}</div>
        </article>`;
      })
      .join('');
    observeReveals($('#doc-grid'));
  }

  function renderPerson() {
    const P = S.person;
    $('#mail-link').href = `mailto:${P.email}`;
    $('#meta-email').textContent = P.email;
    $('#meta-loc').textContent = P.location;
    $('#year').textContent = new Date().getFullYear();
    $('#socials').innerHTML = P.links
      .filter((l) => l.href)
      .map((l) => `<li><a href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)} ${ICON.arrowUp}</a></li>`)
      .join('');
  }

  function syncPressed() {
    $$('[data-set-mode][aria-pressed]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.setMode === mode)));
    // Story fork: the path already open is marked as "You're here" and can't be entered again.
    $$('.fork-card').forEach((b) => {
      const here = b.dataset.setMode === mode;
      b.classList.toggle('is-here', here);
      b.setAttribute('aria-disabled', String(here));
      if (here) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
      const go = $('.fc-go', b);
      go.innerHTML = here
        ? `${ICON.check}You’re viewing this path`
        : `Switch to this path ${ICON.arrow}`;
    });
  }

  /* Hero photo per mode. More than one crossfades, with a counter and
     progress bars that show how many there are and let the visitor jump. */
  const SLIDE_MS = 2500;
  let slideTimer = 0;
  let slideAt = 0;
  function showSlide(n) {
    const box = $('#portrait-media');
    const imgs = $$('img', box);
    if (!imgs.length) return;
    slideAt = (n + imgs.length) % imgs.length;
    imgs.forEach((im, k) => im.classList.toggle('on', k === slideAt));
    $$('.pd-bar', $('#portrait-dots')).forEach((b, k) => {
      b.classList.remove('on');
      if (k === slideAt) { void b.offsetWidth; b.classList.add('on'); } // restart the fill
      b.classList.toggle('done', k < slideAt);
      b.setAttribute('aria-current', String(k === slideAt));
    });
    const c = $('.pd-count', $('#portrait-dots'));
    if (c) c.textContent = `${String(slideAt + 1).padStart(2, '0')} / ${String(imgs.length).padStart(2, '0')}`;
  }
  function startSlides() {
    clearInterval(slideTimer);
    if ($$('img', $('#portrait-media')).length > 1 && !reduceMotion.matches) {
      slideTimer = setInterval(() => showSlide(slideAt + 1), SLIDE_MS);
    }
  }
  function renderPortrait() {
    const box = $('#portrait-media');
    const dots = $('#portrait-dots');
    if (!box) return;
    const list = S.modes[mode].portraits || [];
    box.innerHTML = list.map((p, i) => `<img class="${i === 0 ? 'on' : ''}" src="${esc(p.src)}" alt="${esc(p.alt)}"${p.pos ? ` style="object-position:${esc(p.pos)}"` : ''} width="1040" height="1300" onload="this.classList.add('ok')" onerror="this.remove()" />`).join('');
    if (dots) {
      dots.style.setProperty('--slide', `${SLIDE_MS}ms`);
      dots.innerHTML = list.length > 1
        ? `<span class="pd-count" aria-hidden="true"></span>` +
          list.map((p, i) => `<button type="button" class="pd-bar" data-slide="${i}" aria-label="Show photo ${i + 1} of ${list.length}"><span></span></button>`).join('')
        : '';
    }
    showSlide(0);
    startSlides();
  }
  document.addEventListener('click', (e) => {
    const b = e.target instanceof Element && e.target.closest('[data-slide]');
    if (!b) return;
    showSlide(Number(b.dataset.slide));
    startSlides();
  });
  // Warm the cache so switching modes doesn't show an empty frame.
  Object.values(S.modes).forEach((m) => (m.portraits || []).forEach((p) => { new Image().src = p.src; }));

  function renderAll() {
    renderPortrait();
    renderText();
    renderMarquee();
    renderWork();
    renderDocs();
    syncPressed();
  }

  /* ================================================================
     Mode switching
     ================================================================ */
  const curtain = $('.curtain');
  let busy = false;

  function apply(next) {
    mode = next;
    root.dataset.mode = next;
    // Keep ?mode= in the URL so the current view can be shared or refreshed.
    // Nothing is stored between visits: a plain visit always opens as Engineer.
    const url = new URL(location.href);
    url.searchParams.set('mode', next);
    history.replaceState(null, '', url);
    renderAll();
    const themeColor = $('meta[name="theme-color"]');
    if (themeColor) themeColor.content = getComputedStyle(root).getPropertyValue('--bg').trim();
    $('#sr-live').textContent = `Now viewing Ifana as ${S.modes[next].title}`;
  }

  function scrollToId(id, behavior = 'smooth', offset = 0) {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - offset, behavior });
  }

  async function setMode(next, { go = false } = {}) {
    if (!S.modes[next] || busy) return;
    if (next === mode) return;
    busy = true;
    // Still above the work section ("02 · Ifana as ..."): back to the top, so the visitor sees
    // the new photo and role. From the work section down: land on the work section.
    // The story's "Enter" cards always go to the work section.
    const work = $('#work');
    const navH = $('#nav').offsetHeight;
    const target = typeof go === 'string' ? go : go || (work && work.getBoundingClientRect().top <= navH + 1) ? 'work' : 'top';
    const land = (behavior) => {
      if (target !== 'top') scrollToId(target, behavior, target === 'work' ? 0 : navH + 24);
      else if (scrollY > 0) window.scrollTo({ top: 0, behavior });
    };

    if (reduceMotion.matches || !curtain.animate) {
      apply(next);
      land('auto');
    } else {
      const easing = 'cubic-bezier(.76,0,.24,1)';
      curtain.dataset.mode = next;
      $('.curtain-label', curtain).textContent = S.modes[next].title;
      curtain.classList.add('show');
      await curtain.animate([{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)' }], { duration: 650, easing, fill: 'forwards' }).finished;
      apply(next);
      land('instant');
      await wait(280);
      await curtain.animate([{ clipPath: 'inset(0 0 0% 0)' }, { clipPath: 'inset(0 0 100% 0)' }], { duration: 750, easing, fill: 'forwards' }).finished;
      curtain.getAnimations().forEach((a) => a.cancel());
      curtain.classList.remove('show');
    }
    busy = false;
  }

  /* ================================================================
     Reveal on scroll + count-up
     ================================================================ */
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        io.unobserve(e.target);
        const c = e.target.querySelector('[data-count]');
        if (c) countUp(c);
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
  );
  let started = false;
  function observeReveals(scope = document) {
    if (!started) return;
    $$('.reveal:not(.in)', scope).forEach((el) => io.observe(el));
  }

  function countUp(el) {
    const end = +el.dataset.count;
    if (reduceMotion.matches) return;
    const dur = 1600;
    const t0 = performance.now();
    el.textContent = '0';
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur);
      el.textContent = Math.round(end * (1 - Math.pow(1 - k, 4)));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ================================================================
     Experience accordion
     ================================================================ */
  function toggleXp(btn) {
    const art = btn.closest('.xp');
    const open = !art.classList.contains('open');
    art.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    art.querySelector('.xp-body').toggleAttribute('inert', !open);
  }

  /* ================================================================
     Lightbox
     ================================================================ */
  const lb = $('#lightbox');
  const lbState = { id: null, i: 0 };

  function openGallery(id, i) {
    const g = galleries.get(id);
    if (!g || !g.photos.length) return;
    lbState.id = id;
    $('.lb-title', lb).textContent = g.title;
    $('.lb-thumbs', lb).innerHTML = g.photos
      .map((p, k) => `<button type="button" class="lb-thumb" data-lb="${k}" aria-label="Photo ${k + 1}${p.caption ? ': ' + esc(p.caption) : ''}">${media(p, k, '')}</button>`)
      .join('');
    lb.classList.toggle('single', g.photos.length < 2);
    showPhoto(i);
    lb.showModal();
  }

  function showPhoto(i) {
    const g = galleries.get(lbState.id);
    const n = g.photos.length;
    i = ((i % n) + n) % n;
    lbState.i = i;
    const p = g.photos[i];
    const m = $('.lb-media', lb);
    m.innerHTML = media(p, i, `${g.title}, ${p.caption || ''}`);
    m.classList.remove('swap');
    void m.offsetWidth;
    m.classList.add('swap');
    $('.lb-cap', lb).textContent = p.caption || '';
    $('.lb-count', lb).textContent = `${pad(i + 1)} / ${pad(n)}`;
    const strip = $('.lb-thumbs', lb);
    $$('.lb-thumb', lb).forEach((t, k) => {
      t.setAttribute('aria-current', String(k === i));
      if (k === i) strip.scrollTo({ left: t.offsetLeft - strip.clientWidth / 2 + t.clientWidth / 2, behavior: 'smooth' });
    });
  }

  $('.lb-prev', lb).addEventListener('click', () => showPhoto(lbState.i - 1));
  $('.lb-next', lb).addEventListener('click', () => showPhoto(lbState.i + 1));
  lb.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') showPhoto(lbState.i - 1);
    if (e.key === 'ArrowRight') showPhoto(lbState.i + 1);
  });
  // Swipe on touch screens
  let sx = null;
  let swipedAt = 0;
  $('.lb-stage', lb).addEventListener('pointerdown', (e) => { sx = e.clientX; });
  $('.lb-stage', lb).addEventListener('pointerup', (e) => {
    if (sx === null) return;
    const dx = e.clientX - sx;
    sx = null;
    if (Math.abs(dx) > 50) {
      swipedAt = Date.now();
      showPhoto(lbState.i + (dx < 0 ? 1 : -1));
    }
  });

  /* ================================================================
     PDF viewer
     ================================================================ */
  const viewer = $('#viewer');
  function openDoc(id) {
    const d = S.documents.find((x) => x.id === id);
    if (!d || !d.file) return;
    // Phones handle PDFs better in their own viewer.
    if (innerWidth < 760) {
      window.open(d.file, '_blank', 'noopener');
      return;
    }
    $('.viewer-title', viewer).textContent = d.title;
    $('.viewer-open', viewer).href = d.file;
    $('.viewer-dl', viewer).href = d.file;
    $('iframe', viewer).src = `${d.file}#view=FitH`;
    viewer.showModal();
  }
  viewer.addEventListener('close', () => { $('iframe', viewer).src = 'about:blank'; });

  // Close dialogs on backdrop click
  [lb, viewer].forEach((dlg) =>
    dlg.addEventListener('click', (e) => {
      if (Date.now() - swipedAt < 300) return;
      if (e.target === dlg || e.target.classList.contains('lb-stage') || e.target.classList.contains('lb-figure')) dlg.close();
    })
  );

  /* ================================================================
     Misc UI
     ================================================================ */
  const toastEl = $('.toast');
  let toastT;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(S.person.email);
      toast('Email copied to clipboard');
    } catch (e) {
      toast(S.person.email);
    }
  }

  // Mobile menu
  const menuBtn = $('.menu-btn');
  const menu = $('#menu');
  function closeMenu() {
    menu.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('lock');
  }
  menuBtn.addEventListener('click', () => {
    const open = !menu.classList.contains('open');
    menu.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('lock', open);
  });
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) closeMenu(); });

  // One click handler for everything rendered dynamically
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-set-mode],[data-gallery],[data-doc],[data-copy],[data-lb],[data-close],.xp-head');
    if (!t) return;
    if (t.matches('[data-set-mode]')) {
      if (t.getAttribute('aria-disabled') === 'true') return;
      closeMenu();
      const go = t.dataset.go;
      setMode(t.dataset.setMode, { go: go ? go : t.hasAttribute('data-go') });
    } else if (t.matches('.xp-head')) toggleXp(t);
    else if (t.matches('[data-gallery]')) openGallery(t.dataset.gallery, +t.dataset.index || 0);
    else if (t.matches('[data-lb]')) showPhoto(+t.dataset.lb);
    else if (t.matches('[data-doc]')) openDoc(t.dataset.doc);
    else if (t.matches('[data-copy]')) copyEmail();
    else if (t.matches('[data-close]')) t.closest('dialog').close();
  });

  // Keyboard shortcut: M toggles the lens
  addEventListener('keydown', (e) => {
    if (e.key.toLowerCase() !== 'm' || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.target.closest('input, textarea, select, [contenteditable]') || $('dialog[open]')) return;
    setMode(mode === 'engineer' ? 'teacher' : 'engineer');
  });

  // Local time in Serang
  function tick() {
    const t = new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Jakarta', hour: '2-digit', minute: '2-digit' });
    $$('[data-clock]').forEach((el) => { el.textContent = `${t} WIB`; });
  }

  /* ================================================================
     Scroll: progress bar, nav state, story rail, active link
     ================================================================ */
  const nav = $('#nav');
  const progress = $('.progress span');
  const dock = $('.dock');
  const story = $('#story');
  const railNum = $('.rail-num');
  const railEra = $('.rail-era');
  const railBar = $('.rail-track i');
  const chapters = $$('.chapter');
  const links = $$('.nav-links a');
  const sections = ['story', 'work', 'documents', 'contact'].map((id) => document.getElementById(id));

  function setChapter(c) {
    chapters.forEach((x) => x.classList.toggle('active', x === c));
    if (railNum.textContent === c.dataset.num) return;
    railNum.textContent = c.dataset.num;
    railEra.textContent = c.dataset.era;
    railNum.classList.remove('flip');
    void railNum.offsetWidth;
    railNum.classList.add('flip');
  }
  const chIO = new IntersectionObserver(
    (es) => es.forEach((e) => e.isIntersecting && setChapter(e.target)),
    { rootMargin: '-45% 0px -50% 0px' }
  );
  chapters.forEach((c) => chIO.observe(c));

  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      const y = scrollY;
      const max = root.scrollHeight - innerHeight;
      progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      nav.classList.toggle('scrolled', y > 20);
      dock.classList.toggle('show', y > innerHeight * 0.6);
      const st = story.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight * 0.5 - st.top) / st.height));
      railBar.style.transform = `scaleX(${p})`;
      const mid = innerHeight * 0.4;
      let active = null;
      sections.forEach((s) => {
        const r = s.getBoundingClientRect();
        if (r.top <= mid && r.bottom > mid) active = s.id;
      });
      links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${active}`));
    });
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll, { passive: true });

  /* ================================================================
     Pointer effects (desktop only): follower ring, magnetic, spotlight
     ================================================================ */
  function pointerFx() {
    if (!finePointer.matches || reduceMotion.matches) return;
    const f = $('.follower');
    const hero = $('.hero');
    let x = -100, y = -100, fx = x, fy = y, mag = null;

    addEventListener('pointermove', (e) => {
      x = e.clientX;
      y = e.clientY;
      f.classList.add('on');

      const t = e.target instanceof Element ? e.target : null;
      f.classList.toggle('hover', !!(t && t.closest('a, button, [data-gallery]')));

      const m = t && t.closest('.magnetic');
      if (mag && mag !== m) { mag.style.transform = ''; mag = null; }
      if (m) {
        mag = m;
        const r = m.getBoundingClientRect();
        m.style.transform = `translate(${(x - r.left - r.width / 2) * 0.22}px, ${(y - r.top - r.height / 2) * 0.32}px)`;
      }

      const s = t && t.closest('.spot');
      if (s) {
        const r = s.getBoundingClientRect();
        s.style.setProperty('--x', `${x - r.left}px`);
        s.style.setProperty('--y', `${y - r.top}px`);
      }

      const hr = hero.getBoundingClientRect();
      if (y < hr.bottom) {
        hero.style.setProperty('--mx', `${((x - hr.left) / hr.width) * 100}%`);
        hero.style.setProperty('--my', `${((y - hr.top) / hr.height) * 100}%`);
      }
    }, { passive: true });

    document.addEventListener('mouseleave', () => f.classList.remove('on'));

    (function loop() {
      fx += (x - fx) * 0.18;
      fy += (y - fy) * 0.18;
      f.style.transform = `translate3d(${fx}px, ${fy}px, 0)`;
      requestAnimationFrame(loop);
    })();
  }

  /* ================================================================
     Boot
     ================================================================ */
  renderPerson();
  renderAll();
  tick();
  setInterval(tick, 30000);
  onScroll();
  pointerFx();

  function ready() {
    document.body.classList.add('ready');
    started = true;
    observeReveals();
  }

  const loader = $('.loader');
  if (root.classList.contains('seen') || reduceMotion.matches) {
    loader.remove();
    ready();
  } else {
    try { sessionStorage.setItem('ia-seen', '1'); } catch (e) {}
    const t0 = performance.now();
    const fonts = document.fonts ? document.fonts.ready : Promise.resolve();
    Promise.race([fonts, wait(2500)]).then(() => {
      setTimeout(() => {
        loader.classList.add('done');
        ready();
        setTimeout(() => loader.remove(), 900);
      }, Math.max(0, 1200 - (performance.now() - t0)));
    });
  }
})();
