// 建置時把頁面內容寫進 dist/index.html，不執行 JavaScript 的爬蟲也讀得到。
// 直接用 esbuild 打包，不受 Cloudflare 部署時自動加入的 Vite 外掛影響。
import {readFileSync, writeFileSync, rmSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import {build} from 'esbuild';

const out = resolve('.prerender.mjs');
await build({
  entryPoints: ['src/entry-server.tsx'],
  outfile: out,
  bundle: true,
  platform: 'node',
  format: 'esm',
  packages: 'external',
  jsx: 'automatic',
});

const file = 'dist/index.html';
const html = readFileSync(file, 'utf8');
const marker = '<div id="root"></div>';
if (!html.includes(marker)) throw new Error('找不到 #root，預先渲染失敗');
const {render} = await import(pathToFileURL(out).href);
writeFileSync(file, html.replace(marker, () => `<div id="root">${render()}</div>`));
rmSync(out);
