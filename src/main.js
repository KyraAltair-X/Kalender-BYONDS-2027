import '@fontsource/oswald/500.css';
import '@fontsource/oswald/600.css';
import '@fontsource/source-sans-3/400.css';
import '@fontsource/source-sans-3/600.css';
import calendarData from '../data/calendar.json';
import './style.css';

const WEEKDAYS_ID = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];
const WEEKDAYS_SHORT = ['S', 'S', 'R', 'K', 'J', 'S', 'M'];
const TOTAL_PAGES = 2 + calendarData.months.length * 2;

const MONTH_ACCENTS = {
  1: '#2d6a4f',
  2: '#a62c22',
  3: '#2e5945',
  4: '#2f6d8c',
  5: '#4f772d',
  6: '#b03a2e',
  7: '#c97b1e',
  8: '#a62c22',
  9: '#5c4b7d',
  10: '#b78a1e',
  11: '#a06a22',
  12: '#233b54',
};

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
}

function pad2(n) {
  return String(n).padStart(2, '0');
}

function daysInMonth(year, month1) {
  return new Date(year, month1, 0).getDate();
}

// Monday-indexed: Mon=0 .. Sun=6
function firstWeekdayMondayIndex(year, month1) {
  const day = new Date(year, month1 - 1, 1).getDay();
  return (day + 6) % 7;
}

function getAdjacentMonthMeta(year, month1, delta) {
  const total = year * 12 + (month1 - 1) + delta;
  const targetYear = Math.floor(total / 12);
  const targetMonth1 = (total % 12) + 1;
  const match =
    targetYear === calendarData.year
      ? calendarData.months.find((m) => m.month === targetMonth1)
      : null;
  const names = [
    'Januari',
    'Februari',
    'Maret',
    'April',
    'Mei',
    'Juni',
    'Juli',
    'Agustus',
    'September',
    'Oktober',
    'November',
    'Desember',
  ];
  return {
    year: targetYear,
    month: targetMonth1,
    name: match ? match.name : names[targetMonth1 - 1],
    holidays: match ? match.holidays : {},
    cutiBersama: match ? match.cutiBersama : {},
  };
}

function buildMiniCalendar(year, month1) {
  const meta = getAdjacentMonthMeta(year, month1, 0);
  const wrap = el('div', 'mini-cal');
  wrap.appendChild(el('div', 'mini-cal-title', `${meta.name} ${meta.year}`));

  const grid = el('div', 'mini-cal-grid');
  for (let i = 0; i < 7; i += 1) {
    const cls = i === 6 ? 'mini-cal-hd is-sun' : 'mini-cal-hd';
    grid.appendChild(el('span', cls, WEEKDAYS_SHORT[i]));
  }

  const offset = firstWeekdayMondayIndex(meta.year, meta.month);
  const count = daysInMonth(meta.year, meta.month);
  for (let i = 0; i < offset; i += 1) {
    grid.appendChild(el('span', 'mini-cal-day is-empty', ''));
  }

  for (let d = 1; d <= count; d += 1) {
    const key = String(d);
    const col = (offset + d - 1) % 7;
    const cls = ['mini-cal-day'];
    if (col === 6 || meta.holidays[key]) cls.push('is-holiday');
    else if (meta.cutiBersama[key]) cls.push('is-cuti');
    grid.appendChild(el('span', cls.join(' '), d));
  }

  wrap.appendChild(grid);
  return wrap;
}

function buildTrimMarks() {
  const marks = el('div', 'trim-marks');
  marks.setAttribute('aria-hidden', 'true');
  return marks;
}

