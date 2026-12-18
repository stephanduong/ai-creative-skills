#!/usr/bin/env node
/*
  check-logo.mjs - self-check tool for vector logos (SVG). Written from scratch as an original helper;
  it does not reuse code from any other logo tool.

  Three commands:
    node check-logo.mjs measure <file.svg>                    measure: bounding box, shape count, thinnest stroke,
                                                               narrowest gap, near-touching spots, specks, tiny holes,
                                                               very short edges, edges that are almost on-axis but off
    node check-logo.mjs compare <file.svg> <original.png|jpg> compare the redraw's outline with the original image
                                                               (median / max deviation, overlay image)
    node check-logo.mjs render  <file.svg> [--bg white|black] [--sizes 16,32,64,512]   export PNGs at several sizes
  Shared options: --out <existing folder> (default: next to the SVG), --resolution <pixels> (measure only, default 2400).

  How it works: Chrome (driven through puppeteer-core) renders the SVG onto a canvas; the tool measures the
  raster with a distance transform (how far each ink pixel is from the background, and each background pixel
  from the ink). Path edges are read straight from the d="..." data in the file.

  Safety: no network access (the SVG and image are loaded as data: URLs into an <img>, every other request is
  blocked; an SVG inside <img> does not run scripts). The tool never modifies your SVG; it only writes result
  images next to the SVG or into --out. The temporary Chrome profile lives in the OS temp folder
  (check-logo-chrome-*) and is deleted on exit, even after errors or Ctrl+C.
  Exit codes: 0 = PASS, 1 = REVIEW (something to look at), 2 = bad usage or could not run.

  Setup: Node 18+, a Chrome / Chromium / Edge install, and puppeteer-core:  npm install puppeteer-core
  (in this folder, or point CHECK_LOGO_PUPPETEER at an installed puppeteer-core folder; set CHROME_PATH if
  the browser is not found automatically).
*/
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

/* ------------------------------------------------------------------ thresholds (documented in references/self-check-toolkit.md) */
const T = {
  thinStrokeVsCommon: 0.75,  // stroke thinner than 0.75 x the common stroke: uneven stroke
  gapEvenRatio: 1.15,        // common wide gap (p90 per cell) / narrowest gap above 1.15: uneven gap (every gap should be one value)
  gapMaxPercent: 15,         // empty space wider than 15% of the long side is not a gap (it is an opening)
  touchPercent: 0.5,         // two shapes closer than 0.5% of the long side, or under 0.75 x the wide-gap value (p90): near-touching
  touchVsGap: 0.75,
  shortEdgeVsStroke: 1 / 3,  // path edge shorter than 1/3 of the common stroke (min 0.3% of the long side): very short edge
  shortEdgeMinPercent: 0.3,
  specklePercent: 1,         // ink blob or hole smaller than a square of 1% of the long side: speck / tiny hole
  angleOffFrom: 0.15, angleOffTo: 2, // edge 0.15 to 2 degrees away from 0, 45, 90, 135: nearly on-axis but off
  offsetMedianPercent: 0.2,  // compare: median outline deviation under 0.2% of the long side
  offsetMaxPercent: 0.6,     // compare: max deviation under 0.6% of the long side
  frameRatioDrift: 0.01,     // compare: SVG frame aspect differs from the original image by more than 1%
  minSizePx: 1,              // render: narrowest gap and thinnest stroke must stay at least 1 pixel
  contrast: 3,               // render: ink-vs-background contrast at least 3:1 (graphic-object level)
  contrastShareLimit: 0.5,   // more than half the ink below 3:1: review
};

/* ------------------------------------------------------------------ arguments */
const HELP = `check-logo.mjs - self-check for vector logos (SVG). It measures; it does not replace your eyes: always open the images.

Commands:
  node check-logo.mjs measure <file.svg> [--resolution 2400] [--out <folder>]
      Bounding box, shape count, ink blobs and holes, thinnest and common stroke, narrowest and common gap,
      near-touching pairs, specks, tiny holes, very short edges and nearly-on-axis edges (read from the paths).
      Writes <name>-measure.png (red circle: stroke; blue: gap; orange: near-touch, speck, hole; purple: short edge, angle).
  node check-logo.mjs compare <file.svg> <original.png|jpg|webp> [--out <folder>]
      Renders the SVG at the original image's size (SVG frame = image frame), compares outlines in both directions and
      prints median / 95% / max deviation as pixels and % of the long side.
      Writes <name>-compare.png (original faded, redraw in cyan with pink outline, red circles at large deviations).
  node check-logo.mjs render <file.svg> [--bg white|black] [--sizes 16,32,64,512] [--out <folder>]
      Writes <name>-<size>px-<bg>.png (size = long side of the SVG frame, in pixels) and a combined sheet <name>-sheet.png.
      Defaults: both backgrounds, sizes 16,32,64,128,512. Reports which size makes a gap or stroke fall under 1 pixel
      and which background gives poor contrast.

Units: SVG coordinate units (equal to original-image pixels if the redraw uses the image's coordinates). % = percent of the logo's long side.
The last line is always "PASS: ..." or "REVIEW: ...". Exit code 0 on PASS, 1 on REVIEW, 2 on error.
No network, the SVG is never modified, the temporary Chrome profile is deleted. Thresholds: references/self-check-toolkit.md.`;

const argv = process.argv.slice(2);
if (!argv.length || argv.includes('--help') || argv.includes('-h') || argv[0] === 'help') { console.log(HELP); process.exit(argv.length ? 0 : 2); }
function fail(s) { console.error('ERROR: ' + s + '\nSee: node check-logo.mjs --help'); process.exit(2); }
const opt = (k) => { const i = argv.indexOf('--' + k); if (i < 0) return undefined; const v = argv[i + 1]; if (!v || v.startsWith('--')) fail(`missing value after --${k}`); return v; };
const positional = []; for (let i = 0; i < argv.length; i++) { if (argv[i].startsWith('--')) { i++; continue; } positional.push(argv[i]); }
const [command, svgFile, imageFile] = positional;
if (!['measure', 'compare', 'render'].includes(command)) fail(`unknown command "${command}" (use measure, compare or render)`);
if (!svgFile) fail('missing SVG file');
if (!fs.existsSync(svgFile) || !fs.statSync(svgFile).isFile()) fail('file not found: ' + svgFile);
if (command === 'compare' && (!imageFile || !fs.existsSync(imageFile))) fail('compare needs an existing original image: ' + (imageFile || '(none given)'));
const outDir = opt('out') ? path.resolve(opt('out')) : path.dirname(path.resolve(svgFile));
if (!fs.existsSync(outDir) || !fs.statSync(outDir).isDirectory()) fail('--out folder does not exist (the tool does not create folders): ' + outDir);
const baseName = path.basename(svgFile).replace(/\.svg$/i, '');
const resolution = Math.round(Number(opt('resolution') ?? 2400));
if (!(resolution >= 600 && resolution <= 6000)) fail('--resolution must be between 600 and 6000');

/* ------------------------------------------------------------------ number formatting */
const num = (n, c = 1) => (Number.isFinite(n) ? n.toFixed(c) : '?');
const pct = (n) => num(n, 2) + '%';
const at = (x, y) => `(x ${num(x)}, y ${num(y)})`;

