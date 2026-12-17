/* =========================================================
   Page logic — builds the page from WEDDING (js/config.js).
   Sections:
     1. Helpers           5. Countdown
     2. SVG artwork        6. Intro doors, music, petals
     3. Photo frames       7. Nav, scroll reveal, lightbox (with gallery navigation)
     4. Fill content       8. Add to calendar, RSVP, share
   ========================================================= */
(function () {
  'use strict';
  const W = WEDDING;

  /* ---------- 1. Helpers ---------- */
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => document.querySelectorAll(s);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fmt = (d, o) => d.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', ...o });

  /* ---------- 2. SVG artwork ---------- */
  const ICONS = {
    ring: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="9" cy="14" r="6"/><circle cx="15" cy="14" r="6"/><path d="M9 4l1.5-2h3L15 4l-3 3z"/></svg>',
    glass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 2h5l-.5 7a3 3 0 01-4 0zM13 2h5l-.5 7a3 3 0 01-4 0zM8.5 11v9M15.5 11v9M6 21h5M13 21h5"/></svg>',
    flower: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><circle cx="12" cy="12" r="2.5"/><path d="M12 9.5C10 6 10 3 12 2c2 1 2 4 0 7.5zM12 14.5c2 3.5 2 6.5 0 7.5-2-1-2-4 0-7.5zM9.5 12C6 14 3 14 2 12c1-2 4-2 7.5 0zM14.5 12c3.5-2 6.5-2 7.5 0-1 2-4 2-7.5 0z"/></svg>'
  };

  // Ornate corner flourish (top-left; mirrored with CSS for other corners)
  const CORNER = '<svg viewBox="0 0 60 60" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M2 58V22Q2 2 22 2h36"/><path d="M8 58V26Q8 8 26 8h32" stroke-width=".7"/><path d="M15 40c0-14 9-25 25-25" stroke-width=".9"/><circle cx="15" cy="15" r="3.2" fill="currentColor"/><path d="M21 21c5-3 10 0 9 5s-6 6-8 3" /><path d="M2 44c7 0 11 4 11 11M44 2c0 7 4 11 11 11" stroke-width=".8"/><circle cx="13" cy="55" r="1.4" fill="currentColor"/><circle cx="55" cy="13" r="1.4" fill="currentColor"/></svg>';

  // Lotus finial that sits on top of the arch frames
  const FINIAL = '<svg viewBox="0 0 80 40"><defs><linearGradient id="fg" x1="0" x2="1"><stop offset="0" stop-color="#9a7224"/><stop offset=".5" stop-color="#f5e3a6"/><stop offset="1" stop-color="#9a7224"/></linearGradient></defs><g fill="url(#fg)" stroke="#8a6420" stroke-width=".6"><path d="M40 2c7 9 7 20 0 33-7-13-7-24 0-33z"/><path d="M40 35c-9-5-20-7-29-2 7-9 18-11 29 2z"/><path d="M40 35c9-5 20-7 29-2-7-9-18-11-29 2z"/><circle cx="40" cy="37.5" r="2.2"/></g></svg>';

  // Section divider ornament
  const ORN = '<svg class="divider" viewBox="0 0 220 22" fill="none" stroke="currentColor" stroke-width="1"><path d="M0 11h80M140 11h80"/><path d="M110 3l8 8-8 8-8-8z" fill="currentColor" fill-opacity=".25"/><circle cx="92" cy="11" r="2.5"/><circle cx="128" cy="11" r="2.5"/><circle cx="84" cy="11" r="1.2" fill="currentColor"/><circle cx="136" cy="11" r="1.2" fill="currentColor"/></svg>';

  // Mandala made of rotated ellipses
  function mandala() {
    let s = '<g fill="none" stroke="currentColor" stroke-width=".6">';
    [[12, 9, 26, -60], [24, 3.5, 12, -86], [8, 13, 24, -32], [16, 4, 9, -14]].forEach(([n, rx, ry, cy]) => {
      for (let i = 0; i < n; i++) s += `<ellipse cx="0" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(${(360 / n) * i})"/>`;
    });
    [8, 40, 74, 97].forEach((r) => (s += `<circle r="${r}" ${r === 97 ? 'stroke-dasharray="2 3"' : ''}/>`));
    for (let i = 0; i < 36; i++) s += `<circle cx="0" cy="-92" r="1.2" fill="currentColor" transform="rotate(${i * 10})"/>`;
    return s + '</g>';
  }

  $$('[data-mandala]').forEach((el) => (el.innerHTML = mandala()));
  $$('[data-orn]').forEach((el) => (el.outerHTML = ORN));
  function addCorners(root = document) {
    root.querySelectorAll('[data-corners]').forEach((el) => {
      if (el.querySelector(':scope > .corner')) return;
      ['tl', 'tr', 'bl', 'br'].forEach((c) => el.insertAdjacentHTML('beforeend', `<span class="corner ${c}">${CORNER}</span>`));
    });
  }

  /* ---------- 3. Photo frames ---------- */
  function photo(src, label) {
    const inner = src
      ? `<div class="ph zoomable"><img src="${esc(src)}" alt="${esc(label)}" loading="lazy"></div>`
      : `<div class="ph"><span class="ph-empty">${esc(label)}</span></div>`;
    return `<div class="rframe"><span class="finial">${FINIAL}</span>${inner}</div>`;
  }

  /* ---------- 4. Fill content ---------- */
  const G = W.groom, B = W.bride;
  $('#mono').textContent = `${G.short[0]} & ${B.short[0]}`;
  $('#famLine').textContent = `${W.family}'s Wedding Invitation`;
  $('#invLine').textContent = `${W.family}'s Wedding Invitation`;
  $('#heroNames').innerHTML = `${esc(G.name)}<span class="amp foil">&amp;</span>${esc(B.name)}`;
  $('#footNames').innerHTML = `${esc(G.short)} &amp; ${esc(B.short)}`;
  $('#tagline').textContent = W.tagline;
  $('#footFam').textContent = `WITH LOVE FROM THE ${W.family.toUpperCase()} FAMILY`;
  $('#muhNote').innerHTML = W.muhurthamNote;
  $('#heroPhoto').innerHTML = photo(W.heroPhoto, `${G.short} & ${B.short}`);

  const dd = new Date(W.displayDate + 'T12:00:00+05:30');
  $('#dateBand').innerHTML =
    `<span>${fmt(dd, { weekday: 'long' })}</span>` +
    `<span class="day">${fmt(dd, { day: '2-digit' })}</span>` +
    `<span>${fmt(dd, { month: 'long' })} ${fmt(dd, { year: 'numeric' })}</span>`;
  $('#bandDate').textContent = `${fmt(dd, { day: '2-digit' })} · ${fmt(dd, { month: '2-digit' })} · ${fmt(dd, { year: 'numeric' })}`;

  const personHTML = (p, role) =>
    `<div class="frame">${photo(p.photo, p.short)}</div>` +
    `<div class="role">${role}</div><h3>${esc(p.name)}</h3>` +
    (p.parents ? `<p class="parents">${esc(p.parents)}</p>` : '');
  $('#groom').innerHTML = personHTML(G, 'The Groom');
  $('#bride').innerHTML = personHTML(B, 'The Bride');

  if (W.bandPhoto) {
    $('#bandBg').style.backgroundImage = `url("${W.bandPhoto}")`;
    $('#band').dataset.full = W.bandPhoto;
  } else {
    $('#band').style.display = 'none';
  }

  $('#eventList').innerHTML = W.events.map((e, i) => `
    <div class="ev reveal" data-corners>
      <div class="ic">${ICONS[e.icon] || ICONS.flower}</div>
      ${e.te ? `<div class="te">${esc(e.te)}</div>` : ''}
      <h3>${esc(e.name)}</h3>
      <div class="date">${esc(e.date)}</div>
      <div class="time">${esc(e.time)}</div>
      ${e.sub ? `<div class="sub">${esc(e.sub)}</div>` : ''}
      <div class="where">${esc(e.place)}</div>
      <button data-ics="${i}">+ Add to Calendar</button>
    </div>`).join('');

  const gallery = W.gallery || [];
  if (gallery.length) {
    $('#galleryGrid').innerHTML = gallery.map((g, i) => `
      <figure class="g-item ${esc(g.layout || 'square')} reveal" data-gallery="${i}">
        <div class="ph"><img src="${esc(g.src)}" alt="${esc(g.caption || `${G.short} & ${B.short}`)}" loading="lazy"></div>
        ${g.caption ? `<figcaption>${esc(g.caption)}</figcaption>` : ''}
      </figure>`).join('');
  } else {
    $('#gallery').remove();
    document.querySelector('nav a[href="#gallery"]')?.remove();
  }

  $('#venueName').textContent = W.venue.name;
  $('#venueAddr').textContent = W.venue.address;
  $('#dirBtn').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(W.venue.mapQuery);
  $('#map').src = 'https://www.google.com/maps?q=' + encodeURIComponent(W.venue.mapQuery) + '&output=embed';

  if (!W.rsvp.whatsapp) { $('#rsvp').remove(); $('#rsvpNav').remove(); }

  addCorners();

  /* ---------- 5. Countdown ---------- */
  const target = new Date(W.muhurtham);
  function tick() {
    let diff = Math.max(0, target - new Date());
    const units = [['Days', 864e5], ['Hours', 36e5], ['Minutes', 6e4], ['Seconds', 1e3]].map(([label, ms]) => {
      const v = Math.floor(diff / ms); diff -= v * ms; return [label, v];
    });
    $('#countdown').innerHTML = units.map(([l, v]) => `<div class="cd"><b>${String(v).padStart(2, '0')}</b><span>${l}</span></div>`).join('');
  }
  tick();
  setInterval(tick, 1000);

  /* ---------- 6. Intro doors, music, petals ---------- */
  const audio = $('#audio'), musicBtn = $('#music');
  if (W.music) { audio.src = W.music; musicBtn.style.display = 'grid'; }

  $('#openBtn').addEventListener('click', () => {
    $('#intro').classList.add('open');
    document.body.classList.remove('locked');
    if (W.music) audio.play().then(() => musicBtn.classList.add('on')).catch(() => {});
    startPetals();
    setTimeout(() => $('#intro').remove(), 1600);
  });
  musicBtn.addEventListener('click', () => {
    if (audio.paused) { audio.play(); musicBtn.classList.add('on'); }
    else { audio.pause(); musicBtn.classList.remove('on'); }
  });

  const PETAL_COLOURS = ['#e8a0a8', '#f2c1c6', '#e9b44c', '#d4707e', '#f5d38a'];
  function petal() {
    const p = document.createElement('div');
    const size = 12 + Math.random() * 14, dur = 9 + Math.random() * 8;
    p.className = 'petal';
    p.style.left = Math.random() * 100 + 'vw';
    p.style.animationDuration = dur + 's';
    p.innerHTML = `<svg width="${size}" height="${size}" viewBox="0 0 20 20" style="animation-duration:${2 + Math.random() * 2}s"><path d="M10 0C15 5 15 13 10 20 5 13 5 5 10 0z" fill="${PETAL_COLOURS[Math.floor(Math.random() * PETAL_COLOURS.length)]}" opacity=".85"/></svg>`;
    $('#petals').appendChild(p);
    setTimeout(() => p.remove(), dur * 1000);
  }
  function startPetals() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    for (let i = 0; i < 14; i++) setTimeout(petal, i * 250);
    setInterval(petal, 1100);
  }

  /* ---------- 7. Nav, scroll reveal, lightbox ---------- */
  addEventListener('scroll', () => $('#nav').classList.toggle('show', scrollY > innerHeight * 0.6), { passive: true });

  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  $$('.reveal').forEach((el) => io.observe(el));

  // Lightbox: gallery photos get next/previous; other photos open on their own
  const lb = $('#lightbox'), lbImg = $('#lightbox img'), lbCap = $('#lightbox figcaption');
  let lbIndex = -1;
  function openLightbox(src, caption = '', index = -1) {
    lbIndex = index;
    lbImg.src = src;
    lbCap.textContent = caption;
    lb.classList.toggle('single', index < 0 || gallery.length < 2);
    lb.classList.add('on');
  }
  function stepLightbox(dir) {
    if (lbIndex < 0) return;
    lbIndex = (lbIndex + dir + gallery.length) % gallery.length;
    openLightbox(gallery[lbIndex].src, gallery[lbIndex].caption || '', lbIndex);
  }
  const closeLightbox = () => lb.classList.remove('on');

  document.addEventListener('click', (e) => {
    const g = e.target.closest('[data-gallery]');
    if (g) { const i = +g.dataset.gallery; openLightbox(gallery[i].src, gallery[i].caption || '', i); return; }
    const z = e.target.closest('.zoomable'); if (!z) return;
    const src = z.dataset.full || z.querySelector('img')?.src; if (src) openLightbox(src);
  });
  $('.lb-prev').addEventListener('click', (e) => { e.stopPropagation(); stepLightbox(-1); });
  $('.lb-next').addEventListener('click', (e) => { e.stopPropagation(); stepLightbox(1); });
  $('.lb-close').addEventListener('click', closeLightbox);
  lb.addEventListener('click', (e) => { if (e.target === lb || e.target.tagName === 'FIGURE') closeLightbox(); });
  addEventListener('keydown', (e) => {
    if (!lb.classList.contains('on')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') stepLightbox(-1);
    if (e.key === 'ArrowRight') stepLightbox(1);
  });
  // Swipe on phones
  let touchX = null;
  lb.addEventListener('touchstart', (e) => (touchX = e.touches[0].clientX), { passive: true });
  lb.addEventListener('touchend', (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX; touchX = null;
    if (Math.abs(dx) > 50) stepLightbox(dx < 0 ? 1 : -1);
  });

  /* ---------- 8. Add to calendar, RSVP, share ---------- */
  const icsDate = (d) => d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const icsText = (s) => String(s).replace(/([,;\\])/g, '\\$1');
  $('#eventList').addEventListener('click', (e) => {
    const i = e.target.dataset.ics; if (i === undefined) return;
    const ev = W.events[i], start = new Date(ev.start), end = new Date(start.getTime() + ev.hours * 36e5);
    const ics = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Wedding Invitation//EN', 'BEGIN:VEVENT',
      `UID:${Date.now()}-${i}@wedding`, `DTSTAMP:${icsDate(new Date())}`,
      `DTSTART:${icsDate(start)}`, `DTEND:${icsDate(end)}`,
      `SUMMARY:${icsText(`${G.short} & ${B.short} — ${ev.name}`)}`,
      `LOCATION:${icsText(`${W.venue.name}, ${W.venue.address}`)}`,
      'END:VEVENT', 'END:VCALENDAR'
    ].join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
    a.download = `${ev.name}-${G.short}-${B.short}.ics`;
    a.click();
  });

  const form = $('#rsvpForm');
  if (form) form.addEventListener('submit', (e) => {
    e.preventDefault();
    const att = document.querySelector('input[name=att]:checked').value;
    const msg = `RSVP — ${G.short} & ${B.short}'s Wedding\n\nName: ${$('#rName').value}\nPhone: ${$('#rPhone').value || '-'}\nResponse: ${att}\nGuests: ${$('#rGuests').value}\nWishes: ${$('#rMsg').value || '-'}`;
    window.open(`https://wa.me/${W.rsvp.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank');
    form.style.display = 'none';
    $('#thanks').style.display = 'block';
  });

  function toast(t) {
    const el = $('#toast'); el.textContent = t; el.classList.add('on');
    setTimeout(() => el.classList.remove('on'), 2200);
  }
  $('#shareBtn').addEventListener('click', async () => {
    const data = { title: document.title, text: `You're invited to ${G.name} & ${B.name}'s wedding — 30th December 2026!`, url: location.href };
    try {
      if (navigator.share) await navigator.share(data);
      else { await navigator.clipboard.writeText(location.href); toast('Link copied!'); }
    } catch (_) { /* user cancelled */ }
  });
})();
