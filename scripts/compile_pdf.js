const { mdToPdf } = require('md-to-pdf');
const path = require('path');
const fs = require('fs');

const BOOKS = {
  codex: {
    zhMd: 'codex_blue_book_zh.md',
    enMd: 'codex_blue_book_en.md',
    zhPdf: 'codex_blue_book_zh.pdf',
    enPdf: 'codex_blue_book_en.pdf'
  },
  claude: {
    zhMd: 'claude_blue_book_zh.md',
    enMd: 'claude_blue_book_en.md',
    zhPdf: 'claude_blue_book_zh.pdf',
    enPdf: 'claude_blue_book_en.pdf'
  },
  gemini: {
    zhMd: 'gemini_blue_book_zh.md',
    enMd: 'gemini_blue_book_en.md',
    zhPdf: 'gemini_blue_book_zh.pdf',
    enPdf: 'gemini_blue_book_en.pdf'
  },
  kimi: {
    zhMd: 'kimi_blue_book_zh.md',
    enMd: 'kimi_blue_book_en.md',
    zhPdf: 'kimi_blue_book_zh.pdf',
    enPdf: 'kimi_blue_book_en.pdf'
  }
};

function detectChromeExecutable() {
  if (process.env.PUPPETEER_EXECUTABLE_PATH && fs.existsSync(process.env.PUPPETEER_EXECUTABLE_PATH)) {
    return process.env.PUPPETEER_EXECUTABLE_PATH;
  }
  const candidates = [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium-browser',
    '/usr/bin/chromium'
  ];
  return candidates.find((p) => fs.existsSync(p));
}

// md-to-pdf serves the HTML from a temporary local origin. Preserve in-document
// anchors, but point links to other chapters and editions at the public routes.
function resolveBookLinks() {
  // Long CJK destinations can exceed PDF name limits after URL encoding.
  // Keep the Markdown heading IDs intact outside the print document.
  const destinations = new Set();
  for (const heading of document.querySelectorAll('h1[id]')) {
    const chapter = heading.id.match(/^ch\d+(?=-)/)?.[0];
    if (!chapter || destinations.has(chapter)) continue;
    destinations.add(chapter);
    heading.id = chapter;
  }
  for (const link of document.links) {
    const href = link.getAttribute('href');
    if (href.startsWith('#')) {
      const chapter = href.match(/^#(ch\d+)-/)?.[1];
      if (destinations.has(chapter)) link.setAttribute('href', '#' + chapter);
      continue;
    }
    if (link.origin !== location.origin) continue;
    const route = link.pathname.endsWith('.pdf')
      ? '/downloads/' + link.pathname.split('/').pop()
      : link.pathname.replace(/\.md$/, '');
    link.href = 'https://book.pmer.cn' + route + link.search + link.hash;
  }
}

async function renderPdf(inputPath, rootOutPath, downloadOutPath) {
  const executablePath = detectChromeExecutable();
  const launchOptions = {
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  };
  if (executablePath) {
    launchOptions.executablePath = executablePath;
  }
  const [book, , , lang] = path.basename(inputPath, '.md').split('_');
  const name = book[0].toUpperCase() + book.slice(1);
  const title = lang === 'zh' ? name + ' 实战蓝皮书（中文版）' : name + ' Blue Book (English)';
  const pdf = await mdToPdf(
    { path: inputPath },
    {
      document_title: title,
      script: [{ content: '(' + resolveBookLinks.toString() + ')()' }],
      css: 'pre, code { white-space: pre-wrap; overflow-wrap: anywhere; } table { width: 100%; overflow-wrap: anywhere; } tr, h2, h3 { break-inside: avoid; } h2, h3 { break-after: avoid; }',
      launch_options: launchOptions,
      pdf_options: {
        format: 'A4',
        margin: { top: '20mm', right: '20mm', bottom: '20mm', left: '20mm' },
        printBackground: true
      }
    }
  );
  fs.writeFileSync(rootOutPath, pdf.content);
  fs.mkdirSync(path.dirname(downloadOutPath), { recursive: true });
  fs.writeFileSync(downloadOutPath, pdf.content);
}

async function compile() {
  const scriptDir = __dirname;
  const workspace = path.dirname(scriptDir);
  const downloadsDir = path.join(workspace, 'public', 'downloads');

  const argIdx = process.argv.indexOf('--book');
  const requested = argIdx !== -1 ? process.argv[argIdx + 1] : 'all';
  const keys = requested === 'all' ? Object.keys(BOOKS) : [requested];

  for (const key of keys) {
    const spec = BOOKS[key];
    if (!spec) {
      throw new Error(`Unknown book target: ${key}`);
    }
    console.log(`Converting [${key}] Chinese Book to PDF...`);
    await renderPdf(
      path.join(workspace, spec.zhMd),
      path.join(workspace, spec.zhPdf),
      path.join(downloadsDir, spec.zhPdf)
    );
    console.log(`Created & synced ${spec.zhPdf}`);

    console.log(`Converting [${key}] English Book to PDF...`);
    await renderPdf(
      path.join(workspace, spec.enMd),
      path.join(workspace, spec.enPdf),
      path.join(downloadsDir, spec.enPdf)
    );
    console.log(`Created & synced ${spec.enPdf}`);
  }
}

compile().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
