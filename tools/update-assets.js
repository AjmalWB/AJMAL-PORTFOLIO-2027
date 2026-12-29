#!/usr/bin/env node
/* update-assets.js — scans your folders, OPTIMISES everything (so the site is small enough for GitHub) and writes js/assets-manifest.js.
   Images  -> WebP (max width from sources.json) in assets/images/{photos,posters,creative}/   (needs `sharp`; otherwise copied as-is)
   Videos  -> first 5 seconds, 720px wide, no audio, H.264, in assets/ai-videos/            (needs `ffmpeg`; otherwise copied as-is)
   Usage: node tools/update-assets.js [--config path/to/sources.json]                                                                    */
const fs = require('fs'), path = require('path'), cp = require('child_process'), crypto = require('crypto');
const ROOT = path.resolve(__dirname, '..');
const ci = process.argv.indexOf('--config');
const cfg = JSON.parse(fs.readFileSync(ci > 0 ? process.argv[ci + 1] : path.join(__dirname, 'sources.json'), 'utf8'));
let sharp = null; try { sharp = require('sharp'); } catch (e) { console.log('! "sharp" not installed — images will be copied without compression (run: npm install).'); }
const hasBin = (b) => { try { cp.execFileSync(b, ['-version'], { stdio: 'ignore' }); return true; } catch (e) { return false; } };
const FFMPEG = hasBin('ffmpeg'), FFPROBE = hasBin('ffprobe');
if (!FFMPEG) console.log('! "ffmpeg" not found — videos will be copied untrimmed (install: winget install ffmpeg). The site still plays only 5 s.');

const IMG = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif', '.avif', '.bmp', '.tif', '.tiff']), VID = new Set(['.mp4', '.mov', '.m4v', '.webm', '.mkv', '.avi']);
const SKIP_DIRS = new Set(['node_modules', '.git', 'dist', 'projects', 'photos', 'posters', 'creative', '$recycle.bin', 'system volume information']);
const SKIP_PHOTO = /^(ajmal-portrait|og|favicon)\./i;
const slug = (s) => s.toLowerCase().replace(/\.[^.]+$/, '').normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48) || 'file';
const pretty = (f) => path.basename(f, path.extname(f)).replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim();
const rel = (p) => path.relative(ROOT, p).split(path.sep).join('/');
const abs = (p) => (path.isAbsolute(p) || /^[A-Za-z]:[\\/]/.test(p) ? p : path.join(ROOT, p));

function walk(dir, depth, top) {
  let out = [];
  let ents; try { ents = fs.readdirSync(dir, { withFileTypes: true }); } catch (e) { return out; }
  for (const e of ents) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (top || depth <= 0) continue;
      if (SKIP_DIRS.has(e.name.toLowerCase()) || p === ROOT || ROOT.startsWith(p + path.sep) || /^ajmal[_-]/i.test(e.name)) continue;
      out = out.concat(walk(p, depth - 1, false));
    } else out.push(p);
  }
  return out;
}
function files(list, exts, topOnly) {
  const seen = new Set(), res = [];
  for (const d of list) {
    const dir = abs(d); if (!fs.existsSync(dir)) { console.log('  (skip, not found) ' + d); continue; }
    for (const f of walk(dir, 3, topOnly)) { const ex = path.extname(f).toLowerCase(); if (exts.has(ex) && !seen.has(f)) { seen.add(f); res.push(f); } }
  }
  return res.sort();
}
const h4 = (s) => crypto.createHash('md5').update(s).digest('hex').slice(0, 4);
const fresh = (o, s) => fs.existsSync(o) && fs.statSync(o).mtimeMs >= fs.statSync(s).mtimeMs;