/* ------------------------------------------------------------------ read the SVG (read-only) */
const svgText = fs.readFileSync(svgFile, 'utf8');
function readAttrs(s) {
  const a = {}; const re = /([^\s=\/>]+)\s*=\s*("([^"]*)"|'([^']*)')/g; let m;
  while ((m = re.exec(s))) a[m[1]] = m[3] ?? m[4];
  return a;
}
function readRoot(text) {
  const stripped = text.replace(/<!--[\s\S]*?-->/g, (m) => ' '.repeat(m.length));
  const m = /<svg\b([^>]*)>/i.exec(stripped);
  if (!m) fail('the file has no <svg> tag');
  const a = readAttrs(m[1]);
  const px = (v) => { const mm = /^\s*([-+]?[\d.]+(?:e[-+]?\d+)?)\s*(px)?\s*$/i.exec(v || ''); return mm ? Number(mm[1]) : null; };
  let vb = a.viewBox ? a.viewBox.trim().split(/[\s,]+/).map(Number) : null;
  if (!vb || vb.length !== 4 || vb.some((v) => !Number.isFinite(v)) || vb[2] <= 0 || vb[3] <= 0) {
    const W = px(a.width), H = px(a.height);
    vb = W && H ? [0, 0, W, H] : null;
  }
  if (!vb) fail('the SVG has no viewBox and no numeric width/height; the tool cannot tell the frame');
  return { start: m.index, end: m.index + m[0].length, inner: m[1], a, vb, hasViewBox: !!a.viewBox };
}
const root = readRoot(svgText);
// build an in-memory copy of the SVG with a different frame and pixel size (the file itself is never changed)
function svgUrl(frame, pw, ph) {
  let a = root.inner.replace(/\s(width|height|viewBox|preserveAspectRatio|x|y)\s*=\s*("[^"]*"|'[^']*')/gi, '');
  const selfClosing = /\/\s*$/.test(a); a = a.replace(/\/\s*$/, '');
  if (!/\sxmlns\s*=/.test(a)) a += ' xmlns="http://www.w3.org/2000/svg"';
  a += ` viewBox="${frame.map((v) => +v.toFixed(4)).join(' ')}" width="${pw}" height="${ph}" preserveAspectRatio="none"`;
  const s = svgText.slice(0, root.start) + '<svg' + a + (selfClosing ? '/>' : '>') + svgText.slice(root.end);
  return 'data:image/svg+xml;base64,' + Buffer.from(s, 'utf8').toString('base64');
}

/* ------------------------------------------------------------------ read shapes and path edges */
const mul = (a, b) => [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3], a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]];
function parseTransform(s) {
  let m = [1, 0, 0, 1, 0, 0]; if (!s) return m;
  const re = /(matrix|translate|scale|rotate|skewX|skewY)\s*\(([^)]*)\)/g; let r;
  while ((r = re.exec(s))) {
    const v = r[2].trim().split(/[\s,]+/).filter(Boolean).map(Number); let t = [1, 0, 0, 1, 0, 0];
    if (r[1] === 'matrix' && v.length === 6) t = v;
    else if (r[1] === 'translate') t = [1, 0, 0, 1, v[0] || 0, v[1] || 0];
    else if (r[1] === 'scale') t = [v[0] ?? 1, 0, 0, v[1] ?? v[0] ?? 1, 0, 0];
    else if (r[1] === 'rotate') {
      const g = ((v[0] || 0) * Math.PI) / 180, c = Math.cos(g), s2 = Math.sin(g), cx = v[1] || 0, cy = v[2] || 0;
      t = mul(mul([1, 0, 0, 1, cx, cy], [c, s2, -s2, c, 0, 0]), [1, 0, 0, 1, -cx, -cy]);
    } else if (r[1] === 'skewX') t = [1, 0, Math.tan(((v[0] || 0) * Math.PI) / 180), 1, 0, 0];
    else if (r[1] === 'skewY') t = [1, Math.tan(((v[0] || 0) * Math.PI) / 180), 0, 1, 0, 0];
    m = mul(m, t);
  }
  return m;
}
const applyM = (m, [x, y]) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];

function arcPoints(x1, y1, rx, ry, phi, fa, fs, x2, y2, n) {
  if (!rx || !ry) return [[x1, y1], [x2, y2]];
  rx = Math.abs(rx); ry = Math.abs(ry);
  const c = Math.cos((phi * Math.PI) / 180), s = Math.sin((phi * Math.PI) / 180);
  const dx = (x1 - x2) / 2, dy = (y1 - y2) / 2, x1p = c * dx + s * dy, y1p = -s * dx + c * dy;
  const lam = (x1p * x1p) / (rx * rx) + (y1p * y1p) / (ry * ry); if (lam > 1) { rx *= Math.sqrt(lam); ry *= Math.sqrt(lam); }
  const num2 = rx * rx * ry * ry - rx * rx * y1p * y1p - ry * ry * x1p * x1p, den = rx * rx * y1p * y1p + ry * ry * x1p * x1p;
  let k = Math.sqrt(Math.max(0, num2 / den)); if (fa === fs) k = -k;
  const cxp = (k * rx * y1p) / ry, cyp = (-k * ry * x1p) / rx;
  const cx = c * cxp - s * cyp + (x1 + x2) / 2, cy = s * cxp + c * cyp + (y1 + y2) / 2;
  const ang = (ux, uy, vx, vy) => Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy);
  const t1 = ang(1, 0, (x1p - cxp) / rx, (y1p - cyp) / ry);
  let dt = ang((x1p - cxp) / rx, (y1p - cyp) / ry, (-x1p - cxp) / rx, (-y1p - cyp) / ry);
  if (!fs && dt > 0) dt -= 2 * Math.PI; else if (fs && dt < 0) dt += 2 * Math.PI;
  const pts = [];
  for (let i = 0; i <= n; i++) { const t = t1 + (dt * i) / n; pts.push([cx + rx * Math.cos(t) * c - ry * Math.sin(t) * s, cy + rx * Math.cos(t) * s + ry * Math.sin(t) * c]); }
  return pts;
}
// split path data into segments; each segment is a list of points (line: 2 points; curve: sampled points)
function splitPath(d) {
  const segs = []; let i = 0; const n = d.length;
  const skip = () => { while (i < n && /[\s,]/.test(d[i])) i++; };
  const reNum = /[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?/y;
  const readNum = () => { skip(); reNum.lastIndex = i; const m = reNum.exec(d); if (!m) throw new Error('bad number at position ' + i); i = reNum.lastIndex; return Number(m[0]); };
  const readFlag = () => { skip(); const ch = d[i]; if (ch !== '0' && ch !== '1') throw new Error('bad arc flag at position ' + i); i++; return ch === '1' ? 1 : 0; };
  const moreNums = () => { skip(); return i < n && /[-+.\d]/.test(d[i]); };
  let cx = 0, cy = 0, sx = 0, sy = 0, cmd = '', c2x = 0, c2y = 0, q2x = 0, q2y = 0, prev = '', sub = -1;
  const add = (cmdName, pts, curved) => segs.push({ cmd: cmdName, pts, curved, sub });
  const bezier = (p0, p1, p2, p3) => { const r = []; for (let k = 0; k <= 16; k++) { const t = k / 16, u = 1 - t; r.push([u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0], u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]]); } return r; };
  while (true) {
    skip(); if (i >= n) break;
    if (/[a-zA-Z]/.test(d[i])) { cmd = d[i++]; } else if (!cmd) throw new Error('path does not start with a command');
    const rel = cmd === cmd.toLowerCase(), L = cmd.toUpperCase();
    const ox = rel ? cx : 0;
    if (L === 'Z') {
      if (Math.hypot(cx - sx, cy - sy) > 1e-9) add('Z', [[cx, cy], [sx, sy]], false);
      cx = sx; cy = sy; prev = 'Z'; if (!moreNums()) { cmd = ''; continue; } else { cmd = rel ? 'l' : 'L'; continue; }
    }
    do {
      if (L === 'M') { cx = ox + readNum(); cy = (rel ? cy : 0) + readNum(); sx = cx; sy = cy; sub++; cmd = rel ? 'l' : 'L'; prev = 'M'; break; } // numbers after M are implicit L: handled by the outer loop
      const ox2 = rel ? cx : 0, oy2 = rel ? cy : 0;
      if (L === 'L') { const x = ox2 + readNum(), y = oy2 + readNum(); add('L', [[cx, cy], [x, y]], false); cx = x; cy = y; }
      else if (L === 'H') { const x = ox2 + readNum(); add('H', [[cx, cy], [x, cy]], false); cx = x; }
      else if (L === 'V') { const y = oy2 + readNum(); add('V', [[cx, cy], [cx, y]], false); cy = y; }
      else if (L === 'C' || L === 'S') {
        let x1, y1; if (L === 'C') { x1 = ox2 + readNum(); y1 = oy2 + readNum(); } else if (prev === 'C' || prev === 'S') { x1 = 2 * cx - c2x; y1 = 2 * cy - c2y; } else { x1 = cx; y1 = cy; }
        const x2 = ox2 + readNum(), y2 = oy2 + readNum(), x = ox2 + readNum(), y = oy2 + readNum();
        add(L, bezier([cx, cy], [x1, y1], [x2, y2], [x, y]), true); c2x = x2; c2y = y2; cx = x; cy = y;
      } else if (L === 'Q' || L === 'T') {
        let x1, y1; if (L === 'Q') { x1 = ox2 + readNum(); y1 = oy2 + readNum(); } else if (prev === 'Q' || prev === 'T') { x1 = 2 * cx - q2x; y1 = 2 * cy - q2y; } else { x1 = cx; y1 = cy; }
        const x = ox2 + readNum(), y = oy2 + readNum();
        add(L, bezier([cx, cy], [cx + (2 / 3) * (x1 - cx), cy + (2 / 3) * (y1 - cy)], [x + (2 / 3) * (x1 - x), y + (2 / 3) * (y1 - y)], [x, y]), true); q2x = x1; q2y = y1; cx = x; cy = y;
      } else if (L === 'A') {
        const rx = readNum(), ry = readNum(), phi = readNum(), fa = readFlag(), fs = readFlag(), x = ox2 + readNum(), y = oy2 + readNum();
        if (Math.hypot(x - cx, y - cy) > 1e-9) add('A', arcPoints(cx, cy, rx, ry, phi, fa, fs, x, y, 24), !!(rx && ry));
        cx = x; cy = y;
      } else throw new Error('unknown path command: ' + cmd);
      prev = L;
    } while (moreNums());
  }
  return segs;
}
function readShapes(text) {
  const t = text.replace(/<!--[\s\S]*?-->/g, (m) => ' '.repeat(m.length)).replace(/<!\[CDATA\[[\s\S]*?\]\]>/g, (m) => ' '.repeat(m.length));
  const re = /<(\/?)([A-Za-z][\w:.-]*)((?:\s+[^\s=>\/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?)*)\s*(\/?)>/g;
  const NOT_DRAWN = new Set(['defs', 'clipPath', 'mask', 'symbol', 'pattern', 'marker', 'linearGradient', 'radialGradient', 'filter', 'metadata', 'style', 'script', 'title', 'desc']);
  const SHAPES = ['path', 'rect', 'circle', 'ellipse', 'polygon', 'polyline', 'line'];
  const stack = [{ name: '#', m: [1, 0, 0, 1, 0, 0], hidden: false }];
  const counts = {}; let contourCount = 0; const edges = []; const pathErrors = []; const notes = new Set(); let hasTitle = false;
  let r;
  while ((r = re.exec(t))) {
    const [, closing, tagName, attrStr, selfClosing] = r;
    if (closing) { if (stack.length > 1) stack.pop(); continue; }
    const a = readAttrs(attrStr); const parent = stack[stack.length - 1];
    const m = mul(parent.m, parseTransform(a.transform)); const hidden = parent.hidden || NOT_DRAWN.has(tagName) || a.display === 'none' || /display\s*:\s*none/.test(a.style || '');
    if (tagName === 'title') hasTitle = true;
    if (!hidden) {
      if (tagName === 'text' || tagName === 'tspan') notes.add('text');
      if (tagName === 'image') notes.add('image');
      if (tagName === 'use') notes.add('use');
      if (tagName === 'foreignObject') notes.add('foreign');
      if (SHAPES.includes(tagName)) {
        counts[tagName] = (counts[tagName] || 0) + 1;
        const shapeName = a.id ? `${tagName}#${a.id}` : `${tagName} no. ${counts[tagName]}`;
        const hasStroke = (a.stroke && a.stroke !== 'none') || /stroke\s*:\s*(?!none)/.test(a.style || '');
        if (hasStroke) notes.add('stroke');
        let segs = [];
        try {
          if (tagName === 'path') { segs = splitPath(a.d || ''); contourCount += new Set(segs.map((x) => x.sub)).size; }
          else if (tagName === 'rect' && !(+a.rx > 0 || +a.ry > 0)) {
            const x = +a.x || 0, y = +a.y || 0, w = +a.width || 0, h = +a.height || 0;
            const p = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]; segs = p.map((q, k) => ({ cmd: 'rect edge', pts: [q, p[(k + 1) % 4]], curved: false, sub: 0 })); contourCount++;
          } else if (tagName === 'polygon' || tagName === 'polyline') {
            const v = (a.points || '').trim().split(/[\s,]+/).map(Number); const p = []; for (let k = 0; k + 1 < v.length; k += 2) p.push([v[k], v[k + 1]]);
            const closed = tagName === 'polygon'; for (let k = 0; k < p.length - (closed ? 0 : 1); k++) segs.push({ cmd: tagName + ' edge', pts: [p[k], p[(k + 1) % p.length]], curved: false, sub: 0 }); contourCount++;
          } else if (tagName === 'line') { segs = [{ cmd: 'line', pts: [[+a.x1 || 0, +a.y1 || 0], [+a.x2 || 0, +a.y2 || 0]], curved: false, sub: 0 }]; contourCount++; }
          else contourCount++;
        } catch (e) { pathErrors.push(`${shapeName}: ${e.message}`); }
        for (const sg of segs) {
          const p = sg.pts.map((q) => applyM(m, q)); let len = 0; for (let k = 1; k < p.length; k++) len += Math.hypot(p[k][0] - p[k - 1][0], p[k][1] - p[k - 1][1]);
          edges.push({ shape: shapeName, cmd: sg.cmd, from: p[0], to: p[p.length - 1], len, curved: sg.curved });
        }
      }
    }
    if (!selfClosing) stack.push({ name: tagName, m, hidden });
  }
  return { counts, contourCount, edges, pathErrors, notes, hasTitle };
}

