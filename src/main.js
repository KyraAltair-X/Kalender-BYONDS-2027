import '@fontsource/titan-one/400.css';
import '@fontsource/nunito/700.css';
import '@fontsource/nunito/800.css';
import '@fontsource/patrick-hand/400.css';
import '@fontsource/lilita-one/400.css';
import '@fontsource/chewy/400.css';
import '@fontsource/gochi-hand/400.css';
import '@fontsource/bungee/400.css';
import '@fontsource/sniglet/800.css';
import '@fontsource/cabin-sketch/700.css';
import '@fontsource/special-elite/400.css';
import '@fontsource/luckiest-guy/400.css';
import '@fontsource/bubblegum-sans/400.css';
import cal from '../data/calendar.json';
import './style.css';
import './worlds.css';

const DAYS = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];
const pad = (n) => String(n).padStart(2, '0');

// One entry per month. The look itself lives in worlds.css (.w1 ... .w12).
// head = title of the side panel, slot = free cells for the small mini [row, first column, columns]
const WORLDS = {
  1: { head: 'Deadline Pajak', slot: [0, 0, 4] },
  2: { head: 'Deadline Pajak', slot: null },
  3: { head: 'PR: Deadline Pajak', slot: [4, 3, 4] },
  4: { head: 'Jadwal Deadline Pajak', slot: [0, 0, 3] },
  5: { head: 'Nota Deadline Pajak', slot: [5, 1, 6] },
  6: { head: 'Acara: Deadline Pajak', slot: [4, 3, 4] },
  7: { head: 'Deadline Pajak', slot: [0, 0, 3] },
  8: { head: 'Lomba Deadline Pajak', slot: [0, 0, 6] },
  9: { head: 'Hasil Lab: Deadline Pajak', slot: [4, 4, 3] },
  10: { head: 'Resep Deadline Pajak', slot: [0, 0, 4] },
  11: { head: 'Berkas: Deadline Pajak', slot: [4, 2, 5] },
  12: { head: 'Menu Deadline Pajak', slot: [0, 0, 2] },
};

const TILT = [-4, 3, -2, 5, -3, 2, -5, 4, -2];

