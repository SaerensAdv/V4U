import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { marked } from 'marked';
import puppeteer from 'puppeteer';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '../..');
const DOCS = resolve(ROOT, 'docs/v4u/dropshipping');
const OUT_DIR = resolve(ROOT, 'attached_assets');
const OUT_PDF = resolve(OUT_DIR, 'V4U-Dropshipping-Verkenning-2026.pdf');
const OUT_HTML = resolve(OUT_DIR, 'V4U-Dropshipping-Verkenning-2026.html');

type Section = {
  id: string;
  number: string;
  title: string;
  file: string;
  intro?: string;
};

const SECTIONS: Section[] = [
  {
    id: 'samenvatting',
    number: '00',
    title: 'Samenvatting voor de beslisser',
    file: '00-samenvatting.md',
    intro: 'Eén pagina: vraag, antwoord, drie modellen, vijf rails, vier fases en de beslispunten.',
  },
  {
    id: 'brief',
    number: '01',
    title: 'Briefing & scope',
    file: '00-brief.md',
    intro: 'Vraagstelling, methodologie en gekozen rapport-formaat.',
  },
  {
    id: 'markt',
    number: '02',
    title: 'Markt, modellen & leveranciers',
    file: '10a-markt-modellen.md',
    intro: 'Hoe ziet dropshipping eruit anno 2026 — modellen, marges, trends, leveranciers en faalpatronen.',
  },
  {
    id: 'juridisch',
    number: '03',
    title: 'Juridisch kader — België',
    file: '10b-juridisch-be.md',
    intro: 'BTW (OSS/IOSS), herroepingsrecht, productaansprakelijkheid, GPSR en handhaving.',
  },
  {
    id: 'operationeel',
    number: '04',
    title: 'Operationele realiteit',
    file: '10c-operationeel.md',
    intro: 'Retour, kwaliteit, reputatie, concurrentie en realistische fulfillment-tijden.',
  },
  {
    id: 'competitive',
    number: '05',
    title: 'Concurrentie & positionering',
    file: '11-competitive-analysis.md',
    intro: '7 BE/NL-spelers + 2 internationale referenties, feature-matrix, white-space en Dunford-positionering.',
  },
  {
    id: 'economics',
    number: '06',
    title: 'Unit-economics — drie scenario\u2019s',
    file: '12-unit-economics.md',
    intro: 'Cijfermatige doorrekening van pure non-EU dropship, curated EU-dropship en hybride met V4U-label.',
  },
  {
    id: 'advies',
    number: '07',
    title: 'Advies & roadmap',
    file: '13-advies-roadmap.md',
    intro: 'Strategische conclusie, vijf rails, failure-modes en gefaseerde uitvoeringsroute.',
  },
];

marked.setOptions({ gfm: true, breaks: false });