async function images(bucket, list, photos) {
  const outDir = path.join(ROOT, 'assets/images', bucket); fs.mkdirSync(outDir, { recursive: true });
  const res = [], inSrc = files(list, IMG, photos);
  for (const f of inSrc) {
    const b = path.basename(f); if (photos && SKIP_PHOTO.test(b)) continue;
    if (path.dirname(f) === outDir) continue; // already an output
    const name = slug(b) + '-' + h4(f);
    try {
      if (sharp) {
        const out = path.join(outDir, name + '.webp'), th = path.join(outDir, name + '-t.webp');
        const meta = await sharp(f).rotate().metadata();
        if (!fresh(out, f)) await sharp(f).rotate().resize({ width: cfg.imageMaxWidth || 1600, withoutEnlargement: true }).webp({ quality: 80 }).toFile(out);
        if (!fresh(th, f)) await sharp(f).rotate().resize({ width: 720, withoutEnlargement: true }).webp({ quality: 74 }).toFile(th);
        const w = meta.width, h = meta.height, sw = (meta.orientation || 1) > 4;
        res.push({ src: rel(out), thumb: rel(th), title: pretty(f), aspect: +((sw ? h / w : w / h).toFixed(3)) });
      } else {
        const out = path.join(outDir, name + path.extname(f).toLowerCase()); if (!fresh(out, f)) fs.copyFileSync(f, out);
        res.push({ src: rel(out), thumb: rel(out), title: pretty(f), aspect: 0.8 });
      }
    } catch (e) { console.log('  ! could not process ' + b + ': ' + e.message); }
  }
  console.log(`✓ ${bucket}: ${res.length} image(s)`); return res;
}

function videos(list) {
  const outDir = path.join(ROOT, 'assets/ai-videos'); fs.mkdirSync(outDir, { recursive: true });
  const res = [], secs = cfg.videoSeconds || 5, vw = cfg.videoWidth || 720, seen = new Set();
  for (const f of files(list, VID, false)) {
    const name = slug(path.basename(f)), out = path.join(outDir, name + '.mp4'), poster = path.join(outDir, name + '.jpg');
    if (seen.has(name)) continue; seen.add(name);
    const same = path.resolve(f) === path.resolve(out);
    try {
      if (FFMPEG) {
        let skip = false;
        if (same && FFPROBE) { try { const d = parseFloat(cp.execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString()); skip = d <= secs + 0.3; } catch (e) {} }
        if (!skip && !(!same && fresh(out, f))) {
          const tmp = same ? out + '.tmp.mp4' : out;
          cp.execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', f, '-t', String(secs), '-an', '-vf', `scale='min(${vw},iw)':-2`, '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '28', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', tmp]);
          if (same) fs.renameSync(tmp, out);
        }
        if (!fs.existsSync(poster) || !same && !fresh(poster, f)) cp.execFileSync('ffmpeg', ['-y', '-v', 'error', '-ss', '0.5', '-i', out, '-frames:v', '1', '-q:v', '5', poster]);
      } else if (!same) fs.copyFileSync(f, out);
      res.push({ src: rel(out), poster: fs.existsSync(poster) ? rel(poster) : '', title: pretty(f) });
    } catch (e) { console.log('  ! could not process ' + path.basename(f) + ': ' + (e.stderr ? e.stderr.toString().slice(0, 200) : e.message)); }
  }
  console.log(`✓ ai videos: ${res.length} clip(s)`); return res;
}

(async () => {
  const m = { photos: await images('photos', cfg.photos || [], true), posters: await images('posters', cfg.posters || [], false), creative: await images('creative', cfg.creative || [], false), aiVideos: videos(cfg.aiVideos || []) };
  fs.writeFileSync(path.join(ROOT, 'js/assets-manifest.js'), '/* assets-manifest.js — AUTO-GENERATED by tools/update-assets.js (UPDATE-ASSETS.bat). Do not edit by hand. */\nwindow.ASSETS = ' + JSON.stringify(m, null, 1) + ';\n');
  console.log('\nDone. js/assets-manifest.js written. Open index.html (or reload the page).');
})();