/* ------------------------------------------------------------------ Chrome */
const scriptDir = path.dirname(fileURLToPath(import.meta.url));
function findChrome() {
  const home = process.env.HOME || '';
  const candidates = [process.env.CHROME_PATH,
    process.env.LOCALAPPDATA && path.join(process.env.LOCALAPPDATA, 'Google/Chrome/Application/chrome.exe'),
    'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    home && path.join(home, 'Applications/Google Chrome.app/Contents/MacOS/Google Chrome'),
    '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/snap/bin/chromium'];
  return candidates.find((p) => p && fs.existsSync(p));
}
let profileDir = null, browser = null;
function cleanup() {
  try { browser?.process()?.kill(); } catch { /* already closed */ }
  if (profileDir) { try { fs.rmSync(profileDir, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 }); } catch { /* retried on exit */ } }
}
process.on('exit', cleanup);
for (const s of ['SIGINT', 'SIGTERM', 'SIGHUP']) process.on(s, () => process.exit(130));

async function openPage() {
  const require = createRequire(import.meta.url);
  let puppeteer;
  try { puppeteer = process.env.CHECK_LOGO_PUPPETEER ? require(process.env.CHECK_LOGO_PUPPETEER) : require('puppeteer-core'); }
  catch { fail('could not load puppeteer-core. Run "npm install puppeteer-core" in ' + scriptDir + ', or set CHECK_LOGO_PUPPETEER to an installed puppeteer-core folder'); }
  const chrome = findChrome(); if (!chrome) fail('no Chrome, Chromium or Edge found (set CHROME_PATH)');
  profileDir = fs.mkdtempSync(path.join(os.tmpdir(), 'check-logo-chrome-'));
  browser = await puppeteer.launch({
    executablePath: chrome, headless: true, userDataDir: profileDir,
    args: ['--no-first-run', '--no-default-browser-check', '--disable-extensions', '--disable-sync', '--disable-background-networking', '--disable-component-update', '--disable-default-apps'],
  });
  const page = await browser.newPage();
  await page.setRequestInterception(true);
  page.on('request', (rq) => { const u = rq.url(); if (u.startsWith('data:') || u === 'about:blank') rq.continue(); else rq.abort(); });
  await page.setContent('<!doctype html><html><head><meta charset="utf-8"></head><body></body></html>');
  await page.evaluate(pageLibrary);
  return page;
}
async function closePage() { try { await browser?.close(); } catch { /* ignore */ } browser = null; cleanup(); profileDir = null; }
function writePng(dataUrl, fileName) { const p = path.join(outDir, fileName); fs.writeFileSync(p, Buffer.from(dataUrl.split(',')[1], 'base64')); return p; }