function buildCoverPage() {
  const page = el('section', 'page page-cover');
  page.dataset.page = '1';

  const frame = el('div', 'cover-frame');
  const left = el('div', 'cover-brand');
  const logoWrap = el('div', 'cover-logo-wrap');
  const logo = el('img', 'cover-logo');
  logo.src = './brand/logo.jpg';
  logo.alt = 'Logo BYONDS';
  logoWrap.appendChild(logo);
  left.appendChild(logoWrap);

  const right = el('div', 'cover-copy');
  right.appendChild(el('p', 'cover-eyebrow', 'Kalender Meja Tahunan'));
  right.appendChild(el('h1', 'cover-year', calendarData.year));
  right.appendChild(el('p', 'cover-title', 'Kalender BYONDS 2027'));
  const divider = el('div', 'cover-rule');
  right.appendChild(divider);
  right.appendChild(
    el(
      'p',
      'cover-subtitle',
      'Ilustrasi editorial, hari libur nasional, cuti bersama, dan tenggat pajak Indonesia.'
    )
  );
  const meta = el('div', 'cover-meta');
  meta.appendChild(el('span', '', 'A5 Lanskap · 210 × 148 mm + 3 mm bleed'));
  meta.appendChild(el('span', '', `${TOTAL_PAGES} Halaman`));
  right.appendChild(meta);

  frame.appendChild(left);
  frame.appendChild(right);
  page.appendChild(frame);
  page.appendChild(buildTrimMarks());
  return page;
}

function buildPicturePage(month, pageNumber, onImageOutcome) {
  const page = el('section', 'page page-picture');
  page.dataset.page = String(pageNumber);
  page.style.setProperty('--month-accent', MONTH_ACCENTS[month.month] || '#2F5568');

  // Art canvas — shows public/art/NN.png automatically once present
  const artLayer = el('div', 'pic-art-layer');
  const placeholder = el('div', 'pic-placeholder');
  const phTag = el('span', 'pic-ph-tag', `Slot Ilustrasi · public/${month.image}`);
  const phTitle = el('strong', 'pic-ph-title', `${month.name} ${calendarData.year}`);
  const phNote = el(
    'p',
    'pic-ph-note',
    'Belum ada file gambar. Letakkan ilustrasi 3:2 di public/' +
      month.image +
      ' agar tampil penuh di halaman ini.'
  );
  placeholder.appendChild(phTag);
  placeholder.appendChild(phTitle);
  placeholder.appendChild(phNote);

  const img = el('img', 'pic-img');
  img.alt = `Ilustrasi ${month.name} ${calendarData.year}`;
  img.loading = 'eager';
  img.decoding = 'async';
  img.addEventListener('load', () => {
    page.classList.add('has-art');
    onImageOutcome(true);
  });
  img.addEventListener('error', () => {
    page.classList.add('missing-art');
    onImageOutcome(false);
  });
  img.src = `./${month.image}`;

  artLayer.appendChild(placeholder);
  artLayer.appendChild(img);
  page.appendChild(artLayer);

  // Upper-left quote panel (matches art-style.json calm upper-left 45% area)
  const quotePanel = el('aside', 'quote-panel');
  const quoteMark = el('div', 'quote-mark', '“');
  quoteMark.setAttribute('aria-hidden', 'true');
  quotePanel.appendChild(quoteMark);
  quotePanel.appendChild(el('blockquote', 'quote-text', month.quote));
  quotePanel.appendChild(el('p', 'quote-source', month.source));
  page.appendChild(quotePanel);

  // Subtle bottom bar with month identifier
  const badge = el('div', 'pic-month-strip');
  badge.appendChild(el('span', 'pic-month-num', pad2(month.month)));
  badge.appendChild(el('span', 'pic-month-name', `${month.name} ${calendarData.year}`));
  page.appendChild(badge);

  page.appendChild(buildTrimMarks());
  return page;
}

