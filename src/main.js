import '@fontsource/titan-one/400.css';
import '@fontsource/nunito/700.css';
import '@fontsource/nunito/800.css';
import '@fontsource/patrick-hand/400.css';
import calendarData from '../data/calendar.json';
import './style.css';

const WEEKDAYS = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];
const TOTAL_PAGES = 2 + calendarData.months.length * 2;

// Month colour themes directly from AI_STUDIO_REDESIGN_PROMPT.md §6
const MONTH_THEMES = {
  1: { bg: '#5BC0EB', second: '#FFD23F', pop: '#F25F4C', dark: '#2E86B0', world: 'blocks', quoteStyle: 'blocks-jan' },
  2: { bg: '#FF9EB5', second: '#8E6CC5', pop: '#FFD23F', dark: '#C9617B', world: 'balloons', quoteStyle: 'speech' },
  3: { bg: '#4CB963', second: '#FFF8E7', pop: '#FF9F1C', dark: '#2B8040', world: 'notebook', quoteStyle: 'strip' },
  4: { bg: '#FF9F1C', second: '#5BC0EB', pop: '#FFF8E7', dark: '#C46C00', world: 'airport', quoteStyle: 'banner' },
  5: { bg: '#FFD23F', second: '#4CB963', pop: '#F25F4C', dark: '#C79600', world: 'village', quoteStyle: 'strip' },
  6: { bg: '#8E6CC5', second: '#FF9EB5', pop: '#FFD23F', dark: '#5B3E8F', world: 'puppet', quoteStyle: 'speech' },
  7: { bg: '#F25F4C', second: '#FFD23F', pop: '#5BC0EB', dark: '#B63424', world: 'classroom', quoteStyle: 'strip' },
  8: { bg: '#FFF8E7', second: '#F25F4C', pop: '#4CB963', dark: '#C9BFA4', world: 'merdeka', quoteStyle: 'bunting-aug' },
  9: { bg: '#5BC0EB', second: '#8E6CC5', pop: '#FF9F1C', dark: '#2E86B0', world: 'science', quoteStyle: 'speech' },
  10: { bg: '#FFD23F', second: '#F25F4C', pop: '#8E6CC5', dark: '#C79600', world: 'kitchen', quoteStyle: 'banner' },
  11: { bg: '#4CB963', second: '#FFD23F', pop: '#FF9EB5', dark: '#2B8040', world: 'detective', quoteStyle: 'strip' },
  12: { bg: '#FF9F1C', second: '#FF9EB5', pop: '#4CB963', dark: '#C46C00', world: 'grad', quoteStyle: 'banner' },
};

// Fixed deterministic rotations per letter index so every print is identical (§3)
const TILE_ROTATIONS = [-5, 4, -3, 6, -4, 3, -6, 5, -2];
const COVER_YEAR_ROTATIONS = [-5, 4, -3, 5];

// Free cells for Mini B (Monday=0 .. Sunday=6, 0-based row index) from §8
const MINI_B_SLOTS = {
  1: { mode: 'cells', row: 0, colStart: 0, colEnd: 3, heightMm: 18 },
  2: { mode: 'header' },
  3: { mode: 'cells', row: 4, colStart: 3, colEnd: 6, heightMm: 18 },
  4: { mode: 'cells', row: 0, colStart: 0, colEnd: 2, heightMm: 18 },
  5: { mode: 'cells', row: 5, colStart: 1, colEnd: 6, heightMm: 16 },
  6: { mode: 'cells', row: 4, colStart: 3, colEnd: 6, heightMm: 18 },
  7: { mode: 'cells', row: 0, colStart: 0, colEnd: 2, heightMm: 18 },
  8: { mode: 'cells', row: 0, colStart: 0, colEnd: 5, heightMm: 18 },
  9: { mode: 'cells', row: 4, colStart: 4, colEnd: 6, heightMm: 18 },
  10: { mode: 'cells', row: 0, colStart: 0, colEnd: 3, heightMm: 18 },
  11: { mode: 'cells', row: 4, colStart: 2, colEnd: 6, heightMm: 18 },
  12: { mode: 'cells', row: 0, colStart: 0, colEnd: 1, heightMm: 18 },
};

// All 24 redesigned minis saved in public/mini/
const READY_MINIS = new Set([
  '01a', '01b',
  '02a', '02b',
  '03a', '03b',
  '04a', '04b',
  '05a', '05b',
  '06a', '06b',
  '07a', '07b',
  '08a', '08b',
  '09a', '09b',
  '10a', '10b',
  '11a', '11b',
  '12a', '12b',
]);

// Exact 7 board-game squares for the back page from §9
const BACK_GAME_SQUARES = [
  { date: '31 Maret', text: 'SPT Tahunan PPh Orang Pribadi 2026', color: '#4CB963' },
  { date: '30 April', text: 'SPT Tahunan PPh Badan 2026', color: '#FF9F1C' },
  { date: '30 April', text: 'SPT Tahunan PPh GloBE, DMTT, UTPR 2025 (tahun pertama dapat diperpanjang sampai 30 Juni)', color: '#5BC0EB' },
  { date: '30 Juni', text: 'GloBE Information Return (GIR) atau notifikasi 2025', color: '#8E6CC5' },
  { date: '30 September', text: 'Pendaftaran WP GloBE yang pertama kali tercakup pada 2026', color: '#FF9EB5' },
  { date: '31 Desember', text: 'Pembayaran pajak tambahan GMT 2026', color: '#F25F4C' },
  { date: '31 Desember', text: 'CbCR dan notifikasi 2026', color: '#FFD23F' },
];

const SVG_NS = 'http://www.w3.org/2000/svg';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
}

function svgEl(tag, attrs = {}) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    node.setAttribute(k, String(v));
  }
  return node;
}

function pad2(n) {
  return String(n).padStart(2, '0');
}

function daysInMonth(year, month1) {
  return new Date(year, month1, 0).getDate();
}

// Monday-first weekday index: Mon=0 .. Sun=6
function firstWeekdayMon0(year, month1) {
  return (new Date(year, month1 - 1, 1).getDay() + 6) % 7;
}

// Reusable hand-cut logo sticker (NEVER uses logo.jpg!)
function buildLogoSticker({ widthMm, tiltDeg = -3, tapeColor = '#FFD23F', rays = false, className = '' }) {
  const wrap = el('div', `logo-sticker-wrap ${className}`.trim());
  wrap.style.width = `${widthMm}mm`;
  wrap.style.transform = `rotate(${tiltDeg}deg)`;

  if (rays) {
    const raySvg = svgEl('svg', { viewBox: '0 0 120 120', class: 'logo-crayon-rays', 'aria-hidden': 'true' });
    const angles = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];
    angles.forEach((a, i) => {
      const rad = (a * Math.PI) / 180;
      const r1 = i % 2 === 0 ? 44 : 47;
      const r2 = i % 2 === 0 ? 58 : 55;
      raySvg.appendChild(
        svgEl('line', {
          x1: 60 + Math.cos(rad) * r1,
          y1: 60 + Math.sin(rad) * r1,
          x2: 60 + Math.cos(rad) * r2,
          y2: 60 + Math.sin(rad) * r2,
          stroke: '#F25F4C',
          'stroke-width': i % 2 === 0 ? '3.5' : '2.2',
          'stroke-linecap': 'round',
        })
      );
    });
    wrap.appendChild(raySvg);
  }

  const img = el('img', 'logo-sticker-img');
  img.src = './brand/logo-sticker.png';
  img.alt = 'BYONDS';
  wrap.appendChild(img);

  const tape = el('span', 'washi-tape washi-tape-logo');
  tape.style.backgroundColor = tapeColor;
  wrap.appendChild(tape);

  return wrap;
}