/* ------------------------------------------------------------------ code that runs inside the page (Chrome): render, measure, draw */
function pageLibrary() {
  const KL = (window.KL = {});
  KL.img = (src) => new Promise((ok, err) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => err(new Error('Chrome could not open this file as an image (corrupt file, or invalid SVG syntax)')); i.src = src; });
  KL.draw = (img, w, h, bg, smooth = true) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
    g.imageSmoothingEnabled = smooth; g.imageSmoothingQuality = 'high'; if (bg) { g.fillStyle = bg; g.fillRect(0, 0, w, h); }
    g.drawImage(img, 0, 0, w, h); return c;
  };
  KL.pixels = (c) => c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
  KL.bgKind = (data, w, h) => {
    const g = [[1, 1], [w - 2, 1], [1, h - 2], [w - 2, h - 2]].map(([x, y]) => { const o = (y * w + x) * 4; return [data[o], data[o + 1], data[o + 2], data[o + 3]]; });
    if (g.some((p) => p[3] < 200)) return { kind: 'alpha' };
    const avg = [0, 1, 2].map((k) => g.reduce((s, p) => s + p[k], 0) / 4);
    return { kind: 'color', rgb: avg, uniform: !g.some((p) => Math.hypot(p[0] - avg[0], p[1] - avg[1], p[2] - avg[2]) > 40) };
  };
  KL.ink = (data, w, h, bg) => {
    const m = new Uint8Array(w * h);
    if (bg.kind === 'alpha') { for (let i = 0; i < w * h; i++) m[i] = data[i * 4 + 3] >= 128 ? 1 : 0; }
    else {
      const [r, g, b] = bg.rgb; let far = 0; const dist = new Float32Array(w * h);
      for (let i = 0; i < w * h; i++) { const o = i * 4; dist[i] = data[o + 3] < 128 ? 0 : Math.hypot(data[o] - r, data[o + 1] - g, data[o + 2] - b); if (dist[i] > far) far = dist[i]; }
      const limit = Math.max(40, 0.4 * far); for (let i = 0; i < w * h; i++) m[i] = dist[i] > limit ? 1 : 0;
    }
    for (let x = 0; x < w; x++) { m[x] = 0; m[(h - 1) * w + x] = 0; } for (let y = 0; y < h; y++) { m[y * w] = 0; m[y * w + w - 1] = 0; }
    return m;
  };
  KL.bbox = (m, w, h) => {
    let x0 = w, y0 = h, x1 = -1, y1 = -1;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (m[y * w + x]) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    return x1 < 0 ? null : [x0, y0, x1 + 1, y1 + 1];
  };
  // exact Euclidean distance transform (separable), optionally with the index of the nearest target pixel
  KL.edt = (target, w, h, wantIndex) => {
    const INF = 1e20, n = Math.max(w, h), f = new Float64Array(n), dd = new Float64Array(n), v = new Int32Array(n), z = new Float64Array(n + 1), ar = new Int32Array(n);
    const D = new Float64Array(w * h), AY = wantIndex ? new Int32Array(w * h) : null, N = wantIndex ? new Int32Array(w * h) : null;
    const pass = (len) => {
      let k = 0; v[0] = 0; z[0] = -INF; z[1] = INF;
      for (let q = 1; q < len; q++) {
        let s = (f[q] + q * q - (f[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k]);
        while (s <= z[k]) { k--; s = (f[q] + q * q - (f[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k]); }
        k++; v[k] = q; z[k] = s; z[k + 1] = INF;
      }
      k = 0; for (let q = 0; q < len; q++) { while (z[k + 1] < q) k++; const p = v[k]; dd[q] = (q - p) * (q - p) + f[p]; ar[q] = p; }
    };
    for (let x = 0; x < w; x++) { for (let y = 0; y < h; y++) f[y] = target[y * w + x] ? 0 : INF; pass(h); for (let y = 0; y < h; y++) { D[y * w + x] = dd[y]; if (AY) AY[y * w + x] = ar[y]; } }
    for (let y = 0; y < h; y++) { for (let x = 0; x < w; x++) f[x] = D[y * w + x]; pass(w); for (let x = 0; x < w; x++) { D[y * w + x] = dd[x]; if (N) N[y * w + x] = AY[y * w + ar[x]] * w + ar[x]; } }
    const d = new Float32Array(w * h); for (let i = 0; i < w * h; i++) d[i] = Math.sqrt(D[i]);
    return { d, N };
  };
  KL.label = (m, w, h, diag) => {
    const lab = new Int32Array(w * h).fill(-1), st = new Int32Array(w * h), list = [];
    const nb = diag ? [-1, 1, -w, w, -w - 1, -w + 1, w - 1, w + 1] : [-1, 1, -w, w];
    for (let p0 = 0; p0 < w * h; p0++) {
      if (!m[p0] || lab[p0] >= 0) continue;
      const id = list.length; let top = 0, area = 0, edge = false, sx = 0, sy = 0; st[top++] = p0; lab[p0] = id;
      while (top) {
        const p = st[--top], x = p % w, y = (p / w) | 0; area++; sx += x; sy += y;
        if (x === 0 || y === 0 || x === w - 1 || y === h - 1) { edge = true; continue; }
        for (const o of nb) { const q = p + o; if (m[q] && lab[q] < 0) { lab[q] = id; st[top++] = q; } }
      }
      list.push({ area, edge, cx: sx / area, cy: sy / area });
    }
    return { lab, list };
  };
  // ridge (medial axis) of a region: flat stretches are an even stroke or gap; pinch points ("necks") count too; corner branches are dropped
  KL.ridge = (d, w, h, dMin, dMax) => {
    const R = new Uint8Array(w * h);
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
      const p = y * w + x, v = d[p]; if (!(v >= dMin && v <= dMax)) continue;
      const pairs = [[p - 1, p + 1], [p - w, p + w], [p - w - 1, p + w + 1], [p - w + 1, p + w - 1]];
      for (const [a, b] of pairs) { const da = d[a], db = d[b]; if (v >= da && v >= db && (v > da || v > db)) { R[p] = 1; break; } }
    }
    const out = [];
    for (let y = 2; y < h - 2; y++) for (let x = 2; x < w - 2; x++) {
      const p = y * w + x; if (!R[p]) continue; const v = d[p]; const slope = [], vec = []; let lowest = true;
      for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
        if (!dx && !dy) continue; const q = p + dy * w + dx; if (!R[q]) continue;
        slope.push(Math.abs(d[q] - v) / Math.hypot(dx, dy)); vec.push([dx, dy]); if (d[q] < v - 0.05) lowest = false;
      }
      if (slope.length < 2) continue; slope.sort((a, b) => a - b); const med = slope[slope.length >> 1];
      let neck = false;
      if (med >= 0.3 && lowest) for (let i = 0; i < vec.length && !neck; i++) for (let j = i + 1; j < vec.length; j++) { const [a, b] = [vec[i], vec[j]]; if (a[0] * b[0] + a[1] * b[1] < -0.5 * Math.hypot(...a) * Math.hypot(...b)) { neck = true; break; } }
      if (med < 0.3 || neck) out.push(x, y, 2 * v - 0.5);
    }
    return out;
  };
  KL.frameOfImage = async (url, w, h) => {
    const c = KL.draw(await KL.img(url), w, h); const data = KL.pixels(c); const bg = KL.bgKind(data, w, h);
    if (bg.kind === 'color' && !bg.uniform) bg.kind = 'alpha';
    return { bg, bbox: KL.bbox(KL.ink(data, w, h, bg), w, h) };
  };
  KL.measure = async (url, w, h, bg, gapMaxPx) => {
    const c = KL.draw(await KL.img(url), w, h); KL.canvasMeasure = c; const m = KL.ink(KL.pixels(c), w, h, bg);
    const ink = KL.label(m, w, h, true); const bgMask = new Uint8Array(w * h); for (let i = 0; i < w * h; i++) bgMask[i] = m[i] ? 0 : 1;
    const holes = KL.label(bgMask, w, h, false);
    const stroke = KL.ridge(KL.edt(bgMask, w, h, false).d, w, h, 1.5, Infinity);
    const E = KL.edt(m, w, h, true); const gap = KL.ridge(E.d, w, h, 1.5, (gapMaxPx + 0.5) / 2);
    const pairs = new Map();
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const p = y * w + x; if (m[p]) continue;
      for (const q of [x + 1 < w ? p + 1 : -1, y + 1 < h ? p + w : -1]) {
        if (q < 0 || m[q]) continue; const a = ink.lab[E.N[p]], b = ink.lab[E.N[q]]; if (a === b || a < 0 || b < 0) continue;
        const np = E.N[p], nq = E.N[q], g = Math.hypot((np % w) - (nq % w), ((np / w) | 0) - ((nq / w) | 0)) - 1;
        const k = a < b ? a + ',' + b : b + ',' + a; const cur = pairs.get(k);
        if (!cur || g < cur.g) pairs.set(k, { a: Math.min(a, b), b: Math.max(a, b), g, x: ((np % w) + (nq % w)) / 2, y: (((np / w) | 0) + ((nq / w) | 0)) / 2 });
      }
    }
    return { bbox: KL.bbox(m, w, h), ink: ink.list, holes: holes.list.filter((x) => !x.edge), stroke: Array.from(stroke), gap: Array.from(gap), pairs: [...pairs.values()] };
  };
  KL.mark = (marks, paper) => {
    const c0 = KL.canvasMeasure, c = document.createElement('canvas'); c.width = c0.width; c.height = c0.height; const g = c.getContext('2d');
    g.fillStyle = paper; g.fillRect(0, 0, c.width, c.height); g.drawImage(c0, 0, 0);
    const fs = Math.max(14, Math.round(c.width / 90)); g.font = `bold ${fs}px Segoe UI, Arial, sans-serif`; g.lineWidth = Math.max(2, fs / 6);
    for (const d of marks) { g.strokeStyle = d.color; g.beginPath(); g.arc(d.x, d.y, d.r, 0, 2 * Math.PI); g.stroke(); g.fillStyle = d.color; g.fillText(String(d.no), d.x + d.r * 0.75, d.y - d.r * 0.75); }
    return c.toDataURL('image/png');
  };
  KL.compare = async (svgUrl, origUrl, w, h, k, svgBg, limitPercent) => {
    const [si, oi] = await Promise.all([KL.img(svgUrl), KL.img(origUrl)]);
    const cs = KL.draw(si, w, h), co = KL.draw(oi, w, h); const ds = KL.pixels(cs), dOrig = KL.pixels(co);
    const ms = KL.ink(ds, w, h, svgBg); const bgO = KL.bgKind(dOrig, w, h); const mo = KL.ink(dOrig, w, h, bgO);
    const bO = KL.bbox(mo, w, h), bS = KL.bbox(ms, w, h); if (!bO || !bS) return { error: !bO ? 'no logo found in the original image' : 'no ink found in the SVG' };
    const L = Math.max(bO[2] - bO[0], bO[3] - bO[1]) / k;
    const outline = (m) => { const e = new Uint8Array(w * h); for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const p = y * w + x; if (m[p] && (!m[p - 1] || !m[p + 1] || !m[p - w] || !m[p + w])) e[p] = 1; } return e; };
    const eS = outline(ms), eO = outline(mo); const DS = KL.edt(eS, w, h, false).d, DO = KL.edt(eO, w, h, false).d;
    const origToSvg = [], svgToOrig = [], big = []; const bigLimit = (limitPercent / 100) * L;
    for (let p = 0; p < w * h; p++) {
      if (eO[p]) { const v = DS[p] / k; origToSvg.push(v); if (v > bigLimit) big.push(p % w, (p / w) | 0, v); }
      if (eS[p]) { const v = DO[p] / k; svgToOrig.push(v); if (v > bigLimit) big.push(p % w, (p / w) | 0, v); }
    }
    // overlay image
    const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.globalAlpha = 0.5; g.drawImage(co, 0, 0); g.globalAlpha = 1;
    const layer = g.createImageData(w, h);
    for (let p = 0; p < w * h; p++) { const o = p * 4; if (eS[p]) { layer.data[o] = 255; layer.data[o + 1] = 0; layer.data[o + 2] = 128; layer.data[o + 3] = 255; } else if (ms[p]) { layer.data[o] = 0; layer.data[o + 1] = 180; layer.data[o + 2] = 220; layer.data[o + 3] = 90; } }
    const c2 = document.createElement('canvas'); c2.width = w; c2.height = h; c2.getContext('2d').putImageData(layer, 0, 0); g.drawImage(c2, 0, 0);
    KL.canvasMeasure = c;
    return { L, bgO, origToSvg, svgToOrig, big, bO };
  };
  KL.shot = async (url, w, h, bg) => KL.draw(await KL.img(url), w, h, bg).toDataURL('image/png');
  KL.contrast = async (url, w, h) => {
    const data = KL.pixels(KL.draw(await KL.img(url), w, h)); const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
    let n = 0, poorWhite = 0, poorBlack = 0;
    for (let i = 0; i < w * h; i++) { const o = i * 4; if (data[o + 3] < 128) continue; n++; const Y = 0.2126 * lin(data[o]) + 0.7152 * lin(data[o + 1]) + 0.0722 * lin(data[o + 2]); if (1.05 / (Y + 0.05) < 3) poorWhite++; if ((Y + 0.05) / 0.05 < 3) poorBlack++; }
    return { n, white: n ? poorWhite / n : 0, black: n ? poorBlack / n : 0 };
  };
  KL.sheet = async (rows) => {
    const pad = 16, fs = 18;
    const cols = rows[0].items.length; const cellW = rows[0].items.map((x) => Math.max(x.w, 128) + pad);
    const W = cellW.reduce((s, v) => s + v, pad), rowH = Math.max(...rows[0].items.map((x) => x.h)) + 128 + fs * 2 + pad * 2;
    const c = document.createElement('canvas'); c.width = W; c.height = rowH * rows.length; const g = c.getContext('2d');
    g.fillStyle = '#e9e9e9'; g.fillRect(0, 0, c.width, c.height); g.font = `${fs - 4}px Segoe UI, Arial, sans-serif`;
    for (let r = 0; r < rows.length; r++) {
      let x = pad; const y0 = r * rowH + pad;
      for (let k = 0; k < cols; k++) {
        const it = rows[r].items[k]; const img = await KL.img(it.url);
        g.fillStyle = '#333'; g.fillText(it.label, x, y0 + fs - 4);
        g.drawImage(img, x, y0 + fs, it.w, it.h);
        const zoom = Math.min(128 / it.w, 128 / it.h); if (zoom > 1) { g.imageSmoothingEnabled = false; g.drawImage(img, x, y0 + fs + it.h + 8, it.w * zoom, it.h * zoom); g.imageSmoothingEnabled = true; g.fillStyle = '#666'; g.fillText(`zoom ${Math.round(zoom)}x`, x, y0 + fs + it.h + 8 + it.h * zoom + fs - 2); }
        x += cellW[k];
      }
    }
    return c.toDataURL('image/png');
  };
}