function buildMonthGrid(month) {
  const wrap = el('div', 'cal-grid-wrap');
  const header = el('div', 'cal-weekdays');
  for (let i = 0; i < 7; i += 1) {
    const cls = i === 6 ? 'cal-weekday is-sun' : 'cal-weekday';
    header.appendChild(el('div', cls, WEEKDAYS_ID[i]));
  }
  wrap.appendChild(header);

  const offset = firstWeekdayMondayIndex(calendarData.year, month.month);
  const totalDays = daysInMonth(calendarData.year, month.month);
  const totalCells = offset + totalDays;
  const rows = Math.ceil(totalCells / 7);

  const grid = el('div', 'cal-grid');
  grid.style.gridTemplateRows = `repeat(${rows}, minmax(0, 1fr))`;

  // Group deadlines & important days by day number
  const deadlinesByDay = new Map();
  for (const dl of month.deadlines || []) {
    const key = String(dl.day);
    if (!deadlinesByDay.has(key)) deadlinesByDay.set(key, []);
    deadlinesByDay.get(key).push(dl);
  }
  const importantByDay = new Map();
  for (const imp of month.important || []) {
    const key = String(imp.day);
    if (!importantByDay.has(key)) importantByDay.set(key, []);
    importantByDay.get(key).push(imp);
  }

  const leadingDays = getAdjacentMonthMeta(calendarData.year, month.month, -1);
  const prevCount = daysInMonth(leadingDays.year, leadingDays.month);

  for (let cellIdx = 0; cellIdx < rows * 7; cellIdx += 1) {
    const col = cellIdx % 7;
    const dayNum = cellIdx - offset + 1;
    const cell = el('div', 'cal-cell');

    if (dayNum < 1) {
      cell.classList.add('is-outside');
      cell.appendChild(el('div', 'cal-date-num', prevCount + dayNum));
      grid.appendChild(cell);
      continue;
    }

    if (dayNum > totalDays) {
      cell.classList.add('is-outside');
      cell.appendChild(el('div', 'cal-date-num', dayNum - totalDays));
      grid.appendChild(cell);
      continue;
    }

    const key = String(dayNum);
    const holidayText = month.holidays?.[key];
    const cutiText = month.cutiBersama?.[key];
    const dayDeadlines = deadlinesByDay.get(key) || [];
    const dayImportant = importantByDay.get(key) || [];

    if (col === 6) cell.classList.add('is-sun');
    if (col === 5) cell.classList.add('is-sat');
    if (holidayText) cell.classList.add('is-holiday');
    else if (cutiText) cell.classList.add('is-cuti');

    const top = el('div', 'cal-cell-top');
    top.appendChild(el('span', 'cal-date-num', dayNum));
    if (dayImportant.length > 0) {
      const dot = el('span', 'cal-imp-dot');
      dot.title = dayImportant.map((item) => item.text).join(', ');
      top.appendChild(dot);
    }
    cell.appendChild(top);

    const tags = el('div', 'cal-cell-tags');
    if (holidayText) {
      tags.appendChild(el('span', 'cal-tag cal-tag-holiday', holidayText));
    } else if (cutiText) {
      tags.appendChild(el('span', 'cal-tag cal-tag-cuti', `Cuti: ${cutiText}`));
    }

    for (const dl of dayDeadlines) {
      if (dl.tab) {
        const cls = dl.kind === 'major' ? 'cal-tag cal-tag-major' : 'cal-tag cal-tag-tax';
        tags.appendChild(el('span', cls, dl.tab));
      } else {
        const cls = dl.kind === 'major' ? 'cal-dot cal-dot-major' : 'cal-dot cal-dot-tax';
        const marker = el('span', cls);
        marker.title = dl.text;
        top.appendChild(marker);
      }
    }
    cell.appendChild(tags);

    grid.appendChild(cell);
  }

  wrap.appendChild(grid);
  return wrap;
}