// Inline SVG wobbly star sticker (sharp in PDF)
function buildStarSvg(sizeMm, fill = '#FFD23F', stroke = '#2B2A33', className = '') {
  const s = svgEl('svg', {
    viewBox: '0 0 40 40',
    class: `sticker-star ${className}`.trim(),
    'aria-hidden': 'true',
  });
  s.style.width = `${sizeMm}mm`;
  s.style.height = `${sizeMm}mm`;
  s.appendChild(
    svgEl('path', {
      d: 'M20 3 L24.8 14.2 L37 15.2 L27.6 23.1 L30.6 35.1 L20 28.6 L9.4 35.1 L12.4 23.1 L3 15.2 L15.2 14.2 Z',
      fill,
      stroke,
      'stroke-width': '2.6',
      'stroke-linejoin': 'round',
    })
  );
  return s;
}

// Decorative bunting rope SVG for August (17mm binding-safe positioning)
function buildBuntingSvg(count = 14) {
  const svg = svgEl('svg', {
    viewBox: '0 0 420 38',
    class: 'aug-bunting-svg',
    preserveAspectRatio: 'none',
    'aria-hidden': 'true',
  });
  svg.appendChild(
    svgEl('path', {
      d: 'M0 6 Q 105 18, 210 8 T 420 6',
      fill: 'none',
      stroke: '#2B2A33',
      'stroke-width': '2.2',
      'stroke-linecap': 'round',
    })
  );
  const step = 420 / count;
  for (let i = 0; i < count; i += 1) {
    const x1 = i * step + 2;
    const x2 = (i + 1) * step - 2;
    const xm = (x1 + x2) / 2;
    const t = xm / 420;
    const yBase = 8 + Math.sin(t * Math.PI * 2) * 3.5;
    svg.appendChild(
      svgEl('polygon', {
        points: `${x1},${yBase} ${x2},${yBase} ${xm},${yBase + 22}`,
        fill: i % 2 === 0 ? '#F25F4C' : '#FFF8E7',
        stroke: '#2B2A33',
        'stroke-width': '2',
        'stroke-linejoin': 'round',
      })
    );
  }
  return svg;
}

// Wobbly cut-paper SVG background shape for side panel
function buildWobblyPanelBg(fill, stroke = '#2B2A33', shadowFill = '#2B2A33', variant = 'blocks') {
  const svg = svgEl('svg', {
    viewBox: '0 0 180 280',
    preserveAspectRatio: 'none',
    class: 'side-panel-svg',
    'aria-hidden': 'true',
  });
  const d =
    variant === 'merdeka'
      ? 'M8 10 L58 6 L112 11 L170 7 L173 68 L169 145 L174 222 L170 272 L116 268 L62 273 L8 269 L12 204 L6 128 L10 56 Z'
      : 'M7 8 Q 48 3, 96 9 T 172 7 L174 88 Q 170 156, 174 218 L171 271 Q 112 276, 56 269 L7 272 Q 3 190, 9 116 Z';
  // Solid offset shadow (zero blur/filter!)
  svg.appendChild(svgEl('path', { d, fill: shadowFill, transform: 'translate(3.5 3.5)' }));
  svg.appendChild(
    svgEl('path', {
      d,
      fill,
      stroke,
      'stroke-width': '3.5',
      'stroke-linejoin': 'round',
    })
  );
  return svg;
}

// Mini month-name letter tiles (Titan One, each letter on its own rotated cut-paper tile!)
function buildMonthLetterTiles(name, theme, isCompact = false) {
  const wrap = el('div', `month-tiles ${theme.world === 'merdeka' ? 'is-merdeka' : ''} ${isCompact ? 'is-compact' : ''}`);
  const palette =
    theme.world === 'blocks'
      ? ['#FFD23F', '#FFF8E7', '#F25F4C', '#4CB963']
      : theme.world === 'merdeka'
        ? ['#F25F4C', '#FFF8E7']
        : [theme.second, '#FFF8E7', theme.pop];

  [...name.toUpperCase()].forEach((ch, idx) => {
    const tile = el('span', 'letter-tile', ch);
    const bg = palette[idx % palette.length];
    const rot = TILE_ROTATIONS[idx % TILE_ROTATIONS.length];
    tile.style.backgroundColor = bg;
    tile.style.color = bg === '#F25F4C' || bg === '#8E6CC5' || bg === '#4CB963' ? '#FFF8E7' : '#2B2A33';
    tile.style.transform = `rotate(${rot}deg)`;
    wrap.appendChild(tile);
  });
  return wrap;
}

/* =========================================================
   PAGE 1: COVER (§9)
   ========================================================= */
function buildCoverPage() {
  const page = el('section', 'page page-cover');
  page.dataset.page = '1';

  const art = el('img', 'cover-bg-art');
  art.src = './art/cover.png';
  art.alt = 'Sampul Kalender Meja BYONDS 2027';
  page.appendChild(art);

  // "2027" in Titan One >= 80pt on tilted cut-paper tiles (top safe below 17mm wire binding!)
  const yearWrap = el('div', 'cover-year-tiles');
  const yearColors = ['#F25F4C', '#5BC0EB', '#4CB963', '#FF9F1C'];
  [...String(calendarData.year)].forEach((digit, idx) => {
    const tile = el('span', 'cover-digit-tile', digit);
    tile.style.backgroundColor = yearColors[idx % yearColors.length];
    tile.style.color = '#FFF8E7';
    tile.style.transform = `rotate(${COVER_YEAR_ROTATIONS[idx]}deg)`;
    yearWrap.appendChild(tile);
  });
  page.appendChild(yearWrap);

  // BYONDS logo sticker 62mm wide dead-center in the open Sun circle
  const logo = buildLogoSticker({
    widthMm: 62,
    tiltDeg: -3,
    tapeColor: '#5BC0EB',
    className: 'cover-center-logo',
  });
  // Add second corner washi tape for authentic scrapbook hold
  const tape2 = el('span', 'washi-tape washi-tape-cover-2');
  tape2.style.backgroundColor = '#F25F4C';
  logo.appendChild(tape2);
  page.appendChild(logo);

  // Title banner & subtitle (NO technical text about A5, bleed, or page count!)
  const titleStrip = el('div', 'cover-title-strip');
  titleStrip.appendChild(el('h1', 'cover-title-main', 'Kalender Meja BYONDS'));
  titleStrip.appendChild(
    el('p', 'cover-title-sub', 'Tanggal merah, tenggat pajak, dan sedikit kenakalan')
  );
  page.appendChild(titleStrip);

  return page;
}

/* =========================================================
   PICTURE PAGES (§7)
   ========================================================= */