/* ------------------------------------------------------------------ number helpers */
const median = (a) => { if (!a.length) return NaN; const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; };
const quantile = (s, q) => s[Math.min(s.length - 1, Math.max(0, Math.floor(q * (s.length - 1))))];
function binSmallest(pts, cell) { // flat [x,y,t,...]; bin by cell, keep the smallest t per cell; drop cells with fewer than 3 points
  const m = new Map();
  for (let i = 0; i < pts.length; i += 3) { const k = Math.floor(pts[i] / cell) + ',' + Math.floor(pts[i + 1] / cell); const e = m.get(k) || { n: 0, t: Infinity, x: 0, y: 0 }; e.n++; if (pts[i + 2] < e.t) { e.t = pts[i + 2]; e.x = pts[i]; e.y = pts[i + 1]; } m.set(k, e); }
  return [...m.values()].filter((e) => e.n >= 3).sort((a, b) => a.t - b.t);
}
function binLargest(pts, cell) { const m = new Map(); for (let i = 0; i < pts.length; i += 3) { const k = Math.floor(pts[i] / cell) + ',' + Math.floor(pts[i + 1] / cell); const e = m.get(k) || { n: 0, t: -1, x: 0, y: 0 }; e.n++; if (pts[i + 2] > e.t) { e.t = pts[i + 2]; e.x = pts[i]; e.y = pts[i + 1]; } m.set(k, e); } return [...m.values()].sort((a, b) => b.t - a.t); }