function buildDateNotes(month) {
  const aside = el('aside', 'date-notes');

  const holidayEntries = Object.entries(month.holidays || {}).sort(
    (a, b) => Number(a[0]) - Number(b[0])
  );
  const cutiEntries = Object.entries(month.cutiBersama || {}).sort(
    (a, b) => Number(a[0]) - Number(b[0])
  );

  if (holidayEntries.length > 0 || cutiEntries.length > 0) {
    const block = el('div', 'note-block');
    block.appendChild(el('h3', 'note-heading', 'Libur & Cuti Bersama'));
    const list = el('ul', 'note-list');
    for (const [day, label] of holidayEntries) {
      const li = el('li', 'note-item is-holiday');
      li.appendChild(el('span', 'note-day', pad2(day)));
      li.appendChild(el('span', 'note-text', label));
      list.appendChild(li);
    }
    for (const [day, label] of cutiEntries) {
      const li = el('li', 'note-item is-cuti');
      li.appendChild(el('span', 'note-day', pad2(day)));
      li.appendChild(el('span', 'note-text', `Cuti bersama ${label}`));
      list.appendChild(li);
    }
    block.appendChild(list);
    aside.appendChild(block);
  }

  if ((month.deadlines || []).length > 0) {
    const block = el('div', 'note-block');
    block.appendChild(el('h3', 'note-heading', 'Tenggat Pajak'));
    const list = el('ul', 'note-list');
    for (const dl of month.deadlines) {
      const cls = dl.kind === 'major' ? 'note-item is-major' : 'note-item is-tax';
      const li = el('li', cls);
      li.appendChild(el('span', 'note-day', pad2(dl.day)));
      li.appendChild(el('span', 'note-text', dl.text));
      list.appendChild(li);
    }
    block.appendChild(list);
    aside.appendChild(block);
  }

  if ((month.important || []).length > 0) {
    const block = el('div', 'note-block');
    block.appendChild(el('h3', 'note-heading', 'Hari Penting'));
    const list = el('ul', 'note-list');
    for (const imp of month.important) {
      const li = el('li', 'note-item is-important');
      li.appendChild(el('span', 'note-day', pad2(imp.day)));
      li.appendChild(el('span', 'note-text', imp.text));
      list.appendChild(li);
    }
    block.appendChild(list);
    aside.appendChild(block);
  }

  if (month.footnote) {
    aside.appendChild(el('p', 'note-footnote', month.footnote));
  }

  const brandFoot = el('div', 'date-brand-foot');
  const miniLogo = el('img', 'date-brand-logo');
  miniLogo.src = './brand/logo.jpg';
  miniLogo.alt = 'BYONDS';
  brandFoot.appendChild(miniLogo);
  brandFoot.appendChild(el('span', 'date-brand-label', `BYONDS · ${calendarData.year}`));
  aside.appendChild(brandFoot);

  return aside;
}

function buildDatePage(month, pageNumber) {
  const page = el('section', 'page page-date');
  page.dataset.page = String(pageNumber);
  page.style.setProperty('--month-accent', MONTH_ACCENTS[month.month] || '#2F5568');

  const inner = el('div', 'date-inner');

  const header = el('header', 'date-header');
  const titleGroup = el('div', 'date-title-group');
  titleGroup.appendChild(el('span', 'date-month-num', pad2(month.month)));
  const titleStack = el('div', 'date-title-stack');
  titleStack.appendChild(el('h2', 'date-month-name', month.name));
  titleStack.appendChild(el('span', 'date-year-label', calendarData.year));
  titleGroup.appendChild(titleStack);

  const minis = el('div', 'date-minis');
  const prevMeta = getAdjacentMonthMeta(calendarData.year, month.month, -1);
  const nextMeta = getAdjacentMonthMeta(calendarData.year, month.month, 1);
  minis.appendChild(buildMiniCalendar(prevMeta.year, prevMeta.month));
  minis.appendChild(buildMiniCalendar(nextMeta.year, nextMeta.month));

  header.appendChild(titleGroup);
  header.appendChild(minis);

  const body = el('div', 'date-body');
  body.appendChild(buildMonthGrid(month));
  body.appendChild(buildDateNotes(month));

  inner.appendChild(header);
  inner.appendChild(body);
  page.appendChild(inner);
  page.appendChild(buildTrimMarks());
  return page;
}