function buildQuoteArt(month, theme) {
  const quoteWrap = el('div', `pic-quote-box quote-style-${theme.quoteStyle}`);

  if (month.month === 1) {
    // January: Giant torn paper speech/banner with hand-cut painted red highlight word
    const svgBg = svgEl('svg', {
      viewBox: '0 0 320 155',
      preserveAspectRatio: 'none',
      class: 'quote-svg-bg',
      'aria-hidden': 'true',
    });
    const d = 'M10 14 L82 8 L175 13 L268 7 L312 15 L306 72 L314 134 L250 146 L160 140 L76 148 L12 138 L6 82 Z';
    svgBg.appendChild(svgEl('path', { d, fill: '#2E86B0', transform: 'translate(5 5)' }));
    svgBg.appendChild(svgEl('path', { d, fill: '#FFF8E7', stroke: '#2B2A33', 'stroke-width': '4.5', 'stroke-linejoin': 'round' }));
    quoteWrap.appendChild(svgBg);

    const q = el('blockquote', 'pic-quote-text');
    // Highlight "hari merah." in Tomato red for visual tie-in to the roller scene!
    const parts = month.quote.split('hari merah.');
    if (parts.length === 2) {
      q.append(parts[0]);
      q.appendChild(el('span', 'quote-highlight-red', 'hari merah.'));
      q.append(parts[1]);
    } else {
      q.textContent = month.quote;
    }
    quoteWrap.appendChild(q);
    quoteWrap.appendChild(buildStarSvg(7.5, '#FFD23F', '#2B2A33', 'quote-star-a'));
    quoteWrap.appendChild(buildStarSvg(5.5, '#F25F4C', '#2B2A33', 'quote-star-b'));

    const tapeTop = el('span', 'washi-tape quote-tape-jan');
    tapeTop.style.backgroundColor = '#FFD23F';
    quoteWrap.appendChild(tapeTop);
  } else if (month.month === 8) {
    // August: Wobbly Independence Day speech balloon with crisp red edge!
    const svgBg = svgEl('svg', {
      viewBox: '0 0 360 175',
      preserveAspectRatio: 'none',
      class: 'quote-svg-bg',
      'aria-hidden': 'true',
    });
    const d = 'M16 14 Q 100 5, 190 12 T 342 16 Q 352 78, 340 132 Q 250 140, 215 138 L228 168 L178 139 Q 90 144, 16 134 Q 6 76, 16 14 Z';
    svgBg.appendChild(svgEl('path', { d, fill: '#F25F4C', transform: 'translate(5 5)' }));
    svgBg.appendChild(svgEl('path', { d, fill: '#FFFFFF', stroke: '#2B2A33', 'stroke-width': '4.5', 'stroke-linejoin': 'round' }));
    quoteWrap.appendChild(svgBg);

    const q = el('blockquote', 'pic-quote-text quote-text-aug', month.quote);
    quoteWrap.appendChild(q);
    quoteWrap.appendChild(buildStarSvg(7, '#4CB963', '#2B2A33', 'quote-star-aug'));
  } else if (month.month === 2) {
    // Februari: bouncy bubblegum speech bubble with floating pink dot!
    const svgBg = svgEl('svg', { viewBox: '0 0 340 165', preserveAspectRatio: 'none', class: 'quote-svg-bg', 'aria-hidden': 'true' });
    const d = 'M22 18 Q 100 4, 180 12 T 318 20 Q 336 74, 316 124 Q 210 134, 130 130 L102 158 L98 130 Q 24 134, 14 96 Q 6 52, 22 18 Z';
    svgBg.appendChild(svgEl('path', { d, fill: '#8E6CC5', transform: 'translate(5 5)' }));
    svgBg.appendChild(svgEl('path', { d, fill: '#FFF8E7', stroke: '#2B2A33', 'stroke-width': '4.5', 'stroke-linejoin': 'round' }));
    quoteWrap.appendChild(svgBg);
    quoteWrap.appendChild(el('blockquote', 'pic-quote-text quote-text-feb', month.quote));
    quoteWrap.appendChild(buildStarSvg(7, '#FFD23F', '#2B2A33', 'quote-star-a'));
  } else if (month.month === 3) {
    // Maret: torn ruled school notebook sheet with gold star sticker!
    const svgBg = svgEl('svg', { viewBox: '0 0 330 155', preserveAspectRatio: 'none', class: 'quote-svg-bg', 'aria-hidden': 'true' });
    const d = 'M8 10 L318 8 L322 142 L10 146 Z';
    svgBg.appendChild(svgEl('path', { d, fill: '#FF9F1C', transform: 'translate(5 5)' }));
    svgBg.appendChild(svgEl('path', { d, fill: '#FFF8E7', stroke: '#2B2A33', 'stroke-width': '4.2', 'stroke-linejoin': 'round' }));
    [38, 66, 94, 122].forEach((y) => {
      svgBg.appendChild(svgEl('line', { x1: 12, y1: y, x2: 318, y2: y, stroke: '#5BC0EB', 'stroke-width': '1.6', opacity: '0.65' }));
    });
    svgBg.appendChild(svgEl('line', { x1: 30, y1: 12, x2: 30, y2: 144, stroke: '#F25F4C', 'stroke-width': '2' }));
    quoteWrap.appendChild(svgBg);
    quoteWrap.appendChild(el('blockquote', 'pic-quote-text quote-text-mar', month.quote));
    quoteWrap.appendChild(buildStarSvg(9, '#FFD23F', '#2B2A33', 'quote-star-a'));
  } else if (month.month === 4) {
    // April: cut-paper boarding-pass / luggage tag with dotted flight path!
    const svgBg = svgEl('svg', { viewBox: '0 0 340 160', preserveAspectRatio: 'none', class: 'quote-svg-bg', 'aria-hidden': 'true' });
    const d = 'M22 10 L328 12 L330 146 L22 148 L8 78 Z';
    svgBg.appendChild(svgEl('path', { d, fill: '#5BC0EB', transform: 'translate(5 5)' }));
    svgBg.appendChild(svgEl('path', { d, fill: '#FFF8E7', stroke: '#2B2A33', 'stroke-width': '4.2', 'stroke-linejoin': 'round' }));
    svgBg.appendChild(svgEl('circle', { cx: '26', cy: '78', r: '6', fill: '#FF9F1C', stroke: '#2B2A33', 'stroke-width': '2.5' }));
    quoteWrap.appendChild(svgBg);
    quoteWrap.appendChild(el('blockquote', 'pic-quote-text quote-text-apr', month.quote));
    const tape = el('span', 'washi-tape quote-tape-jan');
    tape.style.backgroundColor = '#5BC0EB';
    quoteWrap.appendChild(tape);
  } else if (month.month === 5) {
    // Mei: toy play-shop scalloped awning price tag!
    const svgBg = svgEl('svg', { viewBox: '0 0 340 160', preserveAspectRatio: 'none', class: 'quote-svg-bg', 'aria-hidden': 'true' });
    const d = 'M10 10 L328 12 L326 144 L298 134 L268 146 L236 134 L204 146 L170 134 L136 146 L104 134 L72 146 L40 134 L10 144 Z';
    svgBg.appendChild(svgEl('path', { d, fill: '#4CB963', transform: 'translate(5 5)' }));
    svgBg.appendChild(svgEl('path', { d, fill: '#FFF8E7', stroke: '#2B2A33', 'stroke-width': '4.2', 'stroke-linejoin': 'round' }));
    quoteWrap.appendChild(svgBg);
    quoteWrap.appendChild(el('blockquote', 'pic-quote-text quote-text-mid', month.quote));
  } else if (month.month === 6) {
    // Juni: puppet-theatre starburst / guilty speech burst!
    const svgBg = svgEl('svg', { viewBox: '0 0 340 165', preserveAspectRatio: 'none', class: 'quote-svg-bg', 'aria-hidden': 'true' });
    const d = 'M18 16 Q 90 4, 175 16 Q 260 4, 326 18 Q 338 80, 320 136 Q 210 146, 130 134 L86 160 L92 132 Q 16 136, 12 86 Q 8 44, 18 16 Z';
    svgBg.appendChild(svgEl('path', { d, fill: '#FF9EB5', transform: 'translate(5 5)' }));
    svgBg.appendChild(svgEl('path', { d, fill: '#FFF8E7', stroke: '#2B2A33', 'stroke-width': '4.5', 'stroke-linejoin': 'round' }));
    quoteWrap.appendChild(svgBg);
    quoteWrap.appendChild(el('blockquote', 'pic-quote-text quote-text-mar', month.quote));
  } else if (month.month === 7) {
    // Juli: raised-hand classroom flashcard pinned with masking tape!
    const svgBg = svgEl('svg', { viewBox: '0 0 340 165', preserveAspectRatio: 'none', class: 'quote-svg-bg', 'aria-hidden': 'true' });
    const d = 'M12 12 L330 8 L326 148 L8 152 Z';
    svgBg.appendChild(svgEl('path', { d, fill: '#FFD23F', transform: 'translate(5 5)' }));
    svgBg.appendChild(svgEl('path', { d, fill: '#FFF8E7', stroke: '#2B2A33', 'stroke-width': '4.5', 'stroke-linejoin': 'round' }));
    quoteWrap.appendChild(svgBg);
    quoteWrap.appendChild(el('blockquote', 'pic-quote-text quote-text-mid', month.quote));
    const tape = el('span', 'washi-tape quote-tape-jan');
    tape.style.backgroundColor = '#5BC0EB';
    quoteWrap.appendChild(tape);
  } else if (month.month === 9) {
    // September: wobbly science-kit cloud bubble!
    const svgBg = svgEl('svg', { viewBox: '0 0 330 155', preserveAspectRatio: 'none', class: 'quote-svg-bg', 'aria-hidden': 'true' });
    const d = 'M30 22 Q 80 4, 150 14 Q 230 2, 295 20 Q 326 42, 316 86 Q 322 132, 268 140 Q 190 148, 120 138 Q 40 148, 16 112 Q 2 62, 30 22 Z';
    svgBg.appendChild(svgEl('path', { d, fill: '#8E6CC5', transform: 'translate(5 5)' }));
    svgBg.appendChild(svgEl('path', { d, fill: '#FFF8E7', stroke: '#2B2A33', 'stroke-width': '4.2', 'stroke-linejoin': 'round' }));
    quoteWrap.appendChild(svgBg);
    quoteWrap.appendChild(el('blockquote', 'pic-quote-text quote-text-mar', month.quote));
  } else if (month.month === 10) {
    // Oktober: kitchen recipe-card quote!
    const svgBg = svgEl('svg', { viewBox: '0 0 330 150', preserveAspectRatio: 'none', class: 'quote-svg-bg', 'aria-hidden': 'true' });
    const d = 'M8 12 L322 10 L320 138 L10 140 Z';
    svgBg.appendChild(svgEl('path', { d, fill: '#F25F4C', transform: 'translate(5 5)' }));
    svgBg.appendChild(svgEl('path', { d, fill: '#FFF8E7', stroke: '#2B2A33', 'stroke-width': '4.5', 'stroke-linejoin': 'round' }));
    quoteWrap.appendChild(svgBg);
    quoteWrap.appendChild(el('blockquote', 'pic-quote-text quote-text-mar', month.quote));
    const tape = el('span', 'washi-tape quote-tape-jan');
    tape.style.backgroundColor = '#8E6CC5';
    quoteWrap.appendChild(tape);
  } else if (month.month === 11) {
    // November: detective clue-tag taped onto blanket fort!
    const svgBg = svgEl('svg', { viewBox: '0 0 335 155', preserveAspectRatio: 'none', class: 'quote-svg-bg', 'aria-hidden': 'true' });
    const d = 'M10 14 L322 10 L328 140 L12 146 Z';
    svgBg.appendChild(svgEl('path', { d, fill: '#FF9EB5', transform: 'translate(5 5)' }));
    svgBg.appendChild(svgEl('path', { d, fill: '#FFF8E7', stroke: '#2B2A33', 'stroke-width': '4.2', 'stroke-linejoin': 'round' }));
    quoteWrap.appendChild(svgBg);
    quoteWrap.appendChild(el('blockquote', 'pic-quote-text quote-text-mid', month.quote));
    const tape = el('span', 'washi-tape quote-tape-jan');
    tape.style.backgroundColor = '#FFD23F';
    quoteWrap.appendChild(tape);
  } else {
    // Desember: graduation diploma ribbon banner with pink bow seal!
    const svgBg = svgEl('svg', {
      viewBox: '0 0 340 165',
      preserveAspectRatio: 'none',
      class: 'quote-svg-bg',
      'aria-hidden': 'true',
    });
    const d = 'M14 14 Q 100 7, 185 13 L328 10 L324 144 Q 230 150, 145 142 L10 148 L16 80 Z';
    svgBg.appendChild(svgEl('path', { d, fill: '#C46C00', transform: 'translate(5 5)' }));
    svgBg.appendChild(svgEl('path', { d, fill: '#FFF8E7', stroke: '#2B2A33', 'stroke-width': '4.5', 'stroke-linejoin': 'round' }));
    // Pink diploma ribbon strip across lower-right corner
    svgBg.appendChild(svgEl('path', { d: 'M242 12 L272 12 L272 146 L242 146 Z', fill: '#FF9EB5', opacity: '0.35' }));
    svgBg.appendChild(svgEl('path', { d: 'M12 108 L325 108 L325 128 L12 128 Z', fill: '#FF9EB5', opacity: '0.35' }));
    quoteWrap.appendChild(svgBg);
    quoteWrap.appendChild(el('blockquote', 'pic-quote-text quote-text-des', month.quote));
    // Wax seal / graduation bow star accent
    quoteWrap.appendChild(buildStarSvg(8.5, '#FF9EB5', '#2B2A33', 'quote-star-a'));
    const tape = el('span', 'washi-tape quote-tape-jan');
    tape.style.backgroundColor = '#4CB963';
    quoteWrap.appendChild(tape);
  }

  const sourceTape = el('p', 'pic-source-tape', month.source);
  sourceTape.style.backgroundColor = month.month === 8 ? '#FFD23F' : theme.second;
  sourceTape.style.color = '#2B2A33';
  quoteWrap.appendChild(sourceTape);

  return quoteWrap;
}

