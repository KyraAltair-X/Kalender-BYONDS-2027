import '@fontsource/oswald/500.css';
import '@fontsource/oswald/600.css';
import '@fontsource/source-sans-3/400.css';
import '@fontsource/source-sans-3/600.css';
import './style.css';

const REQUIRED_FILES = [
  {
    path: 'src/main.js',
    role: 'Calendar page renderer, cover & back page text',
    status: 'Placeholder active',
    missing: false,
  },
  {
    path: 'src/style.css',
    role: 'Original 26-page A5 landscape + 3 mm bleed layout',
    status: 'Placeholder active',
    missing: false,
  },
  {
    path: 'data/calendar.json',
    role: 'Holidays, tax deadlines, quotes, and monthly scenes',
    status: 'Missing from import',
    missing: true,
  },
  {
    path: 'data/art-style.json',
    role: 'Illustration medium, character, palette, and composition rules',
    status: 'Missing from import',
    missing: true,
  },
  {
    path: 'public/brand/logo.jpg',
    role: 'BYONDS brand logo',
    status: 'Missing from import',
    missing: true,
  },
  {
    path: 'public/art/01.png – 12.png',
    role: '12 monthly illustrations (generated after source files are present)',
    status: 'Not yet generated',
    missing: true,
  },
];

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

const statusEl = document.getElementById('status');
if (statusEl) {
  statusEl.textContent = 'Source files missing from GitHub import';
}

const printBtn = document.getElementById('print');
if (printBtn) {
  printBtn.addEventListener('click', () => window.print());
}

const pagesEl = document.getElementById('pages');
if (pagesEl) {
  const sheet = el('section', 'sheet');

  const top = el('div');
  top.appendChild(el('p', 'eyebrow', 'GitHub Import Check · KyraAltair-X/Kalender-BYONDS-2027'));
  top.appendChild(el('h1', '', 'Original Calendar Files Not Found'));
  top.appendChild(
    el(
      'p',
      'lead',
      'This shell resolves the missing /src/main.js entry error so the app can boot, without inventing or replacing your real calendar dates, tax deadlines, quotes, design, or logo.'
    )
  );

  const table = el('table', 'file-table');
  const thead = el('thead');
  const headRow = el('tr');
  headRow.appendChild(el('th', '', 'Path'));
  headRow.appendChild(el('th', '', 'Expected Purpose (per README & prompt)'));
  headRow.appendChild(el('th', '', 'Status'));
  thead.appendChild(headRow);
  table.appendChild(thead);

  const tbody = el('tbody');
  for (const item of REQUIRED_FILES) {
    const tr = el('tr');
    const pathTd = el('td');
    pathTd.appendChild(el('code', '', item.path));
    tr.appendChild(pathTd);
    tr.appendChild(el('td', '', item.role));
    const statusTd = el('td');
    statusTd.appendChild(
      el('span', item.missing ? 'state-missing' : 'state-placeholder', item.status)
    );
    tr.appendChild(statusTd);
    tbody.appendChild(tr);
  }
  table.appendChild(tbody);
  top.appendChild(table);

  const note = el('div', 'note');
  note.appendChild(el('strong', '', 'How to restore the full 26-page calendar'));
  const noteBody = el('span');
  noteBody.append('Confirm that ');
  noteBody.appendChild(el('code', '', 'src/'));
  noteBody.append(', ');
  noteBody.appendChild(el('code', '', 'data/'));
  noteBody.append(', and ');
  noteBody.appendChild(el('code', '', 'public/'));
  noteBody.append(
    ' are committed and pushed to your GitHub repository, then re-import or upload those files here. Once present, the 26-page layout and 12 illustrations can be rendered accurately.'
  );
  note.appendChild(noteBody);
  top.appendChild(note);

  const foot = el('footer', 'foot');
  foot.appendChild(el('span', '', 'Format target: A5 landscape (210 × 148 mm) + 3 mm bleed'));
  foot.appendChild(el('span', '', 'Root files present: index.html, package.json, vite.config.js, README.md, AI_STUDIO_PROMPT.md'));

  sheet.appendChild(top);
  sheet.appendChild(foot);
  pagesEl.appendChild(sheet);
}