function buildBackPage() {
  const page = el('section', 'page page-back');
  page.dataset.page = String(TOTAL_PAGES);

  const frame = el('div', 'back-frame');

  const brand = el('div', 'back-brand');
  const logo = el('img', 'back-logo');
  logo.src = './brand/logo.jpg';
  logo.alt = 'Logo BYONDS';
  brand.appendChild(logo);
  brand.appendChild(el('h2', 'back-title', `Kalender BYONDS ${calendarData.year}`));
  brand.appendChild(
    el('p', 'back-sub', '26 halaman · A5 lanskap (210 × 148 mm) + 3 mm bleed')
  );

  const details = el('div', 'back-details');

  const legend = el('div', 'back-section');
  legend.appendChild(el('h3', '', 'Keterangan Warna'));
  const legendList = el('ul', 'legend-list');
  const entries = [
    ['swatch-holiday', 'Hari Libur Nasional'],
    ['swatch-cuti', 'Cuti Bersama'],
    ['swatch-tax', 'Tenggat Pajak Rutin (PPh / PPN)'],
    ['swatch-major', 'Tenggat Pajak Utama / Tahunan'],
    ['swatch-imp', 'Hari Penting (bukan libur)'],
  ];
  for (const [cls, text] of entries) {
    const li = el('li');
    li.appendChild(el('span', `legend-swatch ${cls}`));
    li.appendChild(el('span', '', text));
    legendList.appendChild(li);
  }
  legend.appendChild(legendList);

  const notes = el('div', 'back-section');
  notes.appendChild(el('h3', '', 'Catatan Sebelum Cetak'));
  const noteList = el('ul', 'back-notes');
  const reminders = [
    'Idulfitri dan Iduladha menunggu penetapan resmi Menteri Agama.',
    'Konfirmasi ulang tenggat SPT tahunan, A1, NPPN, TP Doc, GloBE, dan CbCR.',
    'Periksa urutan halaman dengan percetakan untuk penjilidan spiral kalender meja.',
    'Cetak PDF dengan margin None dan opsi Background graphics aktif.',
  ];
  for (const text of reminders) {
    noteList.appendChild(el('li', '', text));
  }
  notes.appendChild(noteList);

  details.appendChild(legend);
  details.appendChild(notes);

  frame.appendChild(brand);
  frame.appendChild(details);
  page.appendChild(frame);
  page.appendChild(buildTrimMarks());
  return page;
}

const statusEl = document.getElementById('status');
const printBtn = document.getElementById('print');
const pagesEl = document.getElementById('pages');

if (printBtn) {
  printBtn.addEventListener('click', () => window.print());
}

let settledImages = 0;
let loadedImages = 0;
const totalImages = calendarData.months.length;

function updateStatus() {
  if (!statusEl) return;
  if (settledImages < totalImages) {
    statusEl.textContent = `${TOTAL_PAGES} halaman · Memeriksa ilustrasi (${settledImages}/${totalImages})…`;
    statusEl.className = '';
    return;
  }
  if (loadedImages === totalImages) {
    statusEl.textContent = `${TOTAL_PAGES} halaman · ${loadedImages}/${totalImages} ilustrasi siap cetak`;
    statusEl.className = 'is-ready';
  } else {
    statusEl.textContent = `${TOTAL_PAGES} halaman · ${loadedImages}/${totalImages} ilustrasi terpasang (tambahkan public/art/01.png–12.png)`;
    statusEl.className = 'is-partial';
  }
}

function recordImageOutcome(ok) {
  settledImages += 1;
  if (ok) loadedImages += 1;
  updateStatus();
}

if (pagesEl) {
  pagesEl.innerHTML = '';
  pagesEl.appendChild(buildCoverPage());

  let pageNumber = 2;
  for (const month of calendarData.months) {
    pagesEl.appendChild(buildPicturePage(month, pageNumber, recordImageOutcome));
    pageNumber += 1;
    pagesEl.appendChild(buildDatePage(month, pageNumber));
    pageNumber += 1;
  }

  pagesEl.appendChild(buildBackPage());
  updateStatus();
}
