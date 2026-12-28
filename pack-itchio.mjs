import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import JSZip from 'jszip';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(__dirname, 'dist');
const outZip = path.join(__dirname, 'IvanMYTools_itchio_web.zip');

if (!fs.existsSync(distDir)) {
  console.error('No existe la carpeta dist/. Ejecuta "npm run build" primero.');
  process.exit(1);
}

const zip = new JSZip();

function addFolder(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      addFolder(full);
    } else if (entry.isFile()) {
      const rel = path.relative(distDir, full).split(path.sep).join('/');
      zip.file(rel, fs.readFileSync(full));
    }
  }
}

addFolder(distDir);

const buffer = await zip.generateAsync({
  type: 'nodebuffer',
  compression: 'DEFLATE',
  compressionOptions: { level: 9 }
});

fs.writeFileSync(outZip, buffer);
console.log(`Empaquetado listo: ${outZip} (${(buffer.length / 1024).toFixed(1)} KB)`);