/* ------------------------------------------------------------------ analysis shared by measure and render */
async function analyze(page) {
  // pass 1: render the whole SVG frame at 1000 px to find the background and the ink's bounding box
  const [vx, vy, vw, vh] = root.vb; const s1 = 1000 / Math.max(vw, vh);
  const w1 = Math.max(8, Math.round(vw * s1)), h1 = Math.max(8, Math.round(vh * s1));
  const p1 = await page.evaluate((u, w, h) => KL.frameOfImage(u, w, h), svgUrl(root.vb, w1, h1), w1, h1);
  if (!p1.bbox) return null;
  const bb = [vx + p1.bbox[0] / s1, vy + p1.bbox[1] / s1, vx + p1.bbox[2] / s1, vy + p1.bbox[3] / s1];
  // pass 2: render the padded bounding box at high resolution
  const margin = Math.max(bb[2] - bb[0], bb[3] - bb[1]) * 0.05 + 2 / s1;
  const box = [bb[0] - margin, bb[1] - margin, bb[2] - bb[0] + 2 * margin, bb[3] - bb[1] + 2 * margin];
  const scale = resolution / Math.max(box[2], box[3]); const w = Math.round(box[2] * scale), h = Math.round(box[3] * scale);
  const Lpx0 = Math.max(bb[2] - bb[0], bb[3] - bb[1]) * scale;
  const r = await page.evaluate((u, w2, h2, n, k) => KL.measure(u, w2, h2, n, k), svgUrl(box, w, h), w, h, p1.bg, (T.gapMaxPercent / 100) * Lpx0);
  const toUnits = (x, y) => [box[0] + x / scale, box[1] + y / scale];
  // exact bounding box from pass 2 (high resolution)
  if (r.bbox) bb.splice(0, 4, box[0] + r.bbox[0] / scale, box[1] + r.bbox[1] / scale, box[0] + r.bbox[2] / scale, box[1] + r.bbox[3] / scale);
  const L = Math.max(bb[2] - bb[0], bb[3] - bb[1]);
  const cell = Math.max(4, Math.round(0.03 * Lpx0));
  const strokeBins = binSmallest(r.stroke, cell), gapBins = binSmallest(r.gap, cell);
  // "common" = median per cell (one vote per cell) so one very long gap or stroke does not outvote the short ones
  const strokeCommon = median(strokeBins.map((e) => e.t / scale)), gapCommon = median(gapBins.map((e) => e.t / scale));
  const gapP90 = gapBins.length ? quantile(gapBins.map((e) => e.t / scale).sort((x, y) => x - y), 0.9) : NaN;
  const speck = (T.specklePercent / 100) * Lpx0;
  return { box, scale, w, h, L, bb, bg: p1.bg, toUnits, cell, r, strokeCommon, gapCommon, gapP90, strokeBins, gapBins, specks: r.ink.filter((m) => m.area < speck * speck), tinyHoles: r.holes.filter((m) => m.area < speck * speck), Lpx0 };
}

/* ------------------------------------------------------------------ command: measure */
async function runMeasure() {
  const shapes = readShapes(svgText);
  const page = await openPage();
  const a = await analyze(page);
  if (!a) { await closePage(); console.log('The SVG renders empty (no ink at all).\nREVIEW: empty SVG'); return 1; }
  const review = []; const marks = []; let markNo = 0;
  const addMark = (x, y, color) => { markNo++; marks.push({ x, y, r: Math.max(12, a.cell * 0.8), color, no: markNo }); return markNo; };
  const { L, toUnits, scale } = a; const du = (px) => px / scale;
  console.log(`LOGO CHECK (measure): ${path.resolve(svgFile)}`);
  console.log('Units: SVG coordinate units (equal to original-image pixels if the redraw uses the image\'s coordinates). % = percent of the logo\'s long side.');
  console.log(`Rendered by Chrome at ${resolution} px for the long side of the measuring frame (1 rendered pixel = ${num(1 / scale, 3)} units); stroke and gap values are accurate to about +/-${num(1 / scale, 2)} units.`);
  console.log('');
  console.log(`SVG frame (viewBox): ${root.vb.map((v) => num(v, 2)).join(' ')}${root.hasViewBox ? '' : ' (no viewBox, taken from width/height)'}`);
  console.log(`Ink bounding box: x ${num(a.bb[0])} to ${num(a.bb[2])}, y ${num(a.bb[1])} to ${num(a.bb[3])} (width ${num(a.bb[2] - a.bb[0])}, height ${num(a.bb[3] - a.bb[1])}); long side ${num(L)}`);
  const countStr = Object.entries(shapes.counts).map(([k, v]) => `${v} ${k}`).join(', ') || 'no shapes';
  console.log(`Shapes in the file: ${countStr}; ${shapes.contourCount} contours (every M command in a path starts a contour)`);
  console.log(`In the render: ${a.r.ink.length} separate ink blobs, ${a.r.holes.length} holes (enclosed empty areas)`);
  console.log(`Background when rendered: ${a.bg.kind === 'alpha' ? 'transparent' : 'a colored background ' + a.bg.rgb.map((v) => Math.round(v)).join(',') + ' (the tool counts anything unlike the background as ink)'}`);
  console.log('');

  // stroke
  if (a.strokeBins.length) {
    const m = a.strokeBins[0], [X, Y] = toUnits(m.x, m.y);
    console.log(`Stroke: thinnest ${num(du(m.t))} (${pct((du(m.t) / L) * 100)}) at ${at(X, Y)}; common stroke (median) ${num(a.strokeCommon)}`);
    for (const e of a.strokeBins.filter((e) => du(e.t) < T.thinStrokeVsCommon * a.strokeCommon).slice(0, 6)) {
      const [x, y] = toUnits(e.x, e.y); review.push({ group: 'thin stroke', text: `Unusually thin stroke ${num(du(e.t))} < ${num(T.thinStrokeVsCommon, 2)} x common stroke ${num(a.strokeCommon)} at ${at(x, y)} [mark ${addMark(e.x, e.y, '#e00000')} on the image]` });
    }
  } else console.log('Stroke: could not be measured (no stroke section thicker than 3 rendered pixels).');
  // gap
  if (a.gapBins.length) { // one vote per cell of the logo (a long gap does not outvote short ones)
    const m = a.gapBins[0], [X, Y] = toUnits(m.x, m.y), gmin = du(m.t);
    const cellGaps = a.gapBins.map((e) => du(e.t)).sort((x, y) => x - y); const p90 = quantile(cellGaps, 0.9);
    console.log(`Gap: narrowest ${num(gmin)} (${pct((gmin / L) * 100)}) at ${at(X, Y)}; common gap (median per cell) ${num(a.gapCommon)}; wide-gap value (p90) ${num(p90)}`);
    console.log(`     (gap = empty space with two parallel sides, narrower than ${T.gapMaxPercent}% of the long side: inside letters, between letters, between lines, holes)`);
    if (p90 / gmin > T.gapEvenRatio) {
      const picked = []; for (const e of a.gapBins) { if (du(e.t) * T.gapEvenRatio >= p90) break; if (picked.every((c) => Math.hypot(c.x - e.x, c.y - e.y) > 3 * a.cell)) picked.push(e); if (picked.length >= 6) break; }
      const list = picked.map((e) => { const [x, y] = toUnits(e.x, e.y); return `${num(du(e.t))} at ${at(x, y)} [mark ${addMark(e.x, e.y, '#0050ff')}]`; });
      review.push({ group: 'uneven gap', text: `Uneven gap: narrowest ${num(gmin)}, wide-gap value ${num(p90)} (${num((p90 / gmin - 1) * 100, 0)}% apart, limit ${num((T.gapEvenRatio - 1) * 100, 0)}%). Narrow spots: ${list.join('; ')}` });
    }
    if (a.strokeBins.length && du(a.strokeBins[0].t) < a.gapCommon) {
      const e = a.strokeBins[0], [x, y] = toUnits(e.x, e.y);
      review.push({ group: 'stroke thinner than gap', text: `Stroke thinner than the gap: stroke ${num(du(e.t))} < common gap ${num(a.gapCommon)} at ${at(x, y)} [mark ${addMark(e.x, e.y, '#e00000')}]` });
    }
  } else console.log(`Gap: no gap narrower than ${T.gapMaxPercent}% of the long side.`);
  // near-touching
  const touchLimit = Math.max((T.touchPercent / 100) * L, Number.isFinite(a.gapP90) ? T.touchVsGap * a.gapP90 : 0);
  const pairs = a.r.pairs.map((c) => ({ ...c, gU: du(c.g) })).sort((x, y) => x.gU - y.gU);
  if (pairs.length) { const c = pairs[0], [x, y] = toUnits(c.x, c.y); console.log(`Closest pair of blobs: ${num(c.gU)} apart at ${at(x, y)} (near-touch limit ${num(touchLimit)})`); }
  for (const c of pairs.filter((c) => c.gU < touchLimit).slice(0, 6)) { const [x, y] = toUnits(c.x, c.y); review.push({ group: 'near-touch', text: `Two blobs almost touch: ${num(c.gU)} apart < limit ${num(touchLimit)} at ${at(x, y)} [mark ${addMark(c.x, c.y, '#ff8a00')}]` }); }
  for (const v of a.specks.slice(0, 6)) { const [x, y] = toUnits(v.cx, v.cy); review.push({ group: 'speck', text: `Very small loose ink blob (speck) at ${at(x, y)}, about ${num(du(Math.sqrt(v.area)))} wide [mark ${addMark(v.cx, v.cy, '#ff8a00')}]` }); }
  for (const v of a.tinyHoles.slice(0, 6)) { const [x, y] = toUnits(v.cx, v.cy); review.push({ group: 'tiny hole', text: `Tiny hole inside the ink at ${at(x, y)} (often two overlapping shapes under an even-odd fill) [mark ${addMark(v.cx, v.cy, '#ff8a00')}]` }); }

  // path edges
  const shortLimit = Math.max(Number.isFinite(a.strokeCommon) ? T.shortEdgeVsStroke * a.strokeCommon : 0, (T.shortEdgeMinPercent / 100) * L);
  const edges = shapes.edges; const straight = edges.filter((c) => !c.curved);
  console.log('');
  if (edges.length) {
    const sorted = [...edges].sort((x, y) => x.len - y.len);
    console.log(`Edges in paths and shapes: ${edges.length} segments (${straight.length} straight, ${edges.length - straight.length} curved); shortest ${num(sorted[0].len, 2)}; very-short-edge limit ${num(shortLimit, 2)} (1/3 of the common stroke, at least ${num(T.shortEdgeMinPercent, 1)}% of the long side)`);
    if (Number.isFinite(a.gapCommon)) { const shorterThanGap = edges.filter((c) => c.len >= shortLimit && c.len < a.gapCommon).length; if (shorterThanGap) console.log(`  Note: ${shorterThanGap} segments are shorter than the common gap (${num(a.gapCommon)}) but above the limit; leave them if they are intentional chamfers.`); }
    const shortList = sorted.filter((c) => c.len < shortLimit);
    for (const c of shortList.slice(0, 10)) {
      const mx = (c.from[0] + c.to[0]) / 2, my = (c.from[1] + c.to[1]) / 2;
      const no = addMark((mx - a.box[0]) * scale, (my - a.box[1]) * scale, '#9b00d9');
      review.push({ group: 'short edge', text: `Very short edge ${num(c.len, 2)}${c.len < 1e-6 ? ' (length 0: two coincident points)' : ''} in ${c.shape}, command ${c.cmd}${c.curved ? ' (curved)' : ''}, from ${at(...c.from)} to ${at(...c.to)} [mark ${no}]` });
    }
    if (shortList.length > 10) review.push({ group: 'short edge', text: `... and ${shortList.length - 10} more very short edges` });
    const off = [];
    for (const c of straight) {
      if (c.len < shortLimit * 2) continue; let g = (Math.atan2(c.to[1] - c.from[1], c.to[0] - c.from[0]) * 180) / Math.PI; g = ((g % 180) + 180) % 180;
      for (const ref of [0, 45, 90, 135, 180]) { const d = Math.abs(g - ref); if (d > T.angleOffFrom && d < T.angleOffTo) off.push({ c, g, ref: ref % 180, d }); }
    }
    for (const l of off.slice(0, 8)) { const mx = (l.c.from[0] + l.c.to[0]) / 2, my = (l.c.from[1] + l.c.to[1]) / 2; review.push({ group: 'off-angle', text: `Edge almost at ${l.ref} deg but off by ${num(l.d, 2)} deg (angle ${num(l.g, 2)} deg) in ${l.c.shape}, from ${at(...l.c.from)} to ${at(...l.c.to)} [mark ${addMark((mx - a.box[0]) * scale, (my - a.box[1]) * scale, '#9b00d9')}]` }); }
    if (off.length > 8) review.push({ group: 'off-angle', text: `... and ${off.length - 8} more off-angle edges` });
  } else console.log('Edges: the file has no path, rect, polygon or line to read edges from.');
  for (const l of shapes.pathErrors) review.push({ group: 'broken path', text: `Could not read the whole path: ${l}` });
  // notes about the file
  if (shapes.notes.has('text')) review.push({ group: 'live text', text: 'The file still contains live text (<text>): machines without the font will show it wrongly; convert text to outlines.' });
  if (shapes.notes.has('image')) review.push({ group: 'embedded image', text: 'The file embeds a raster image (<image>): a clean vector logo has none.' });
  const fileNotes = [];
  if (shapes.notes.has('use')) fileNotes.push('has <use> (reused shapes): the tool does not read edges of reused shapes, it only measures the render');
  if (shapes.notes.has('stroke')) fileNotes.push('has shapes drawn with stroke (outline strokes): scaling can change proportions; convert to shapes (Outline Stroke) before delivery');
  if (!shapes.hasTitle) fileNotes.push('no <title>');
  if (root.vb.some((v) => Math.abs(v - Math.round(v)) > 1e-6)) fileNotes.push('viewBox is not made of whole numbers');
  if (fileNotes.length) console.log('File notes: ' + fileNotes.join('; ') + '.');

  const imageOut = writePng(await page.evaluate((d, n) => KL.mark(d, n), marks, '#f4f4f4'), `${baseName}-measure.png`);
  await closePage();
  console.log('');
  console.log('Thresholds: thin stroke < 0.75 x common stroke; uneven gap when the wide-gap value (p90) is more than 15% above the narrowest gap; stroke thinner than the common gap;');
  console.log('            near-touch < 0.5% of the long side or < 0.75 x gap; specks and tiny holes < a square of 1% of the long side; very short edge < 1/3 of the stroke; off-angle 0.15 to 2 degrees around 0, 45, 90, 135.');
  console.log(`Marked image: ${imageOut}`);
  return conclude(review, 'The tool only measures; still open the image and check it by eye (even gaps, identity kept, legible when small).');
}

