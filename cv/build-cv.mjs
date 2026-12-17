// Genera public/Oscar_Angucho_HV.pdf a partir de cv/cv.html con Edge o Chrome sin interfaz.
// Uso: node cv/build-cv.mjs
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const candidates = [
  process.env.BROWSER,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);
const browser = candidates.find((p) => existsSync(p));
if (!browser) throw new Error('No encontré Edge ni Chrome. Define BROWSER con la ruta del navegador.');

const docs = [['cv/cv.html', 'public/Oscar_Angucho_HV.pdf']]; // única versión del CV
for (const [src, dst] of docs) {
  const out = resolve(dst);
  execFileSync(browser, [
    '--headless=new',
    '--disable-gpu',
    '--no-pdf-header-footer',
    `--print-to-pdf=${out}`,
    pathToFileURL(resolve(src)).href,
  ], { stdio: 'ignore' });
  console.log(`CV generado: ${out}`);
}