function buildPicturePage(month, pageNumber) {
  const theme = MONTH_THEMES[month.month];
  const page = el('section', `page page-picture month-pic-${month.month}`);
  page.dataset.page = String(pageNumber);
  page.style.setProperty('--m-bg', theme.bg);
  page.style.setProperty('--m-second', theme.second);
  page.style.setProperty('--m-pop', theme.pop);
  page.style.setProperty('--m-dark', theme.dark);

  const img = el('img', 'pic-full-art');
  img.src = `./${month.image}`;
  img.alt = `Ilustrasi ${month.name} ${calendarData.year}`;
  page.appendChild(img);

  // Subtle decorative bunting strip behind top binding edge on August
  if (month.month === 8) {
    const bunt = buildBuntingSvg(16);
    bunt.classList.add('pic-aug-bunting');
    page.appendChild(bunt);
  }

  // Quote & source tape (upper-left calm space)
  page.appendChild(buildQuoteArt(month, theme));

  // Corner month sticker (bottom-left, safe 11mm from edges)
  const monthSticker = el('div', 'pic-month-sticker');
  monthSticker.style.backgroundColor = month.month === 8 ? '#F25F4C' : theme.pop;
  monthSticker.style.color = '#FFF8E7';
  monthSticker.appendChild(el('span', 'pic-sticker-num', pad2(month.month)));
  monthSticker.appendChild(el('span', 'pic-sticker-name', month.name));
  page.appendChild(monthSticker);

  // Corner logo sticker (15mm wide, below top 17mm binding edge!)
  const logo = buildLogoSticker({
    widthMm: 15,
    tiltDeg: 4,
    tapeColor: month.month === 1 ? '#F25F4C' : '#4CB963',
    className: 'pic-logo-corner',
  });
  page.appendChild(logo);

  // Mandatory 6.5pt caption at bottom edge (safe >= 11mm from bottom/sides)
  page.appendChild(
    el('p', 'pic-disclaimer', 'Karikatur satire. Ilustrasi buatan AI, bukan foto.')
  );

  return page;
}