/* ------------------------------------------------------------------ command: compare */
async function runCompare() {
  const ext = path.extname(imageFile).toLowerCase(); const mime = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp' }[ext];
  if (!mime) fail('the original image must be PNG, JPG or WebP');
  const origUrl = `data:${mime};base64,` + fs.readFileSync(imageFile).toString('base64');
  const page = await openPage();
  const size = await page.evaluate(async (u) => { const i = await KL.img(u); return [i.naturalWidth, i.naturalHeight]; }, origUrl);
  const [W, H] = size; const review = [];
  const ratioImg = W / H, ratioSvg = root.vb[2] / root.vb[3];
  console.log(`LOGO CHECK (compare): ${path.resolve(svgFile)}\n  against original: ${path.resolve(imageFile)} (${W} x ${H} pixels)`);
  console.log('Method: render the SVG over the whole original frame (SVG frame = image frame), take both outlines, measure the two-way outline distance. Units: original-image pixels.');
  if (Math.abs(ratioImg / ratioSvg - 1) > T.frameRatioDrift) review.push({ group: 'frame aspect mismatch', text: `SVG frame (${num(root.vb[2])} x ${num(root.vb[3])}) has a different aspect ratio than the original (${W} x ${H}): the redraw does not follow the image's coordinates, so the deviation numbers are unreliable.` });
  const k = Math.max(1, Math.min(4, Math.ceil(2000 / Math.max(W, H)))); const w = W * k, h = H * k;
  const p1 = await page.evaluate((u, a, b) => KL.frameOfImage(u, a, b), svgUrl(root.vb, Math.round(w / 2), Math.round(h / 2)), Math.round(w / 2), Math.round(h / 2));
  const r = await page.evaluate((s, a, ww, hh, kk, n, p) => KL.compare(s, a, ww, hh, kk, n, p), svgUrl(root.vb, w, h), origUrl, w, h, k, p1.bg, T.offsetMaxPercent);
  if (r.error) { await closePage(); console.log('REVIEW: ' + r.error); return 1; }
  const all = [...r.origToSvg, ...r.svgToOrig].sort((a, b) => a - b);
  const med = quantile(all, 0.5), p95 = quantile(all, 0.95), maxDev = all[all.length - 1];
  const L = r.L, ph = (v) => pct((v / L) * 100);
  const medA = median(r.origToSvg), medS = median(r.svgToOrig);
  console.log(`Original background: ${r.bgO.kind === 'alpha' ? 'transparent' : 'color ' + r.bgO.rgb.map((v) => Math.round(v)).join(',')}; long side of the logo in the original ${num(L)} pixels; rendered at ${k}x to measure below one pixel.`);
  console.log('');
  console.log(`Outline deviation (both directions combined): median ${num(med, 2)} (${ph(med)}), 95% of points under ${num(p95, 2)} (${ph(p95)}), max ${num(maxDev, 2)} (${ph(maxDev)})`);
  console.log(`  original to redraw: median ${num(medA, 2)}, max ${num(r.origToSvg.reduce((m, v) => (v > m ? v : m), 0), 2)}; redraw to original: median ${num(medS, 2)}, max ${num(r.svgToOrig.reduce((m, v) => (v > m ? v : m), 0), 2)}`);
  console.log(`Limits: median under ${pct(T.offsetMedianPercent)} of the long side (${num((T.offsetMedianPercent / 100) * L, 2)} px), max under ${pct(T.offsetMaxPercent)} (${num((T.offsetMaxPercent / 100) * L, 2)} px).`);
  if ((med / L) * 100 > T.offsetMedianPercent) review.push({ group: 'median deviation', text: `Median deviation ${ph(med)} > ${pct(T.offsetMedianPercent)}: the redraw is off everywhere; re-check the system (height, stroke, origin).` });
  const marks = [];
  if ((maxDev / L) * 100 > T.offsetMaxPercent) {
    const cellSz = Math.max(6, Math.round(0.03 * L * k)); const spots = [];
    for (const c of binLargest(r.big, cellSz)) { if (spots.every((d) => Math.hypot(d.x - c.x, d.y - c.y) > 4 * cellSz)) spots.push(c); if (spots.length >= 8) break; }
    spots.forEach((c, i) => { marks.push({ x: c.x, y: c.y, r: Math.max(12, 0.025 * L * k), color: '#e00000', no: i + 1 }); });
    review.push({ group: 'large deviation', text: `Max deviation ${ph(maxDev)} > ${pct(T.offsetMaxPercent)}. Large-deviation spots (each must be a named decision, otherwise fix it):\n` + spots.map((c, i) => `     ${i + 1}. ${at(c.x / k, c.y / k)} off by ${num(c.t, 1)} px (${ph(c.t)})`).join('\n') });
  }
  const imageOut = writePng(await page.evaluate((d, n) => KL.mark(d, n), marks, '#ffffff'), `${baseName}-compare.png`);
  await closePage();
  console.log(`Overlay image: ${imageOut} (original faded, redraw in cyan with pink outline, red circles at large deviations)`);
  return conclude(review, 'Passing numbers are not enough: still zoom into the overlay letter by letter and tip by tip; sharp tips in the original are always rounded off.');
}

