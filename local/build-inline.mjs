// 把 local/index.html 组装成单文件：内联 CSS / JS / 字体 / 主视觉 / 图标
// 用 node 做字符串拼接，避开 PowerShell 5.1 在大字符串上的替换异常
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const outHtml = path.join(root, 'Backframe.html');

let html = fs.readFileSync(path.join(here, 'index.html'), 'utf8');

const CSS = [
  ['styles.css', 'styles.css'],
  ['theme.css', 'theme.css'],
  ['assets/fonts/fonts-inline.css', 'assets/fonts/fonts-inline.css'],
  ['local.css', 'local.css'],
  ['polish.css', 'polish.css'],
  ['theme-light.css', 'theme-light.css'],
];

const JS = [
  ['assets/devices-inline.js', 'assets/devices-inline.js'],
  ['assets/thumbs-inline.js', 'assets/thumbs-inline.js'],
  ['assets/brands-inline.js', 'assets/brands-inline.js'],
  ['pay-config.js', 'pay-config.js'],
  ['assets/vendor/mp4-muxer.js', 'assets/vendor/mp4-muxer.js'],
  ['assets/vendor/libheif-bundle.js', 'assets/vendor/libheif-bundle.js'],
  ['assets/vendor/h264-mp4-encoder.web.js', 'assets/vendor/h264-mp4-encoder.web.js'],
  ['panel-ux.js', 'panel-ux.js'],
  ['app.js', 'app.js'],
  ['assets/vendor/gsap.min.js', 'assets/vendor/gsap.min.js'],
  ['assets/vendor/ScrollTrigger.min.js', 'assets/vendor/ScrollTrigger.min.js'],
  ['motion.js', 'motion.js'],
];

for (const [href, file] of CSS) {
  const tag = `<link rel="stylesheet" href="${href}">`;
  const i = html.indexOf(tag);
  if (i < 0) throw new Error(`css link not found: ${href}`);
  const css = fs.readFileSync(path.join(here, file), 'utf8');
  if (css.includes('</style')) throw new Error(`css contains </style: ${file}`);
  html = html.slice(0, i) + `<style>\r\n${css}\r\n</style>` + html.slice(i + tag.length);
}

for (const [src, file] of JS) {
  const tag = `<script src="${src}" defer></script>`;
  const i = html.indexOf(tag);
  if (i < 0) throw new Error(`script tag not found: ${tag}`);
  let js = fs.readFileSync(path.join(here, file), 'utf8');
  js = js.split('</script').join('<\\/script').split('<!--').join('<\\!--');
  html = html.slice(0, i) + `<script>\r\n${js}\r\n</script>` + html.slice(i + tag.length);
}

const heroB64 = fs.readFileSync(path.join(here, 'assets/hero.webp')).toString('base64');
if (!html.includes('__HERO_URL__')) throw new Error('hero css placeholder not found');
html = html.split('__HERO_URL__').join('data:image/webp;base64,' + heroB64);

const markB64 = fs.readFileSync(path.join(here, 'assets/brand-mark.svg')).toString('base64');
if (!html.includes('__FAVICON_URL__')) throw new Error('favicon placeholder not found');
html = html.split('__FAVICON_URL__').join('data:image/svg+xml;base64,' + markB64);

// 去掉只在联网时有意义的社交分享标签
html = html.replace(/^\s*<meta property="og:[^>]*>\r?\n/gm, '');

// 残留检查：不得再引用任何外部资源
const ext = [...html.matchAll(/(?:src|href)="(?!data:|#|mailto:)([^"]+)"/g)].map((m) => m[1]);
const uniq = [...new Set(ext)].sort();
if (uniq.length) throw new Error('external references remain: ' + uniq.join(', '));

fs.writeFileSync(outHtml, html, { encoding: 'utf8' });
console.log('single html: ' + (fs.statSync(outHtml).size / 1048576).toFixed(2) + ' MB');