/* ---------- backgrounds: one drawing per world, 216 x 154 units = mm ---------- */
const INK = '#2B2A33';
const rep = (from, to, step, fn) => {
  let s = '';
  let i = 0;
  for (let x = from; x < to; x += step) s += fn(x, i++);
  return s;
};
const BACKDROPS = {
  // toy blocks stacked along the floor
  1: () => rep(0, 216, 24, (x, i) => {
    const c = ['#F25F4C', '#FFD23F', '#4CB963', '#FFF8E7'][i % 4];
    return `<g stroke="${INK}" stroke-width=".8" fill="${c}"><rect x="${x + 4}" y="143.4" width="5" height="3" rx=".8"/><rect x="${x + 14}" y="143.4" width="5" height="3" rx=".8"/><rect x="${x}" y="146" width="24" height="10"/></g>`;
  }) + rep(6, 216, 30, (x) => `<path d="M${x} 9q5-6 10 0q6-2 6 3h-20q-1-3 4-3z" fill="#fff" opacity=".6"/>`),
  // bubbles of gum
  2: () => [[14, 12, 9], [40, 6, 5], [96, 10, 7], [150, 4, 9], [205, 14, 12], [5, 60, 7], [212, 80, 8], [8, 146, 12], [70, 151, 6], [140, 152, 9], [208, 146, 13]]
    .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFC3D1" stroke="#fff" stroke-width=".8"/><path d="M${x - r * 0.5} ${y - r * 0.3}q${r * 0.2}-${r * 0.4} ${r * 0.6}-${r * 0.4}" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round"/>`).join(''),
  // school desk with pencils
  3: () => rep(0, 216, 12, (x) => `<path d="M${x} 0V154" stroke="#3FA655" stroke-width="5"/>`)
    + [[20, 6, '#FFD23F'], [120, 9, '#F25F4C'], [40, 150, '#5BC0EB'], [130, 150.5, '#FF9F1C']].map(([x, y, c]) => `<g transform="rotate(-3 ${x} ${y})" stroke="${INK}" stroke-width=".7"><rect x="${x}" y="${y - 2}" width="44" height="4" fill="${c}"/><path d="M${x + 44} ${y - 2}l7 2l-7 2z" fill="#FFF8E7"/><rect x="${x - 4}" y="${y - 2}" width="4" height="4" fill="#FF9EB5"/></g>`).join(''),
  // sky with runway
  4: () => `<rect y="142" width="216" height="12" fill="#4A4956"/>${rep(4, 216, 18, (x) => `<rect x="${x}" y="147.3" width="10" height="1.6" fill="#FFF8E7"/>`)}<path d="M4 34Q50-4 112 8T214 60" fill="none" stroke="#FFF8E7" stroke-width="1" stroke-dasharray="3 3" stroke-linecap="round"/><path d="M106 10l16-7l-5 12l-4-4z" fill="#FFF8E7" stroke="${INK}" stroke-width=".8"/>`,
  // market awning and hills
  5: () => `<path d="M0 132q30-14 62 0t70-2t84 0v24H0z" fill="#8FD19E"/>${rep(0, 216, 12, (x, i) => `<path d="M${x} 0h12v9a6 6 0 0 1-12 0z" fill="${i % 2 ? '#FFF8E7' : '#F25F4C'}" stroke="${INK}" stroke-width=".7"/>`)}`,
  // theatre curtains
  6: () => `<rect y="146" width="216" height="8" fill="#B9793F" stroke="${INK}" stroke-width=".8"/>${rep(0, 216, 18, (x) => `<path d="M${x} 0h18v8q-9 9-18 0z" fill="#E0567A" stroke="${INK}" stroke-width=".8"/>`)}<path d="M0 0h8q2 80-2 146h-6zM216 0h-8q-2 80 2 146h6z" fill="#E0567A" stroke="${INK}" stroke-width=".8"/>`,
  // classroom wall and floor
  7: () => `<rect y="140" width="216" height="14" fill="#E9A94F"/><path d="M0 140h216" stroke="${INK}" stroke-width="1"/>${rep(10, 216, 34, (x) => `<path d="M${x} 140l-6 14" stroke="${INK}" stroke-width=".5" opacity=".5"/>`)}${[[100, 7], [118, 13], [136, 6], [204, 8]].map(([x, y]) => `<path d="M${x} ${y}l2 4 4 .4-3 3 1 4-4-2-4 2 1-4-3-3 4-.4z" fill="#FFD23F" stroke="${INK}" stroke-width=".6"/>`).join('')}`,
  // bunting and grass
  8: () => `<path d="M0 3Q54 12 108 4T216 3" fill="none" stroke="${INK}" stroke-width=".9"/>${rep(2, 214, 12, (x, i) => `<path d="M${x} ${5 + Math.sin(x / 34) * 2.4}h10l-5 10z" fill="${i % 2 ? '#fff' : '#F25F4C'}" stroke="${INK}" stroke-width=".8" stroke-linejoin="round"/>`)}<path d="M0 145${rep(0, 216, 6, () => 'l3-3l3 3')}V154H0z" fill="#4CB963" stroke="${INK}" stroke-width=".7"/>`,
  // pipes and bubbles
  9: () => `<g fill="none" stroke-linejoin="round"><path d="M-4 9H60V4H150V11H220M5 -4V158M-4 149H90V152H220" stroke="${INK}" stroke-width="6.4"/><path d="M-4 9H60V4H150V11H220M5 -4V158M-4 149H90V152H220" stroke="#B79BE3" stroke-width="4.8"/></g>${[[30, 14, 2.4], [90, 10, 3], [172, 5, 2], [211, 60, 3], [212, 72, 2], [210, 110, 3.4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFF8E7" stroke="${INK}" stroke-width=".6"/>`).join('')}`,
  // gingham table cloth
  10: () => rep(0, 216, 12, (x) => `<rect x="${x}" width="6" height="154" fill="#F25F4C" opacity=".22"/>`) + rep(0, 154, 12, (y) => `<rect y="${y}" width="216" height="6" fill="#F25F4C" opacity=".22"/>`),
  // cork evidence board with string
  11: () => [...Array(90)].map((_, i) => `<circle cx="${(i * 47) % 216}" cy="${(i * 31) % 154}" r="${0.5 + (i % 3) * 0.3}" fill="#A56B35"/>`).join('') + `<path d="M6 12L70 5L150 13L210 6L208 90L213 148L120 150L30 147L5 80Z" fill="none" stroke="#C8321F" stroke-width=".8"/>${[[6, 12], [70, 5], [150, 13], [210, 6], [213, 148], [120, 150], [30, 147], [5, 80]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.7" fill="#F25F4C" stroke="${INK}" stroke-width=".6"/>`).join('')}`,
  // plates, spoons and confetti
  12: () => [[10, 10, 8], [206, 146, 10], [108, 5, 6], [6, 148, 7]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFF8E7" stroke="${INK}" stroke-width=".8"/><circle cx="${x}" cy="${y}" r="${r * 0.62}" fill="none" stroke="#5BC0EB" stroke-width="1"/>`).join('') + rep(24, 200, 13, (x, i) => `<rect x="${x}" y="${i % 2 ? 4 : 9}" width="3.4" height="1.6" fill="${['#4CB963', '#fff', '#8E6CC5', '#F25F4C'][i % 4]}" transform="rotate(${i * 37} ${x} 7)"/><rect x="${x}" y="${i % 2 ? 147 : 150}" width="3.4" height="1.6" fill="${['#fff', '#F25F4C', '#4CB963', '#8E6CC5'][i % 4]}" transform="rotate(${i * 53} ${x} 149)"/>`),
};
const backdrop = (n) => `<svg class="backdrop" viewBox="0 0 216 154" aria-hidden="true">${BACKDROPS[n]()}</svg>`;

const letters = (text) => [...text].map((ch, i) => `<span style="--r:${TILT[i % TILT.length]}deg" class="l${i % 4}">${ch}</span>`).join('');

/* ---------- cover ---------- */
const cover = () => `<section class="page cover">
  <img class="full" src="./art/cover.png" alt="">
  <div class="cover-year">${[...String(cal.year)].map((d, i) => `<span class="c${i}">${d}</span>`).join('')}</div>
  <img class="cover-logo" src="./brand/logo-sticker.png" alt="BYONDS">
  <div class="cover-title"><h1>Kalender Meja BYONDS</h1><p>Tanggal merah, deadline pajak, dan sedikit kenakalan</p><small>Didesain dari buah pemikiran<br>Founder Komunitas BYONDS</small></div>
</section>`;

/* ---------- picture page: art + one quote card, nothing else on top of the art ---------- */
const picture = (m) => `<section class="page picture w${m.month}">
  <img class="full" src="./${m.image}" alt="">
  <div class="quote"><span class="quote-month">${m.name}</span>
    <blockquote>“${m.quote}”</blockquote>
    <p>${m.source}. Karikatur satire.</p></div>
</section>`;

/* ---------- date page ---------- */
function grid(m, w) {
  const first = (new Date(cal.year, m.month - 1, 1).getDay() + 6) % 7;
  const total = new Date(cal.year, m.month, 0).getDate();
  const rows = Math.ceil((first + total) / 7);
  let html = '';
  for (let i = 0; i < rows * 7; i += 1) {
    const d = i - first + 1;
    const pos = `grid-row:${Math.floor(i / 7) + 1};grid-column:${(i % 7) + 1}`;
    if (d < 1 || d > total) { html += `<div class="cell empty" style="${pos}"></div>`; continue; }
    const hol = m.holidays[d];
    const cuti = m.cutiBersama[d];
    const cls = hol ? 'hol' : cuti ? 'cuti' : i % 7 === 6 ? 'sun' : '';
    const star = m.important.some((x) => x.day === d) ? '<i class="star">★</i>' : '';
    const tabs = m.deadlines.filter((t) => t.day === d && t.tab).map((t) => `<span class="tab ${t.kind}">${t.tab}</span>`).join('');
    const label = hol || (cuti ? `Cuti bersama ${cuti}` : '');
    html += `<div class="cell ${cls}" style="${pos};--r:${TILT[d % 9] / 4}deg"><div class="num"><b>${d}</b>${star}</div>${label ? `<em>${label}</em>` : ''}${tabs}</div>`;
  }
  if (w.slot) {
    const [r, c, n] = w.slot;
    html += `<div class="slot" style="grid-row:${r + 1};grid-column:${c + 1}/span ${n}"><img src="./mini/${pad(m.month)}b.png" alt=""></div>`;
  }
  return `<div class="cal"><div class="heads">${DAYS.map((x) => `<span>${x}</span>`).join('')}</div><div class="grid" style="grid-template-rows:repeat(${rows},minmax(0,1fr))">${html}</div></div>`;
}

const row = (m, day, text, kind = '') => `<li class="${kind}"><b>${day} ${m.short}</b><span>${text}</span></li>`;

const dates = (m) => {
  const w = WORLDS[m.month];
  return `<section class="page dates w${m.month}${[2, 5, 9, 11].includes(m.month) ? " flip" : ""}">${backdrop(m.month)}
  <div class="stage">
    <header><h2>${letters(m.name)}</h2><span class="year">${cal.year}</span>${w.slot ? '' : `<img class="head-mini" src="./mini/${pad(m.month)}b.png" alt="">`}</header>
    ${grid(m, w)}
    <div class="mini-a"><img src="./mini/${pad(m.month)}a.png" alt=""></div>
    <aside><div class="panel">
      <h3>${w.head}</h3><ul>${m.deadlines.map((t) => row(m, t.day, t.text, t.kind)).join('')}</ul>
      ${m.important.length ? `<h3 class="alt">Hari Penting</h3><ul>${m.important.map((t) => row(m, t.day, t.text)).join('')}</ul>` : ''}
      <div class="fill"></div>
      ${m.footnote ? `<p class="foot red">${m.footnote}</p>` : ''}
      <p class="foot key"><i class="tax"></i>Bulanan <i class="major"></i>Tahunan / GMT <i class="off"></i>Libur</p>
      <p class="foot">Tanggal dapat berubah. Cek pengumuman resmi DJP dan pemerintah.</p>
    </div></aside>
  </div></section>`;
};

/* ---------- back page ---------- */
const BIG = [
  ['31 Maret', 'SPT Tahunan PPh Orang Pribadi 2026'],
  ['30 April', 'SPT Tahunan PPh Badan 2026'],
  ['30 April', 'SPT Tahunan PPh GloBE, DMTT, UTPR 2025 (tahun pertama dapat diperpanjang sampai 30 Juni)'],
  ['30 Juni', 'GloBE Information Return (GIR) atau notifikasi 2025'],
  ['30 September', 'Pendaftaran WP GloBE yang pertama kali tercakup pada 2026'],
  ['31 Desember', 'Pembayaran pajak tambahan GMT 2026'],
  ['31 Desember', 'CbCR dan notifikasi 2026'],
];
const back = () => `<section class="page back"><div class="back-stage">
  <h2>Peta Deadline Pajak ${cal.year}</h2>
  <div class="board"><svg viewBox="0 0 130 92" preserveAspectRatio="none" aria-hidden="true"><path d="M20 15H110V46H20V77H110" fill="none" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M20 15H110V46H20V77H110" fill="none" stroke="#FFD23F" stroke-width="4.4" stroke-linejoin="round"/></svg>
    <div class="sq go b0"><strong>MULAI</strong></div>
    ${BIG.map((b, i) => `<div class="sq b${i + 1}"><strong>${b[0]}</strong><span>${b[1]}</span></div>`).join('')}
    <div class="sq go b8"><strong>SELESAI</strong></div></div>
  <div class="about"><img class="about-logo" src="./brand/logo-sticker.png" alt="BYONDS"><h3>Didesain dari buah<br>pemikiran Founder<br>Komunitas BYONDS</h3><p>Dari komunitas, untuk komunitas.</p></div>
  <div class="monthly"><img src="./mini/01a.png" alt=""><p><b>Setiap bulan</b> Tanggal 15 setor PPh. Tanggal 20 lapor SPT Masa PPh. Akhir bulan setor dan lapor PPN.</p><img src="./mini/08b.png" alt=""></div>
  <small>Untuk tahun buku Januari-Desember. Jika jatuh tempo pajak masa bertepatan dengan hari libur, batasnya mundur ke hari kerja berikutnya. Informasi umum, bukan nasihat pajak. Ilustrasi adalah karikatur satire dan tidak mewakili lembaga mana pun.</small>
</div></section>`;

document.getElementById('pages').innerHTML = cover() + cal.months.map((m) => picture(m) + dates(m)).join('') + back();
document.getElementById('status').textContent = `${document.querySelectorAll('.page').length} halaman, 216 x 154 mm`;

// Quotes shrink until they fit their card, so a longer quote can never touch the border.
document.fonts.ready.then(() => {
  document.querySelectorAll('.quote').forEach((q) => {
    const t = q.querySelector('blockquote');
    let size = 34;
    t.style.fontSize = `${size}pt`;
    // cards stay clear of the people in the lower half of the picture
    const max = parseFloat(getComputedStyle(q).getPropertyValue('--maxh')) * 3.7795;
    while (size > 17 && (q.offsetHeight > max || t.scrollWidth > t.clientWidth + 1)) { size -= 1; t.style.fontSize = `${size}pt`; }
  });
  document.body.dataset.ready = '1';
});
document.getElementById('print').addEventListener('click', async () => { await document.fonts.ready; window.print(); });
