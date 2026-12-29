import '@fontsource/oswald/500.css';
import '@fontsource/oswald/700.css';
import '@fontsource/source-sans-3/400.css';
import '@fontsource/source-sans-3/600.css';
import '@fontsource/source-sans-3/700.css';
import './style.css';
import cal from '../data/calendar.json';

const LOGO = 'brand/logo.jpg';
const DAYS = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];
const logo = `<img class="logo" src="${LOGO}" alt="BYONDS">`;
const page = (cls, html) => `<section class="page ${cls}">${html}</section>`;

const cover = page('cover', `
  <p class="kicker">Kalender Meja</p>${logo}
  <h1>${cal.year}</h1><p>Tanggal merah, tenggat pajak, dan sedikit satire</p>
  <small>Edisi komunitas. Tidak diperjualbelikan.</small>`);

const picture = m => page('picture', `
  <img class="art" src="${m.image}" alt="" data-n="${m.month}">
  <div class="noart">Gambar ${m.image} belum ada</div>
  <blockquote><p>“${m.quote}”</p><cite>${m.source}</cite></blockquote>
  <div class="strip"><span>Karikatur satire. Ilustrasi buatan AI, bukan foto.</span><b>${m.name}</b>${logo}</div>`);

function dates(m) {
  const first = (new Date(cal.year, m.month - 1, 1).getDay() + 6) % 7;
  const total = new Date(cal.year, m.month, 0).getDate();
  const rows = Math.ceil((first + total) / 7);
  let cells = '';
  for (let i = 0; i < rows * 7; i++) {
    const d = i - first + 1;
    if (d < 1 || d > total) { cells += '<div class="cell empty"></div>'; continue; }
    const h = m.holidays[d], c = m.cutiBersama[d];
    const cls = h ? 'holiday' : c ? 'cuti' : i % 7 === 6 ? 'sunday' : '';
    const tabs = m.deadlines.filter(t => t.day === d && t.tab)
      .map(t => `<i class="${t.kind}">${t.tab}</i>`).join('');
    cells += `<div class="cell ${cls}"><b>${d}</b><em>${h || (c ? 'Cuti bersama ' + c : '')}</em><div class="tabs">${tabs}</div></div>`;
  }
  return page('dates', `
    <header><h2>${m.name} <span>${cal.year}</span></h2>${logo}</header>
    <div class="body"><div class="cal">
      <div class="heads">${DAYS.map(x => `<span>${x}</span>`).join('')}</div>
      <div class="grid" style="grid-template-rows:repeat(6,1fr)">${cells}</div></div>
    <aside><h3>Tenggat pajak</h3>
      <dl>${m.deadlines.map(t => `<dt class="${t.kind}">${t.day} ${m.short}</dt><dd class="${t.kind}">${t.text}</dd>`).join('')}</dl>
      ${m.important.length ? `<h3>Hari penting</h3><dl>${m.important.map(t => `<dt>${t.day} ${m.short}</dt><dd>${t.text}</dd>`).join('')}</dl>` : ''}
      <h3>Catatan</h3><div class="notes"></div></aside></div>
    <footer><span><i class="k red"></i>Libur nasional</span><span><i class="k line"></i>Cuti bersama</span><span><i class="k teal"></i>Pajak bulanan</span><span><i class="k gold"></i>Pajak tahunan / GMT</span><span class="end">${m.footnote} Tanggal dapat berubah. Cek pengumuman resmi DJP dan pemerintah.</span></footer>`);
}

const BIG = [
  ['31 Maret', 'SPT Tahunan PPh Orang Pribadi 2026'],
  ['30 April', 'SPT Tahunan PPh Badan 2026'],
  ['30 April', 'SPT Tahunan PPh GloBE, DMTT, UTPR 2025 (tahun pertama dapat diperpanjang sampai 30 Juni)'],
  ['30 Juni', 'GloBE Information Return (GIR) atau notifikasi 2025'],
  ['30 September', 'Pendaftaran WP GloBE yang pertama kali tercakup pada 2026'],
  ['31 Desember', 'Pembayaran pajak tambahan GMT 2026'],
  ['31 Desember', 'CbCR dan notifikasi 2026'],
];
const back = page('dates back', `
  <header><h2>Tenggat pajak besar <span>${cal.year}</span></h2>${logo}</header>
  <table>${BIG.map(r => `<tr><th>${r[0]}</th><td>${r[1]}</td></tr>`).join('')}</table>
  <h3>Setiap bulan</h3><p>Tanggal 15 setor PPh. Tanggal 20 lapor SPT Masa PPh. Akhir bulan setor dan lapor PPN.</p>
  <small>Untuk tahun buku Januari-Desember. Jika jatuh pada hari libur, tenggat masa mundur ke hari kerja berikutnya. Informasi umum, bukan nasihat pajak. Ilustrasi adalah karikatur satire buatan AI dan tidak mewakili lembaga mana pun.</small>`);

document.querySelector('#pages').innerHTML = cover + cal.months.map(m => picture(m) + dates(m)).join('') + back;

let missing = 0;
const status = document.querySelector('#status');
const show = () => { status.textContent = missing ? `${missing} dari 12 gambar belum ada` : '26 halaman siap'; };
document.querySelectorAll('.art').forEach(img => {
  const fail = () => { img.remove(); missing++; show(); };
  if (img.complete && !img.naturalWidth) fail(); else img.addEventListener('error', fail);
});
show();
document.querySelector('#print').onclick = async () => { await document.fonts.ready; window.print(); };