/* ------------------------------------------------------------------ command: render */
async function runRender() {
  const bgChoice = opt('bg'); if (bgChoice && !['white', 'black'].includes(bgChoice)) fail('--bg accepts white or black');
  const bgs = bgChoice ? [bgChoice] : ['white', 'black'];
  const sizes = (opt('sizes') ?? '16,32,64,128,512').split(',').map((v) => Math.round(Number(v.trim())));
  if (!sizes.length || sizes.some((v) => !(v >= 8 && v <= 4096))) fail('--sizes is a comma-separated list of numbers from 8 to 4096');
  const page = await openPage();
  const a = await analyze(page);
  if (!a) { await closePage(); console.log('REVIEW: the SVG renders empty'); return 1; }
  const Lvb = Math.max(root.vb[2], root.vb[3]); const review = [];
  const gapMin = a.gapBins.length ? a.gapBins[0].t / a.scale : null, strokeMin = a.strokeBins.length ? a.strokeBins[0].t / a.scale : null;
  console.log(`LOGO CHECK (render): ${path.resolve(svgFile)}`);
  console.log(`Size = long side of the SVG frame (${num(Lvb)} units) in pixels. Backgrounds: ${bgs.map((n) => (n === 'white' ? 'white #FFFFFF' : 'black #000000')).join(', ')}.`);
  console.log(`Narrowest gap ${gapMin ? num(gapMin) : 'none'}, thinnest stroke ${strokeMin ? num(strokeMin) : 'not measurable'} (SVG units, measured as in the measure command).`);
  const smallest = Math.max(gapMin ? Lvb / gapMin : 0, strokeMin ? Lvb / strokeMin : 0) * T.minSizePx;
  if (smallest) console.log(`Smallest size at which gaps and strokes stay at least ${T.minSizePx} pixel wide: about ${Math.ceil(smallest)} px (calculated, not judged by eye; open the sheet to confirm).`);
  console.log('');
  const files = []; const rows = [];
  for (const n of bgs) {
    const items = [];
    for (const c of sizes) {
      const s = c / Lvb, w = Math.max(1, Math.round(root.vb[2] * s)), h = Math.max(1, Math.round(root.vb[3] * s));
      const url = await page.evaluate((u, a2, b, m) => KL.shot(u, a2, b, m), svgUrl(root.vb, w, h), w, h, n === 'white' ? '#ffffff' : '#000000');
      const p = writePng(url, `${baseName}-${c}px-${n}.png`); files.push(p); items.push({ url, w, h, label: `${c} px, ${n} background` });
    }
    rows.push({ items });
  }
  for (const c of sizes) {
    const s = c / Lvb; const problems = [];
    if (gapMin && gapMin * s < T.minSizePx) problems.push(`narrowest gap falls to ${num(gapMin * s, 2)} pixel (will fill in)`);
    if (strokeMin && strokeMin * s < T.minSizePx) problems.push(`thinnest stroke falls to ${num(strokeMin * s, 2)} pixel (blurs or disappears)`);
    console.log(`  ${String(c).padStart(4)} px: ${problems.length ? problems.join('; ') : `gap ${gapMin ? num(gapMin * s, 2) : '-'}, stroke ${strokeMin ? num(strokeMin * s, 2) : '-'} pixels, fine`}`);
    if (problems.length) review.push({ group: 'size too small', text: `At ${c} px: ${problems.join('; ')}. Below about ${Math.ceil(smallest)} px use a simpler version (symbol only, favicon version) if the user approves it.` });
  }
  const cw = Math.round(root.vb[2] * (512 / Lvb)), ch = Math.round(root.vb[3] * (512 / Lvb));
  const cr = await page.evaluate((u, a2, b) => KL.contrast(u, a2, b), svgUrl(root.vb, cw, ch), cw, ch);
  for (const n of bgs) {
    const poor = n === 'white' ? cr.white : cr.black;
    console.log(`Contrast on ${n} background: ${num(poor * 100, 0)}% of the ink is below ${T.contrast}:1`);
    if (poor > T.contrastShareLimit) review.push({ group: 'contrast', text: `On a ${n} background ${num(poor * 100, 0)}% of the ink has contrast below ${T.contrast}:1: hard to see; for this background use ${n === 'black' ? 'the reversed (white-on-dark) version' : 'a dark or single-color version'}.` });
  }
  const sheet = writePng(await page.evaluate((r2) => KL.sheet(r2), rows), `${baseName}-sheet.png`);
  await closePage();
  console.log('');
  console.log(`Wrote ${files.length} images: ${path.join(outDir, baseName + '-<size>px-<bg>.png')}`);
  console.log(`Combined sheet: ${sheet} (each size at 1:1; small sizes also get a zoomed copy so single pixels are visible)`);
  return conclude(review, 'Pixel counts are only a necessary condition; open the combined sheet and look before settling on a minimum size.');
}

/* ------------------------------------------------------------------ conclusion */
function conclude(review, reminder) {
  console.log('');
  if (review.length) {
    console.log('Items to review:');
    review.forEach((c, i) => console.log(`  ${i + 1}. ${c.text}`));
    console.log(`(${reminder})`);
    const counts = {}; for (const c of review) counts[c.group] = (counts[c.group] || 0) + 1;
    console.log('\nREVIEW: ' + Object.entries(counts).map(([k, v]) => `${k} (${v})`).join(', '));
    return 1;
  }
  console.log(`(${reminder})`);
  console.log('\nPASS: nothing to review under the thresholds.');
  return 0;
}

let code = 2;
try { code = command === 'measure' ? await runMeasure() : command === 'compare' ? await runCompare() : await runRender(); }
catch (e) { console.error('ERROR while running: ' + (e && e.message ? e.message : e)); code = 2; }
finally { await closePage(); }
process.exit(code);