async function loadSection(s: Section) {
  const md = await readFile(resolve(DOCS, s.file), 'utf-8');
  const stripped = md.replace(/^#\s+.+\n+/, '');
  const html = await marked.parse(stripped);
  return { ...s, html };
}

function tocHtml(sections: Section[]) {
  return sections
    .map(
      (s) => `
      <li>
        <a href="#sec-${s.id}">
          <span class="toc-num">${s.number}</span>
          <span class="toc-title">${s.title}</span>
          <span class="toc-dots"></span>
        </a>
        ${s.intro ? `<p class="toc-intro">${s.intro}</p>` : ''}
      </li>`,
    )
    .join('');
}

function sectionHtml(s: { id: string; number: string; title: string; intro?: string; html: string }) {
  return `
    <section class="chapter" id="sec-${s.id}">
      <header class="chapter-head">
        <div class="chapter-eyebrow">Hoofdstuk ${s.number} \u2014 V4U Dropshipping-verkenning</div>
        <h1 class="chapter-title">${s.title}</h1>
        ${s.intro ? `<p class="chapter-intro">${s.intro}</p>` : ''}
        <div class="chapter-rule"></div>
      </header>
      <div class="chapter-body">${s.html}</div>
    </section>`;
}

async function buildHtml() {
  const loaded = await Promise.all(SECTIONS.map(loadSection));
  const today = new Date().toLocaleDateString('nl-BE', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const css = `
    @page {
      size: A4;
      margin: 22mm 18mm 22mm 18mm;
      @bottom-center {
        content: counter(page);
        font-family: 'Geist', sans-serif;
        font-size: 9pt;
        color: #6b6f76;
      }
    }
    @page :first { margin: 0; }
    @page cover { margin: 0; }

    :root {
      --bone: #F6F1E8;
      --bone-2: #EFE7D7;
      --ink: #0E1014;
      --sage: #3F5E50;
      --tangerine: #E8763C;
      --cobalt: #2E5BE6;
      --sky: #A8C0FF;
      --muted: #6b6f76;
      --line: rgba(14,16,20,.12);
    }

    * { box-sizing: border-box; }
    html, body { margin: 0; padding: 0; }
    body {
      font-family: 'Geist', 'Inter', system-ui, sans-serif;
      color: var(--ink);
      font-size: 10.5pt;
      line-height: 1.55;
      background: #fff;
      -webkit-font-smoothing: antialiased;
    }

    h1, h2, h3, h4 { font-family: 'Instrument Serif', 'Times New Roman', serif; font-weight: 400; }

    /* ============ COVER ============ */
    .cover {
      page: cover;
      width: 210mm; height: 297mm;
      background:
        radial-gradient(ellipse 120% 80% at 80% -10%, rgba(168,192,255,.55), transparent 60%),
        radial-gradient(ellipse 90% 60% at 0% 30%, rgba(232,118,60,.18), transparent 65%),
        radial-gradient(ellipse 100% 70% at 50% 110%, rgba(46,91,230,.20), transparent 60%),
        linear-gradient(180deg, #F6F1E8 0%, #EAF0FB 100%);
      position: relative;
      padding: 28mm 22mm;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      page-break-after: always;
    }
    .cover-top {
      display: flex; justify-content: space-between; align-items: flex-start;
      font-family: 'JetBrains Mono', monospace;
      font-size: 9pt; letter-spacing: .12em; text-transform: uppercase;
      color: var(--ink);
    }
    .cover-mark { font-family: 'Instrument Serif', serif; font-size: 28pt; letter-spacing: 0.02em; }
    .cover-meta { text-align: right; line-height: 1.7; opacity: .75; }
    .cover-main { margin-top: 0; }
    .cover-eyebrow {
      font-family: 'JetBrains Mono', monospace;
      font-size: 9pt; letter-spacing: .22em; text-transform: uppercase;
      color: var(--cobalt);
      margin-bottom: 18mm;
    }
    .cover-title {
      font-family: 'Instrument Serif', serif;
      font-size: 64pt;
      line-height: .98;
      letter-spacing: -0.015em;
      margin: 0 0 10mm 0;
      max-width: 165mm;
    }
    .cover-title em { font-style: italic; color: var(--cobalt); }
    .cover-sub {
      font-size: 13pt;
      line-height: 1.5;
      max-width: 130mm;
      color: var(--ink);
      opacity: .82;
      font-family: 'Geist', sans-serif;
    }
    .cover-bottom {
      display: flex; justify-content: space-between; align-items: flex-end;
      font-family: 'JetBrains Mono', monospace;
      font-size: 8.5pt; letter-spacing: .14em; text-transform: uppercase;
      color: var(--ink); opacity: .7;
    }
    .cover-badge {
      display: inline-block;
      padding: 8px 14px;
      border: 1px solid var(--ink);
      border-radius: 999px;
      font-family: 'JetBrains Mono', monospace;
      font-size: 8.5pt; letter-spacing: .16em; text-transform: uppercase;
    }

    /* ============ TOC ============ */
    .toc {
      page-break-after: always;
      padding: 4mm 0 0 0;
    }
    .toc-eyebrow {
      font-family: 'JetBrains Mono', monospace;
      font-size: 8.5pt; letter-spacing: .2em; text-transform: uppercase;
      color: var(--muted);
      margin-bottom: 6mm;
    }
    .toc-title {
      font-family: 'Instrument Serif', serif;
      font-size: 42pt;
      line-height: 1;
      letter-spacing: -.01em;
      margin: 0 0 14mm 0;
    }
    .toc-list { list-style: none; margin: 0; padding: 0; }
    .toc-list li { border-top: 1px solid var(--line); padding: 8mm 0 6mm 0; }
    .toc-list li:last-child { border-bottom: 1px solid var(--line); }
    .toc-list a {
      display: flex; align-items: baseline; gap: 14px;
      text-decoration: none; color: var(--ink);
    }
    .toc-num {
      font-family: 'JetBrains Mono', monospace;
      font-size: 9pt; color: var(--cobalt);
      letter-spacing: .1em;
      width: 22px;
    }
    .toc-title-link {
      font-family: 'Instrument Serif', serif;
      font-size: 22pt; line-height: 1.1;
    }
    .toc-list .toc-title {
      font-family: 'Instrument Serif', serif;
      font-size: 22pt;
      line-height: 1.1;
      flex: 1;
      margin: 0;
    }
    .toc-dots { display: none; }
    .toc-intro {
      margin: 3mm 0 0 36px;
      font-size: 10pt;
      color: var(--muted);
      max-width: 145mm;
    }

    /* ============ CHAPTERS ============ */
    .chapter { page-break-before: always; }
    .chapter-head { margin-bottom: 10mm; }
    .chapter-eyebrow {
      font-family: 'JetBrains Mono', monospace;
      font-size: 8.5pt; letter-spacing: .2em; text-transform: uppercase;
      color: var(--muted);
      margin-bottom: 5mm;
    }
    .chapter-title {
      font-family: 'Instrument Serif', serif;
      font-size: 36pt;
      line-height: 1.05;
      letter-spacing: -.01em;
      margin: 0 0 6mm 0;
      max-width: 165mm;
    }
    .chapter-intro {
      font-family: 'Instrument Serif', serif;
      font-style: italic;
      font-size: 14pt;
      line-height: 1.45;
      color: var(--ink);
      opacity: .82;
      margin: 0 0 5mm 0;
      max-width: 155mm;
    }
    .chapter-rule {
      width: 18mm; height: 1.5px; background: var(--cobalt);
      margin-bottom: 6mm;
    }

    .chapter-body h1, .chapter-body h2 {
      font-family: 'Instrument Serif', serif;
      font-size: 22pt; line-height: 1.15;
      margin: 12mm 0 4mm 0;
      letter-spacing: -.005em;
      page-break-after: avoid;
    }
    .chapter-body h3 {
      font-family: 'Instrument Serif', serif;
      font-size: 16pt;
      margin: 8mm 0 2mm 0;
      page-break-after: avoid;
    }
    .chapter-body h4 {
      font-family: 'Geist', sans-serif;
      font-weight: 600;
      font-size: 11pt;
      text-transform: uppercase;
      letter-spacing: .08em;
      color: var(--sage);
      margin: 6mm 0 2mm 0;
      page-break-after: avoid;
    }
    .chapter-body p { margin: 0 0 3mm 0; max-width: 165mm; }
    .chapter-body strong { font-weight: 600; color: var(--ink); }
    .chapter-body em { font-style: italic; }
    .chapter-body a { color: var(--cobalt); text-decoration: none; border-bottom: 1px dotted var(--cobalt); }

    .chapter-body ul, .chapter-body ol { margin: 0 0 4mm 0; padding-left: 6mm; }
    .chapter-body li { margin-bottom: 1.5mm; }

    .chapter-body blockquote {
      margin: 4mm 0; padding: 4mm 6mm;
      background: var(--bone-2);
      border-left: 3px solid var(--tangerine);
      font-style: italic;
      color: var(--ink);
      font-size: 10pt;
      page-break-inside: avoid;
    }
    .chapter-body blockquote p:last-child { margin-bottom: 0; }

    .chapter-body code {
      font-family: 'JetBrains Mono', monospace;
      font-size: 9pt;
      background: var(--bone-2);
      padding: 1px 4px;
      border-radius: 3px;
    }
    .chapter-body pre {
      background: var(--ink); color: var(--bone);
      padding: 4mm; border-radius: 4px;
      font-family: 'JetBrains Mono', monospace;
      font-size: 8.5pt; line-height: 1.45;
      overflow-x: auto;
      page-break-inside: avoid;
    }
    .chapter-body pre code { background: transparent; padding: 0; color: inherit; }

    .chapter-body table {
      width: 100%; border-collapse: collapse;
      margin: 4mm 0 6mm 0;
      font-size: 9.5pt;
      page-break-inside: avoid;
    }
    .chapter-body table th {
      text-align: left;
      font-family: 'Geist', sans-serif;
      font-weight: 600;
      font-size: 9pt;
      text-transform: uppercase;
      letter-spacing: .05em;
      color: var(--sage);
      padding: 3mm 3mm 2mm 0;
      border-bottom: 1.5px solid var(--ink);
      vertical-align: bottom;
    }
    .chapter-body table td {
      padding: 2.5mm 3mm 2.5mm 0;
      border-bottom: 1px solid var(--line);
      vertical-align: top;
    }
    .chapter-body table tr:last-child td { border-bottom: 0; }

    .chapter-body hr {
      border: 0;
      border-top: 1px solid var(--line);
      margin: 8mm 0;
    }

    /* keep tables, blockquotes, lists with their heading */
    h2 + p, h3 + p, h4 + p { page-break-before: avoid; }
  `;

  // Use Google Fonts inline reference (puppeteer can fetch them online)
  const fontImport = `<link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">`;

  const cover = `
    <section class="cover">
      <div class="cover-top">
        <div class="cover-mark">V4U</div>
        <div class="cover-meta">
          Voor / V for Unity<br/>
          Verkenning &middot; vertrouwelijk<br/>
          ${today}
        </div>
      </div>
      <div class="cover-main">
        <div class="cover-eyebrow">Strategisch onderzoek &middot; Editie 01</div>
        <h1 class="cover-title">Past <em>dropshipping</em> bij V4U?</h1>
        <p class="cover-sub">
          Een volledig verkenningsrapport: marktanalyse, juridisch kader België, operationele realiteit,
          concurrentie-positionering, unit-economics en gefaseerde roadmap \u2014
          voor een editorial premium members-platform.
        </p>
      </div>
      <div class="cover-bottom">
        <div>vforunity.be</div>
        <div class="cover-badge">Markt &middot; Opties &middot; Advies &middot; Roadmap</div>
      </div>
    </section>`;

  const toc = `
    <section class="toc">
      <div class="toc-eyebrow">Inhoud</div>
      <h1 class="toc-title">Wat zit erin</h1>
      <ul class="toc-list">${tocHtml(SECTIONS)}</ul>
    </section>`;

  const body = loaded.map(sectionHtml).join('\n');

  return `<!doctype html>
<html lang="nl">
<head>
  <meta charset="utf-8">
  <title>V4U \u2014 Dropshipping-verkenning 2026</title>
  ${fontImport}
  <style>${css}</style>
</head>
<body>
  ${cover}
  ${toc}
  ${body}
</body>
</html>`;
}

async function main() {
  console.log('Building HTML\u2026');
  const html = await buildHtml();
  await mkdir(OUT_DIR, { recursive: true });
  await writeFile(OUT_HTML, html, 'utf-8');
  console.log(`HTML saved: ${OUT_HTML}`);

  console.log('Launching Chromium\u2026');
  const browser = await puppeteer.launch({
    executablePath: process.env.CHROMIUM_PATH ?? '/nix/store/qa9cnw4v5xkxyip6mb9kxqfq1z4x2dx1-chromium-138.0.7204.100/bin/chromium',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--font-render-hinting=none'],
  });
  try {
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: 'networkidle0', timeout: 60_000 });
    await page.evaluateHandle('document.fonts.ready');
    console.log('Rendering PDF\u2026');
    await page.pdf({
      path: OUT_PDF,
      format: 'A4',
      printBackground: true,
      preferCSSPageSize: true,
      displayHeaderFooter: false,
    });
  } finally {
    await browser.close();
  }
  console.log(`\u2705 PDF saved: ${OUT_PDF}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
