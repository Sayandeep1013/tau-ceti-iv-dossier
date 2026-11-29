// Generates the static dossier pages from the runner data.
import { writeFileSync, mkdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const root = process.argv[2];
const { RUNNERS } = await import(pathToFileURL(path.join(root, 'js/runners-data.js')).href);
mkdirSync(path.join(root, 'runners'), { recursive: true });

const grime = `<svg class="grime" aria-hidden="true"><filter id="g"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.4 1.25"/></filter><rect width="100%" height="100%" filter="url(#g)"/></svg>`;

const head = (title, fonts) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Crect width='16' height='16'/%3E%3Ccircle cx='8' cy='8' r='5' fill='%23CFFF04'/%3E%3Crect x='3' y='7.5' width='10' height='1'/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=Martian+Mono:wdth,wght@75..112.5,100..800&${fonts}&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../css/runner.css">
</head>`;

for (const r of RUNNERS) {
  writeFileSync(path.join(root, 'runners', `${r.id}.html`), `${head(`${r.name} / Runner dossier (Marathon fan lore)`, r.font.css)}
<body data-shell="${r.id}">
<div id="app"><noscript><p style="padding:40px">This dossier is drawn live and needs JavaScript.</p></noscript></div>
${grime}
<script type="module" src="../js/runner.js"></script>
</body>
</html>
`);
}
const allFonts = [...new Set(RUNNERS.map((r) => r.font.css))].join('&');
writeFileSync(path.join(root, 'runners', 'index.html'), `${head('Shell roster / Runner dossiers (Marathon fan lore)', allFonts)}
<body data-page="roster">
<div id="app"><noscript><p style="padding:40px">The roster is drawn live and needs JavaScript.</p></noscript></div>
${grime}
<script type="module" src="../js/runner.js"></script>
</body>
</html>
`);
console.log('wrote', RUNNERS.length + 1, 'pages');
