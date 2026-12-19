// Renders icons/icon.svg into the PNG icons the manifest needs.
// No npm packages: it uses the Chrome or Edge already installed on your computer
// in "headless" mode to take an exact-size screenshot of the SVG.
//
//   node tools/make-icons.mjs
//
// Output: icons/icon-192.png, icons/icon-512.png, icons/maskable-512.png
// If it cannot find a browser, set the path yourself, e.g. (PowerShell):
//   $env:CHROME_PATH="C:\Program Files\Google\Chrome\Application\chrome.exe"; node tools/make-icons.mjs

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const svgPath = path.join(root, 'icons', 'icon.svg');

const candidates = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/microsoft-edge',
].filter(Boolean);
const browser = candidates.find(p => fs.existsSync(p));
if (!browser) {
  console.error('Could not find Chrome or Edge. Set CHROME_PATH to your browser executable and try again.');
  process.exit(1);
}

// [output file, size, padding as a fraction of the size]
const jobs = [
  ['icon-192.png', 192, 0],
  ['icon-512.png', 512, 0],
  // The artwork already sits inside the maskable safe zone, so the same design works.
  ['maskable-512.png', 512, 0],
];

const svg = fs.readFileSync(svgPath, 'utf8');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'icons-'));

for (const [name, size, pad] of jobs) {
  const inner = Math.round(size * (1 - pad * 2));
  const html = `<!DOCTYPE html><html><head><style>
    html,body{margin:0;width:${size}px;height:${size}px;overflow:hidden;background:transparent}
    img{display:block;width:${inner}px;height:${inner}px;margin:${(size - inner) / 2}px}
  </style></head><body><img src="data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}"></body></html>`;
  const htmlFile = path.join(tmp, name + '.html');
  fs.writeFileSync(htmlFile, html);
  const out = path.join(root, 'icons', name);
  execFileSync(browser, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run',
    `--user-data-dir=${path.join(tmp, 'profile')}`,
    '--force-device-scale-factor=1',
    '--default-background-color=00000000',
    `--window-size=${size},${size}`,
    `--screenshot=${out}`,
    pathToFileURL(htmlFile).href,
  ], { stdio: 'ignore' });
  const bytes = fs.existsSync(out) ? fs.statSync(out).size : 0;
  console.log(bytes ? `✓ icons/${name} (${size}×${size})` : `✗ icons/${name} was not created`);
}
fs.rmSync(tmp, { recursive: true, force: true });