/* =========================================================
   DATE PAGES (§8) — Activity Book Worlds
   ========================================================= */
function buildCalendarGrid(month, theme) {
  const wrap = el('div', `cal-wrap cal-world-${theme.world}`);

  // Weekday headers (Monday first!)
  const head = el('div', 'cal-weekdays');
  WEEKDAYS.forEach((label, idx) => {
    const cell = el('div', `cal-wd ${idx === 6 ? 'is-sun' : ''}`, label);
    if (theme.world === 'blocks') {
      cell.style.backgroundColor = idx === 6 ? '#F25F4C' : idx % 2 === 0 ? '#FFD23F' : '#FFF8E7';
      cell.style.color = idx === 6 ? '#FFF8E7' : '#2B2A33';
    } else if (theme.world === 'merdeka') {
      cell.style.backgroundColor = idx === 6 ? '#F25F4C' : '#4CB963';
      cell.style.color = '#FFF8E7';
    } else {
      cell.style.backgroundColor = idx === 6 ? '#F25F4C' : theme.second;
      cell.style.color = idx === 6 ? '#FFF8E7' : '#2B2A33';
    }
    head.appendChild(cell);
  });
  wrap.appendChild(head);

  const offset = firstWeekdayMon0(calendarData.year, month.month);
  const totalDays = daysInMonth(calendarData.year, month.month);
  const rows = Math.ceil((offset + totalDays) / 7);

  // Group deadlines & important days
  const dlByDay = new Map();
  for (const dl of month.deadlines || []) {
    const k = String(dl.day);
    if (!dlByDay.has(k)) dlByDay.set(k, []);
    dlByDay.get(k).push(dl);
  }
  const impByDay = new Map();
  for (const imp of month.important || []) {
    const k = String(imp.day);
    if (!impByDay.has(k)) impByDay.set(k, []);
    impByDay.get(k).push(imp);
  }

  const grid = el('div', 'cal-grid');
  grid.style.gridTemplateRows = `repeat(${rows}, minmax(0, 1fr))`;

  const miniBSpec = MINI_B_SLOTS[month.month];
  const miniBKey = `${pad2(month.month)}b`;
  const hasMiniB = miniBSpec && miniBSpec.mode === 'cells' && READY_MINIS.has(miniBKey);

  for (let i = 0; i < rows * 7; i += 1) {
    const row = Math.floor(i / 7);
    const col = i % 7;
    const dayNum = i - offset + 1;

    // Empty cell (NO grey adjacent-month dates per §8!)
    if (dayNum < 1 || dayNum > totalDays) {
      const empty = el('div', 'cal-cell is-empty');
      // Place Mini B cleanly inside the reserved free-cell span (Jan Mon–Thu row 1!)
      if (hasMiniB && row === miniBSpec.row && col === miniBSpec.colStart) {
        const spanCount = miniBSpec.colEnd - miniBSpec.colStart + 1;
        const playground = el('div', 'mini-b-playground');
        playground.style.width = `calc(${spanCount * 100}% + ${(spanCount - 1) * 1.1}mm)`;

        // Tiny crayon motion lines / snooze arcs (NO invented words or Zzz text!)
        const doodle = svgEl('svg', { viewBox: '0 0 120 50', class: 'mini-b-doodle', 'aria-hidden': 'true' });
        doodle.appendChild(svgEl('path', { d: 'M14 34 Q 26 26, 34 36', fill: 'none', stroke: '#2B2A33', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-dasharray': '3 3' }));
        doodle.appendChild(svgEl('path', { d: 'M82 14 Q 90 10, 96 18', fill: 'none', stroke: '#F25F4C', 'stroke-width': '2.2', 'stroke-linecap': 'round' }));
        doodle.appendChild(svgEl('path', { d: 'M86 24 Q 94 20, 100 28', fill: 'none', stroke: '#F25F4C', 'stroke-width': '2', 'stroke-linecap': 'round' }));
        // Tiny playful footsteps leading right across the empty cells
        doodle.appendChild(svgEl('ellipse', { cx: '18', cy: '41', rx: '4', ry: '2', fill: '#2E86B0', transform: 'rotate(-14 18 41)' }));
        doodle.appendChild(svgEl('ellipse', { cx: '32', cy: '38', rx: '4', ry: '2', fill: '#2E86B0', transform: 'rotate(10 32 38)' }));
        playground.appendChild(doodle);

        const miniImg = el('img', 'mini-b-img');
        miniImg.src = `./mini/${miniBKey}.png`;
        miniImg.alt = `Pak Presiden mini ${month.name}`;
        miniImg.style.height = `${miniBSpec.heightMm}mm`;
        playground.appendChild(miniImg);

        // Little brick toy prop beside him in January's empty cells
        if (month.month === 1) {
          const brick = svgEl('svg', { viewBox: '0 0 38 22', class: 'mini-b-brick', 'aria-hidden': 'true' });
          brick.appendChild(svgEl('rect', { x: '6', y: '2', width: '9', height: '5', rx: '1.5', fill: '#F25F4C', stroke: '#2B2A33', 'stroke-width': '1.8' }));
          brick.appendChild(svgEl('rect', { x: '23', y: '2', width: '9', height: '5', rx: '1.5', fill: '#F25F4C', stroke: '#2B2A33', 'stroke-width': '1.8' }));
          brick.appendChild(svgEl('rect', { x: '2', y: '6', width: '34', height: '14', rx: '2', fill: '#F25F4C', stroke: '#2B2A33', 'stroke-width': '2' }));
          playground.appendChild(brick);
        }

        empty.appendChild(playground);
      }
      grid.appendChild(empty);
      continue;
    }

    const key = String(dayNum);
    const holidayName = month.holidays?.[key];
    const cutiName = month.cutiBersama?.[key];
    const dayDeadlines = dlByDay.get(key) || [];
    const dayImportant = impByDay.get(key) || [];

    const cell = el('div', 'cal-cell');
    if (col === 6) cell.classList.add('is-sun');
    if (holidayName) cell.classList.add('is-holiday');
    if (cutiName) cell.classList.add('is-cuti');

    const top = el('div', 'cal-cell-top');
    top.appendChild(el('span', 'cal-num', dayNum));
    if (dayImportant.length > 0) {
      top.appendChild(buildStarSvg(3.4, '#FFD23F', '#2B2A33', 'cal-imp-star'));
    }
    cell.appendChild(top);

    const content = el('div', 'cal-cell-content');
    // FULL unwrapped holiday name — NEVER truncated with "..." (§8)
    if (holidayName) {
      content.appendChild(el('span', 'sticker-holiday', holidayName));
    }
    if (cutiName) {
      content.appendChild(el('span', 'sticker-cuti', `Cuti bersama ${cutiName}`));
    }

    for (const dl of dayDeadlines) {
      if (dl.tab) {
        const isMajor = dl.kind === 'major';
        const tag = el('span', isMajor ? 'tax-tab tax-tab-major' : 'tax-tab tax-tab-tax');
        if (isMajor) tag.appendChild(el('span', 'tax-star', '★ '));
        tag.append(dl.tab);
        content.appendChild(tag);
      } else {
        // Un-tabbed secondary deadline marker so full detail still lives in side panel
        const dot = el('span', dl.kind === 'major' ? 'tax-dot tax-dot-major' : 'tax-dot tax-dot-tax', '•');
        dot.title = dl.text;
        top.appendChild(dot);
      }
    }

    cell.appendChild(content);
    grid.appendChild(cell);
  }

  wrap.appendChild(grid);
  return wrap;
}

function buildSidePanel(month, theme) {
  const aside = el('aside', `side-panel side-world-${theme.world}`);
  aside.appendChild(buildWobblyPanelBg('#FFF8E7', '#2B2A33', theme.dark, theme.world));

  const inner = el('div', 'side-inner');

  // Mini A (large, 36–40mm tall) climbing/running right at the side panel top!
  const miniAKey = `${pad2(month.month)}a`;
  if (READY_MINIS.has(miniAKey)) {
    const miniWrap = el('div', 'mini-a-mount');
    // Tiny crayon action dashes behind Mini A running
    const sparks = svgEl('svg', { viewBox: '0 0 80 60', class: 'mini-a-sparks', 'aria-hidden': 'true' });
    sparks.appendChild(svgEl('line', { x1: '4', y1: '24', x2: '20', y2: '24', stroke: '#F25F4C', 'stroke-width': '3', 'stroke-linecap': 'round' }));
    sparks.appendChild(svgEl('line', { x1: '8', y1: '36', x2: '22', y2: '34', stroke: '#FFD23F', 'stroke-width': '3', 'stroke-linecap': 'round' }));
    miniWrap.appendChild(sparks);

    const img = el('img', 'mini-a-img');
    img.src = `./mini/${miniAKey}.png`;
    img.alt = `Pak Presiden mini ${month.name}`;
    miniWrap.appendChild(img);
    aside.appendChild(miniWrap);
  }

  // "Tenggat Pajak" heading with playful shape, list plain left-aligned >= 7.5pt
  const dlHead = el('div', 'side-ribbon side-ribbon-tax', 'Tenggat Pajak');
  dlHead.style.backgroundColor = theme.world === 'merdeka' ? '#4CB963' : '#5BC0EB';
  dlHead.style.color = theme.world === 'merdeka' ? '#FFF8E7' : '#2B2A33';
  inner.appendChild(dlHead);

  const dlList = el('ul', 'side-list');
  for (const dl of month.deadlines || []) {
    const li = el('li', dl.kind === 'major' ? 'side-item is-major' : 'side-item');
    li.appendChild(el('strong', 'side-day', `${dl.day} ${month.short}:`));
    if (dl.kind === 'major') li.appendChild(el('span', 'side-star', ' ★ '));
    else li.append(' ');
    li.append(dl.text);
    dlList.appendChild(li);
  }
  inner.appendChild(dlList);

  if ((month.important || []).length > 0) {
    const impHead = el('div', 'side-ribbon side-ribbon-imp', 'Hari Penting');
    impHead.style.backgroundColor = '#F25F4C';
    impHead.style.color = '#FFF8E7';
    inner.appendChild(impHead);

    const impList = el('ul', 'side-list');
    for (const imp of month.important) {
      const li = el('li', 'side-item');
      li.appendChild(el('strong', 'side-day', `${imp.day} ${month.short}:`));
      li.append(` ${imp.text}`);
      impList.appendChild(li);
    }
    inner.appendChild(impList);
  }

  // Handwritten Patrick Hand note space when room permits
  if ((month.deadlines || []).length <= 4 && (month.important || []).length <= 2) {
    const memo = el('div', 'side-memo');
    memo.appendChild(el('span', 'side-memo-label', 'Catatan:'));
    memo.appendChild(el('span', 'side-memo-line'));
    memo.appendChild(el('span', 'side-memo-line'));
    inner.appendChild(memo);
  }

  if (month.footnote) {
    inner.appendChild(el('p', 'side-footnote', month.footnote));
  }

  inner.appendChild(
    el('p', 'side-disclaimer', 'Tanggal dapat berubah. Cek pengumuman resmi DJP dan pemerintah.')
  );

  // Corner masking tape holding the side panel
  const tape = el('span', 'washi-tape side-tape');
  tape.style.backgroundColor = theme.world === 'merdeka' ? '#FFD23F' : '#F25F4C';
  aside.appendChild(tape);

  aside.appendChild(inner);
  return aside;
}

function buildDatePage(month, pageNumber) {
  const theme = MONTH_THEMES[month.month];
  const page = el('section', `page page-date date-world-${theme.world}`);
  page.dataset.page = String(pageNumber);
  page.style.setProperty('--m-bg', theme.bg);
  page.style.setProperty('--m-second', theme.second);
  page.style.setProperty('--m-pop', theme.pop);
  page.style.setProperty('--m-dark', theme.dark);

  // Full-bleed world background decorations (behind safe area!)
  if (month.month === 1) {
    // January toy-blocks background accents near outer edges only
    const deco = svgEl('svg', { viewBox: '0 0 216 154', class: 'bg-deco-svg', 'aria-hidden': 'true' });
    // Subtle crayon diagonal stripes in upper binding zone
    for (let x = -20; x < 240; x += 18) {
      deco.appendChild(
        svgEl('line', {
          x1: x,
          y1: 0,
          x2: x + 16,
          y2: 20,
          stroke: 'rgba(255,255,255,0.22)',
          'stroke-width': '5',
        })
      );
    }
    // Toy block studs along very bottom edge
    for (let x = 14; x < 142; x += 14) {
      deco.appendChild(svgEl('rect', { x, y: 147, width: 9, height: 5, rx: 1.2, fill: '#FFD23F', stroke: '#2B2A33', 'stroke-width': '0.9' }));
    }
    page.appendChild(deco);
  } else if (month.month === 2) {
    // Februari: floating bubblegum circles & balloon accents in outer margins
    const deco = svgEl('svg', { viewBox: '0 0 216 154', class: 'bg-deco-svg', 'aria-hidden': 'true' });
    deco.appendChild(svgEl('circle', { cx: '10', cy: '12', r: '8', fill: '#8E6CC5', opacity: '0.35' }));
    deco.appendChild(svgEl('circle', { cx: '205', cy: '16', r: '10', fill: '#FFD23F', opacity: '0.45' }));
    deco.appendChild(svgEl('circle', { cx: '6', cy: '132', r: '9', fill: '#FFF8E7', opacity: '0.45' }));
    deco.appendChild(svgEl('circle', { cx: '208', cy: '140', r: '11', fill: '#8E6CC5', opacity: '0.3' }));
    page.appendChild(deco);
  } else if (month.month === 3) {
    // Maret: school exercise book notebook lines & orange margin rule
    const deco = svgEl('svg', { viewBox: '0 0 216 154', class: 'bg-deco-svg', 'aria-hidden': 'true' });
    for (let y = 10; y < 154; y += 9) {
      deco.appendChild(svgEl('line', { x1: 0, y1: y, x2: 216, y2: y, stroke: 'rgba(255,248,231,0.28)', 'stroke-width': '0.6' }));
    }
    deco.appendChild(svgEl('line', { x1: 8, y1: 0, x2: 8, y2: 154, stroke: '#FF9F1C', 'stroke-width': '1.2', opacity: '0.55' }));
    page.appendChild(deco);
  } else if (month.month === 4) {
    // April: dotted flight path curving around the entire page + folded paper plane SVG
    const deco = svgEl('svg', { viewBox: '0 0 216 154', class: 'bg-deco-svg', 'aria-hidden': 'true' });
    deco.appendChild(
      svgEl('path', {
        d: 'M-6 140 Q 45 150, 88 148 T 206 138 Q 213 102, 208 42 Q 198 10, 148 9',
        fill: 'none',
        stroke: '#FFF8E7',
        'stroke-width': '1.2',
        'stroke-dasharray': '3.5 3',
        'stroke-linecap': 'round',
      })
    );
    deco.appendChild(
      svgEl('polygon', {
        points: '146,9 159,4 155,14 152,10',
        fill: '#FFF8E7',
        stroke: '#2B2A33',
        'stroke-width': '0.8',
      })
    );
    page.appendChild(deco);
  } else if (month.month === 5) {
    // Mei: toy village market awning stripes across top binding zone
    const deco = svgEl('svg', { viewBox: '0 0 216 154', class: 'bg-deco-svg', 'aria-hidden': 'true' });
    for (let x = 0; x < 216; x += 18) {
      deco.appendChild(svgEl('rect', { x, y: 0, width: 9, height: 10, fill: '#4CB963', opacity: '0.55' }));
      deco.appendChild(svgEl('circle', { cx: x + 4.5, cy: 10, r: 4.5, fill: '#4CB963', opacity: '0.55' }));
    }
    page.appendChild(deco);
  } else if (month.month === 6) {
    // Juni: puppet-theatre draped curtain corners
    const deco = svgEl('svg', { viewBox: '0 0 216 154', class: 'bg-deco-svg', 'aria-hidden': 'true' });
    deco.appendChild(svgEl('path', { d: 'M0 0 L48 0 Q 24 22, 0 58 Z', fill: '#FF9EB5', stroke: '#2B2A33', 'stroke-width': '1' }));
    deco.appendChild(svgEl('path', { d: 'M216 0 L168 0 Q 192 22, 216 58 Z', fill: '#FF9EB5', stroke: '#2B2A33', 'stroke-width': '1' }));
    page.appendChild(deco);
  } else if (month.month === 7) {
    // Juli: classroom chalkboard polka speckles & yellow bottom ruler
    const deco = svgEl('svg', { viewBox: '0 0 216 154', class: 'bg-deco-svg', 'aria-hidden': 'true' });
    for (let x = 8; x < 216; x += 12) {
      deco.appendChild(svgEl('line', { x1: x, y1: 147, x2: x, y2: 154, stroke: '#FFD23F', 'stroke-width': '1.2' }));
    }
    deco.appendChild(svgEl('rect', { x: 0, y: 148, width: 216, height: 6, fill: '#FFD23F', opacity: '0.5' }));
    page.appendChild(deco);
  } else if (month.month === 9) {
    // September: science-kit floating beaker bubbles along edges
    const deco = svgEl('svg', { viewBox: '0 0 216 154', class: 'bg-deco-svg', 'aria-hidden': 'true' });
    [[10,16,5],[204,12,7],[208,136,8],[14,142,6],[196,146,4]].forEach(([cx,cy,r]) => {
      deco.appendChild(svgEl('circle', { cx, cy, r, fill: 'none', stroke: '#FFF8E7', 'stroke-width': '1.2', opacity: '0.7' }));
    });
    page.appendChild(deco);
  } else if (month.month === 10) {
    // Oktober: toy-kitchen red gingham trim along bottom
    const deco = svgEl('svg', { viewBox: '0 0 216 154', class: 'bg-deco-svg', 'aria-hidden': 'true' });
    for (let x = 0; x < 216; x += 8) {
      deco.appendChild(svgEl('rect', { x, y: 146, width: 4, height: 8, fill: '#F25F4C', opacity: '0.45' }));
    }
    page.appendChild(deco);
  } else if (month.month === 11) {
    // November: detective clue trail dashed line looping around outer edge
    const deco = svgEl('svg', { viewBox: '0 0 216 154', class: 'bg-deco-svg', 'aria-hidden': 'true' });
    deco.appendChild(svgEl('path', { d: 'M8 146 Q 90 152, 206 144 Q 212 90, 208 20', fill: 'none', stroke: '#FFD23F', 'stroke-width': '1.4', 'stroke-dasharray': '4 4' }));
    page.appendChild(deco);
  } else if (month.month === 8) {
    // August festive bunting across top edge + subtle diagonal confetti dots near edges
    page.appendChild(buildBuntingSvg(18));
    const deco = svgEl('svg', { viewBox: '0 0 216 154', class: 'bg-deco-svg', 'aria-hidden': 'true' });
    deco.appendChild(svgEl('circle', { cx: '10', cy: '140', r: '5', fill: '#F25F4C', opacity: '0.25' }));
    deco.appendChild(svgEl('circle', { cx: '204', cy: '132', r: '6', fill: '#4CB963', opacity: '0.25' }));
    deco.appendChild(svgEl('circle', { cx: '192', cy: '146', r: '3.5', fill: '#FFD23F', opacity: '0.55' }));
    page.appendChild(deco);
  } else if (month.month === 12) {
    // Desember: graduation diploma ribbons & floating plate/cutlery confetti in outer margins
    const deco = svgEl('svg', { viewBox: '0 0 216 154', class: 'bg-deco-svg', 'aria-hidden': 'true' });
    // Subtle pink ribbon trim along bottom margin
    deco.appendChild(svgEl('rect', { x: 0, y: 147, width: 216, height: 7, fill: '#FF9EB5', opacity: '0.6' }));
    for (let x = 14; x < 216; x += 28) {
      deco.appendChild(svgEl('rect', { x, y: 147, width: 10, height: 7, fill: '#4CB963', opacity: '0.55' }));
    }
    // Floating little confetti streamers & dinner-plate circles near corners
    deco.appendChild(svgEl('circle', { cx: '9', cy: '14', r: '5.5', fill: '#FFF8E7', stroke: '#2B2A33', 'stroke-width': '0.9', opacity: '0.75' }));
    deco.appendChild(svgEl('circle', { cx: '9', cy: '14', r: '3.1', fill: 'none', stroke: '#FF9EB5', 'stroke-width': '0.8', opacity: '0.85' }));
    deco.appendChild(svgEl('circle', { cx: '206', cy: '18', r: '5.5', fill: '#FFF8E7', stroke: '#2B2A33', 'stroke-width': '0.9', opacity: '0.75' }));
    deco.appendChild(svgEl('circle', { cx: '206', cy: '18', r: '3.1', fill: 'none', stroke: '#4CB963', 'stroke-width': '0.8', opacity: '0.85' }));
    deco.appendChild(svgEl('path', { d: 'M14 140 Q 22 135, 30 142', fill: 'none', stroke: '#FFF8E7', 'stroke-width': '1.2', 'stroke-linecap': 'round' }));
    deco.appendChild(svgEl('path', { d: 'M184 142 Q 194 134, 204 141', fill: 'none', stroke: '#FF9EB5', 'stroke-width': '1.2', 'stroke-linecap': 'round' }));
    page.appendChild(deco);
  }

  // Safe inner canvas: top >= 17mm for wire binding, sides/bottom >= 11mm
  const stage = el('div', 'date-stage');

  // Playful world-specific header
  const header = el('header', `date-header header-${theme.world}`);
  const titleRow = el('div', 'date-title-row');
  titleRow.appendChild(buildMonthLetterTiles(month.name, theme, month.name.length >= 9));

  const yearTag = el('span', 'date-year-tag', calendarData.year);
  yearTag.style.backgroundColor = theme.world === 'merdeka' ? '#4CB963' : '#2B2A33';
  yearTag.style.color = '#FFF8E7';
  titleRow.appendChild(yearTag);
  header.appendChild(titleRow);

  // Februari Mini B floats serenely with his pink balloon above/alongside the header letters! (§8)
  const miniBSpec = MINI_B_SLOTS[month.month];
  const miniBKey = `${pad2(month.month)}b`;
  if (miniBSpec && miniBSpec.mode === 'header' && READY_MINIS.has(miniBKey)) {
    const floatWrap = el('div', 'mini-b-header-mount');
    const floatImg = el('img', 'mini-b-header-img');
    floatImg.src = `./mini/${miniBKey}.png`;
    floatImg.alt = `Pak Presiden mini ${month.name}`;
    floatWrap.appendChild(floatImg);
    header.appendChild(floatWrap);
  }

  // BYONDS logo sticker 17mm wide right in the header corner
  header.appendChild(
    buildLogoSticker({
      widthMm: 17,
      tiltDeg: month.month % 2 === 0 ? -4 : 3,
      tapeColor: month.month === 8 ? '#FFD23F' : '#F25F4C',
      className: 'date-logo-sticker',
    })
  );

  stage.appendChild(header);

  // Main body: 66% true 7-column calendar grid + activity side panel
  const body = el('div', 'date-body');
  body.appendChild(buildCalendarGrid(month, theme));
  body.appendChild(buildSidePanel(month, theme));
  stage.appendChild(body);

  page.appendChild(stage);
  return page;
}

/* =========================================================
   PAGE 26: BACK PAGE BOARD GAME (§9)
   ========================================================= */
function buildBackPage() {
  const page = el('section', 'page page-back');
  page.dataset.page = String(TOTAL_PAGES);

  // Subtle decorative path SVG connecting START -> 7 squares -> FINISH
  const pathSvg = svgEl('svg', {
    viewBox: '0 0 216 154',
    class: 'back-path-svg',
    'aria-hidden': 'true',
  });
  pathSvg.appendChild(
    svgEl('path', {
      d: 'M24 44 L190 44 Q 200 44, 200 56 L200 72 Q 200 84, 188 84 L32 84 Q 18 84, 18 96 L18 110 Q 18 118, 30 118 L186 118',
      fill: 'none',
      stroke: '#2B2A33',
      'stroke-width': '4.5',
      'stroke-dasharray': '6 5',
      'stroke-linecap': 'round',
    })
  );
  page.appendChild(pathSvg);

  const stage = el('div', 'back-stage');

  const header = el('header', 'back-header');
  header.appendChild(el('span', 'back-badge back-start', 'START'));
  header.appendChild(el('h2', 'back-title', 'Peta Tenggat Pajak Besar 2027'));
  header.appendChild(el('span', 'back-badge back-finish', 'FINISH'));
  stage.appendChild(header);

  // Board-game squares arranged along the winding S-path
  const board = el('div', 'back-board');
  BACK_GAME_SQUARES.forEach((sq, idx) => {
    const card = el('div', `board-sq sq-${idx + 1}`);
    card.style.backgroundColor = sq.color;
    card.style.color = sq.color === '#F25F4C' || sq.color === '#8E6CC5' || sq.color === '#4CB963' ? '#FFF8E7' : '#2B2A33';
    card.style.transform = `rotate(${TILE_ROTATIONS[idx % TILE_ROTATIONS.length] * 0.45}deg)`;
    card.appendChild(el('span', 'sq-num', idx + 1));
    card.appendChild(el('strong', 'sq-date', sq.date));
    card.appendChild(el('span', 'sq-text', sq.text));
    board.appendChild(card);
  });
  stage.appendChild(board);

  // Reused minis as board-game pieces!
  if (READY_MINIS.has('01a')) {
    const p1 = el('img', 'back-piece back-piece-a');
    p1.src = './mini/01a.png';
    p1.alt = 'Bidak Pak Presiden';
    page.appendChild(p1);
  }
  if (READY_MINIS.has('08b')) {
    const p2 = el('img', 'back-piece back-piece-b');
    p2.src = './mini/08b.png';
    p2.alt = 'Bidak Pak Presiden';
    page.appendChild(p2);
  }

  // Bottom strip: monthly rhythm + logo sticker 24mm + exact disclaimer
  const footer = el('footer', 'back-footer');
  const copy = el('div', 'back-copy');
  copy.appendChild(
    el(
      'p',
      'back-monthly',
      'Setiap bulan: tanggal 15 setor PPh, tanggal 20 lapor SPT Masa PPh, akhir bulan setor dan lapor PPN.'
    )
  );
  copy.appendChild(
    el(
      'p',
      'back-disclaimer',
      'Untuk tahun buku Januari-Desember. Jika jatuh pada hari libur, tenggat masa mundur ke hari kerja berikutnya. Informasi umum, bukan nasihat pajak. Ilustrasi adalah karikatur satire buatan AI dan tidak mewakili lembaga mana pun.'
    )
  );
  footer.appendChild(copy);
  footer.appendChild(
    buildLogoSticker({
      widthMm: 24,
      tiltDeg: -3,
      tapeColor: '#5BC0EB',
      className: 'back-logo-sticker',
    })
  );
  stage.appendChild(footer);

  page.appendChild(stage);
  return page;
}

/* =========================================================
   BOOT & PRINT HANDLER (waits for document.fonts.ready!)
   ========================================================= */
const statusEl = document.getElementById('status');
const printBtn = document.getElementById('print');
const pagesEl = document.getElementById('pages');

if (printBtn) {
  printBtn.addEventListener('click', async () => {
    await document.fonts.ready;
    window.print();
  });
}

if (statusEl) {
  statusEl.textContent = `${TOTAL_PAGES} halaman · Sampul + 12 bulan + 24 mini · Siap cetak 216 × 154 mm`;
}

if (pagesEl) {
  pagesEl.innerHTML = '';
  pagesEl.appendChild(buildCoverPage());

  let pageNumber = 2;
  for (const month of calendarData.months) {
    pagesEl.appendChild(buildPicturePage(month, pageNumber));
    pageNumber += 1;
    pagesEl.appendChild(buildDatePage(month, pageNumber));
    pageNumber += 1;
  }

  pagesEl.appendChild(buildBackPage());
}
