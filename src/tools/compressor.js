import JSZip from 'jszip';
import UPNG from 'upng-js';
import { PDFDocument, PDFName, PDFNumber, PDFRawStream, decodePDFRawStream } from 'pdf-lib';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

const compTranslations = {
  es: {
    'comp-title': 'Comprimir',
    'comp-subtitle': 'Reduce el peso de tus archivos.',
    'comp-sec-file': 'Archivo',
    'comp-formats-btn': 'Formatos admitidos',
    'comp-formats-title': 'Formatos admitidos',
    'comp-fmt-list-note': 'Excluye .zip, .rar y .7z',
    'comp-drop-title': 'Subir archivo(s) o arrastrar aquí',
    'comp-clear': 'Cambiar',
    'comp-level-label': 'Ajustes',
    'comp-lvl-low': 'Baja',
    'comp-lvl-low-desc': 'Más calidad',
    'comp-lvl-med': 'Media',
    'comp-lvl-med-desc': 'Equilibrado',
    'comp-lvl-high': 'Alta',
    'comp-lvl-high-desc': 'Menor peso',
    'comp-btn-run': 'Comprimir',
    'comp-btn-zip': 'Empaquetar en .zip',
    'comp-btn-running': 'Procesando...',
    'comp-btn-preview': 'Vista previa',
    'comp-badge-summary': 'RESULTADO',
    'comp-type-idle': 'ARCHIVO',
    'comp-no-file': 'Ningún archivo seleccionado',
    'comp-status-idle': 'Esperando archivo',
    'comp-status-ready': 'Listo para procesar',
    'comp-stat-orig': 'Original',
    'comp-stat-new': 'Final',
    'comp-stat-save': 'Ahorro',
    'comp-btn-download': 'Descargar',
    'comp-modal-comp': 'Comprimido',
    'comp-modal-orig': 'Original',
    'comp-hint-idle': 'Selecciona o arrastra un archivo para comenzar.',
    'comp-hint-pdf': 'Reducirá el peso del PDF conservando su legibilidad.',
    'comp-hint-office': 'Optimizará las imágenes internas del documento.',
    'comp-hint-images': 'Reducirá peso y resolución manteniendo su formato original.',
    'comp-hint-zip': 'Se empaquetará en un archivo .zip.',
    'comp-hint-zip-compressed': 'Este formato ya viene comprimido; se guardará en .zip.',
    'comp-err-archive': 'No se admiten archivos ya comprimidos (.zip, .rar, .7z).',
    'status-analyzing': 'Analizando archivo...',
    'status-found-imgs': 'Encontradas {n} imágenes...',
    'status-compressing-img': 'Optimizando {i} de {n}...',
    'status-optimizing-pdf': 'Optimizando objetos del PDF...',
    'status-compressing-page': 'Comprimiendo página {i} de {n}...',
    'status-rendering-preview': 'Generando vista previa...',
    'status-packing': 'Empaquetando archivo...',
    'status-done': 'Listo para revisar o descargar',
    'note-already-compressed': 'Formato ya comprimido internamente; el ahorro en .zip es mínimo.',
    'note-no-savings': 'Ya estaba optimizado; se mantuvo la versión más liviana.',
    'page-label': 'Pág.'
  },
  en: {
    'comp-title': 'Compress',
    'comp-subtitle': 'Reduce file size.',
    'comp-sec-file': 'File',
    'comp-formats-btn': 'Supported formats',
    'comp-formats-title': 'Supported formats',
    'comp-fmt-list-note': 'Excludes .zip, .rar, .7z',
    'comp-drop-title': 'Upload file(s) or drag here',
    'comp-clear': 'Change',
    'comp-level-label': 'Settings',
    'comp-lvl-low': 'Low',
    'comp-lvl-low-desc': 'Best quality',
    'comp-lvl-med': 'Medium',
    'comp-lvl-med-desc': 'Balanced',
    'comp-lvl-high': 'High',
    'comp-lvl-high-desc': 'Smallest',
    'comp-btn-run': 'Compress',
    'comp-btn-zip': 'Pack into .zip',
    'comp-btn-running': 'Processing...',
    'comp-btn-preview': 'Preview',
    'comp-badge-summary': 'RESULT',
    'comp-type-idle': 'FILE',
    'comp-no-file': 'No file selected',
    'comp-status-idle': 'Waiting for file',
    'comp-status-ready': 'Ready to process',
    'comp-stat-orig': 'Original',
    'comp-stat-new': 'Final',
    'comp-stat-save': 'Saved',
    'comp-btn-download': 'Download',
    'comp-modal-comp': 'Compressed',
    'comp-modal-orig': 'Original',
    'comp-hint-idle': 'Select or drag a file to start.',
    'comp-hint-pdf': 'Reduces PDF file size while keeping pages readable.',
    'comp-hint-office': 'Optimizes embedded images inside your document.',
    'comp-hint-images': 'Reduces file size while preserving its original format.',
    'comp-hint-zip': 'Packages your file(s) into a .zip archive.',
    'comp-hint-zip-compressed': 'This format is already compressed; it will be packed into .zip.',
    'comp-err-archive': 'Already-compressed archives (.zip, .rar, .7z) are not accepted.',
    'status-analyzing': 'Analyzing file...',
    'status-found-imgs': 'Found {n} images...',
    'status-compressing-img': 'Optimizing {i} of {n}...',
    'status-optimizing-pdf': 'Optimizing PDF objects...',
    'status-compressing-page': 'Compressing page {i} of {n}...',
    'status-rendering-preview': 'Preparing preview...',
    'status-packing': 'Packaging file...',
    'status-done': 'Ready to preview or download',
    'note-already-compressed': 'Format already internally compressed; zipping saves little space.',
    'note-no-savings': 'Already optimized; smallest version preserved.',
    'page-label': 'Page'
  }
};

function formatSize(bytes) {
  if (bytes === 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  let val = bytes;
  let idx = 0;
  while (val >= 1024 && idx < units.length - 1) {
    val /= 1024;
    idx++;
  }
  return `${val.toFixed(2)} ${units[idx]}`;
}

function getMimeFromExt(ext) {
  const e = ext.toLowerCase();
  if (e === 'jpg' || e === 'jpeg') return 'image/jpeg';
  if (e === 'png') return 'image/png';
  if (e === 'webp') return 'image/webp';
  if (e === 'svg') return 'image/svg+xml';
  return 'image/png';
}

function loadImageFromBlob(blob) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(url);
      reject(err);
    };
    img.src = url;
  });
}

async function compressImageBuffer(arrayBuffer, ext, qualityRatio, maxResolution) {
  if (ext.toLowerCase() === 'svg') {
    const rawText = new TextDecoder('utf-8').decode(arrayBuffer);
    const cleaned = rawText
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<metadata[\s\S]*?<\/metadata>/gi, '')
      .replace(/>\s+</g, '><')
      .replace(/\s{2,}/g, ' ')
      .trim();
    const outBytes = new TextEncoder().encode(cleaned).buffer;
    const best = outBytes.byteLength < arrayBuffer.byteLength ? outBytes : arrayBuffer;
    return { buffer: best, ext: 'svg', width: 0, height: 0 };
  }

  const outMime = getMimeFromExt(ext);
  const srcBlob = new Blob([arrayBuffer], { type: outMime });
  const img = await loadImageFromBlob(srcBlob);

  let targetW = img.naturalWidth || img.width;
  let targetH = img.naturalHeight || img.height;

  if (Math.max(targetW, targetH) > maxResolution) {
    const ratio = maxResolution / Math.max(targetW, targetH);
    targetW = Math.max(1, Math.round(targetW * ratio));
    targetH = Math.max(1, Math.round(targetH * ratio));
  }

  const canvas = document.createElement('canvas');
  canvas.width = targetW;
  canvas.height = targetH;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  if (outMime === 'image/jpeg') {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, targetW, targetH);
  }

  ctx.drawImage(img, 0, 0, targetW, targetH);

  let bestBuf = arrayBuffer;

  if (outMime === 'image/png') {
    // True lossy/indexed PNG compression via UPNG while keeping .png + alpha
    const cnum = qualityRatio >= 0.82 ? 256 : qualityRatio >= 0.70 ? 160 : 64;
    try {
      const imgData = ctx.getImageData(0, 0, targetW, targetH);
      const rgbaSlice = imgData.data.buffer.slice(
        imgData.data.byteOffset,
        imgData.data.byteOffset + imgData.data.byteLength
      );
      const upngBuf = UPNG.encode([rgbaSlice], targetW, targetH, cnum);
      if (upngBuf && upngBuf.byteLength < bestBuf.byteLength) {
        bestBuf = upngBuf;
      }
    } catch {
      // Fallback below if quantization fails
    }

    const losslessBlob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
    if (losslessBlob) {
      const losslessBuf = await losslessBlob.arrayBuffer();
      if (losslessBuf.byteLength < bestBuf.byteLength) {
        bestBuf = losslessBuf;
      }
    }
  } else {
    const compressedBlob = await new Promise((resolve) => canvas.toBlob(resolve, outMime, qualityRatio));
    if (compressedBlob) {
      const compressedBuf = await compressedBlob.arrayBuffer();
      if (compressedBuf.byteLength < bestBuf.byteLength) {
        bestBuf = compressedBuf;
      }
    }
  }

  return { buffer: bestBuf, ext, width: targetW, height: targetH };
}

async function rawPixelsToJpeg(rawPixels, w, h, channels, maxRes, quality) {
  let targetW = w;
  let targetH = h;
  if (Math.max(w, h) > maxRes) {
    const r = maxRes / Math.max(w, h);
    targetW = Math.max(1, Math.round(w * r));
    targetH = Math.max(1, Math.round(h * r));
  }

  const srcCanvas = document.createElement('canvas');
  srcCanvas.width = w;
  srcCanvas.height = h;
  const srcCtx = srcCanvas.getContext('2d');
  const imgData = srcCtx.createImageData(w, h);
  const dst = imgData.data;

  if (channels === 3) {
    for (let s = 0, d = 0; s < rawPixels.length; s += 3, d += 4) {
      dst[d] = rawPixels[s];
      dst[d + 1] = rawPixels[s + 1];
      dst[d + 2] = rawPixels[s + 2];
      dst[d + 3] = 255;
    }
  } else if (channels === 1) {
    for (let s = 0, d = 0; s < rawPixels.length; s++, d += 4) {
      const v = rawPixels[s];
      dst[d] = v;
      dst[d + 1] = v;
      dst[d + 2] = v;
      dst[d + 3] = 255;
    }
  } else {
    return null;
  }

  srcCtx.putImageData(imgData, 0, 0);

  let outCanvas = srcCanvas;
  if (targetW !== w || targetH !== h) {
    outCanvas = document.createElement('canvas');
    outCanvas.width = targetW;
    outCanvas.height = targetH;
    const outCtx = outCanvas.getContext('2d');
    outCtx.imageSmoothingEnabled = true;
    outCtx.imageSmoothingQuality = 'high';
    outCtx.drawImage(srcCanvas, 0, 0, targetW, targetH);
  }

  const blob = await new Promise((resolve) => outCanvas.toBlob(resolve, 'image/jpeg', quality));
  if (!blob) return null;
  return { buffer: await blob.arrayBuffer(), width: targetW, height: targetH };
}

function getSafeColorChannels(pdfDoc, dict) {
  const cs = dict.lookup(PDFName.of('ColorSpace'));
  if (!cs) return 3;
  if (cs === PDFName.of('DeviceRGB')) return 3;
  if (cs === PDFName.of('DeviceGray')) return 1;
  if (cs.array && cs.array.length >= 2) {
    const csType = cs.lookup(0);
    if (csType === PDFName.of('ICCBased')) {
      const iccStream = cs.lookup(1);
      const n = iccStream?.dict?.lookupMaybe?.(PDFName.of('N'), PDFNumber)?.asNumber?.();
      if (n === 3 || n === 1) return n;
    }
  }
  return null;
}

function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

export function initCompressor(getLang) {
  const dropzone = document.getElementById('comp-dropzone');
  const dropTitle = document.getElementById('comp-drop-title');
  const fileInput = document.getElementById('comp-file-input');
  const fileCornerBadge = document.getElementById('comp-file-corner-badge');
  const actionFeedback = document.getElementById('comp-action-feedback');
  const clearBtn = document.getElementById('comp-clear-btn');

  const detectedTypeEl = document.getElementById('comp-detected-type');
  const fileNameEl = document.getElementById('comp-file-name');

  const levelWrap = document.getElementById('comp-level-wrap');
  const levelRadios = document.getElementsByName('comp-level');
  const runBtn = document.getElementById('comp-run-btn');
  const runBtnSpan = runBtn?.querySelector('span');
  const statusText = document.getElementById('comp-status-text');
  const progressPct = document.getElementById('comp-progress-pct');
  const progressFill = document.getElementById('comp-progress-fill');

  const statOrigVal = document.getElementById('comp-stat-orig-val');
  const statNewVal = document.getElementById('comp-stat-new-val');
  const statSaveVal = document.getElementById('comp-stat-save-val');
  const noteEl = document.getElementById('comp-note');
  const previewBtn = document.getElementById('comp-preview-btn');
  const downloadAgainBtn = document.getElementById('comp-download-again');

  const formatsBtn = document.getElementById('comp-formats-btn');
  const formatsPopover = document.getElementById('comp-formats-popover');
  const formatsClose = document.getElementById('comp-formats-close');

  const previewModal = document.getElementById('comp-preview-modal');
  const modalTitle = document.getElementById('comp-modal-title');
  const modalStats = document.getElementById('comp-modal-stats');
  const modalImg = document.getElementById('comp-modal-img');
  const modalClose = document.getElementById('comp-modal-close');
  const modalNav = document.getElementById('comp-modal-nav');
  const modalPrev = document.getElementById('comp-modal-prev');
  const modalNext = document.getElementById('comp-modal-next');
  const modalCounter = document.getElementById('comp-modal-counter');
  const modalDownload = document.getElementById('comp-modal-download');
  const modalViewRadios = document.getElementsByName('comp-modal-view');

  let selectedFiles = [];
  let mode = null; // 'pdf' | 'office' | 'images' | 'zip'
  let lastResultBlob = null;
  let lastResultFilename = '';
  let previewItems = []; // [{ name, origUrl, compUrl, origSize, compSize }]
  let previewIdx = 0;

  function clearPreviewItems() {
    previewItems.forEach((item) => {
      if (item.origUrl) URL.revokeObjectURL(item.origUrl);
      if (item.compUrl) URL.revokeObjectURL(item.compUrl);
    });
    previewItems = [];
    previewIdx = 0;
    if (previewBtn) {
      previewBtn.disabled = true;
      previewBtn.classList.remove('is-ready');
    }
    previewModal?.classList.add('hidden-el');
  }

  function renderPreviewModalItem() {
    const item = previewItems[previewIdx];
    if (!item) return;
    const viewMode = document.querySelector('input[name="comp-modal-view"]:checked')?.value || 'compressed';
    modalImg.src = viewMode === 'original' ? item.origUrl : item.compUrl;
    modalTitle.textContent = item.name;
    const savedPct = item.origSize > 0 ? Math.max(0, ((item.origSize - item.compSize) / item.origSize) * 100) : 0;
    modalStats.textContent = `${formatSize(item.origSize)} → ${formatSize(item.compSize)} (-${savedPct.toFixed(0)}%)`;

    const multi = previewItems.length > 1;
    modalNav?.classList.toggle('hidden-el', !multi);
    if (multi && modalCounter) {
      modalCounter.textContent = `${previewIdx + 1} / ${previewItems.length}`;
    }
  }

  function t(key, vars = {}) {
    const lang = getLang();
    let str = compTranslations[lang]?.[key] || compTranslations.es[key] || key;
    for (const [k, v] of Object.entries(vars)) {
      str = str.replace(`{${k}}`, v);
    }
    return str;
  }

  function setProgress(pct, msg) {
    const clamped = Math.max(0, Math.min(100, Math.round(pct)));
    progressFill.style.width = `${clamped}%`;
    progressPct.textContent = `${clamped}%`;
    if (msg) statusText.textContent = msg;
  }

  function getLevelValue() {
    return document.querySelector('input[name="comp-level"]:checked')?.value || 'media';
  }

  function getLevelConfig() {
    const val = getLevelValue();
    if (val === 'baja') {
      return {
        level: 'baja',
        quality: 0.85,
        maxResolution: 3840,
        pdfImgQuality: 0.84,
        pdfImgMaxRes: 2200,
        pdfScale: 1.75,
        pdfPageQuality: 0.82,
        pdfTargetRatio: 0.85
      };
    }
    if (val === 'alta') {
      return {
        level: 'alta',
        quality: 0.60,
        maxResolution: 1280,
        pdfImgQuality: 0.42,
        pdfImgMaxRes: 1050,
        pdfScale: 1.05,
        pdfPageQuality: 0.44,
        pdfTargetRatio: 0.50
      };
    }
    return {
      level: 'media',
      quality: 0.75,
      maxResolution: 1920,
      pdfImgQuality: 0.65,
      pdfImgMaxRes: 1500,
      pdfScale: 1.35,
      pdfPageQuality: 0.64,
      pdfTargetRatio: 0.70
    };
  }

  function detectMode(files) {
    const exts = files.map((f) => f.name.split('.').pop().toLowerCase());
    if (exts.every((ext) => ext === 'pdf')) return 'pdf';
    if (files.length === 1 && ['pptx', 'docx', 'xlsx', 'odp', 'odt', 'ods'].includes(exts[0])) {
      return 'office';
    }
    if (exts.every((ext) => ['jpg', 'jpeg', 'png', 'webp', 'svg'].includes(ext))) return 'images';
    return 'zip';
  }

  function getModeHint() {
    if (mode === 'pdf') return t('comp-hint-pdf');
    if (mode === 'office') return t('comp-hint-office');
    if (mode === 'images') return t('comp-hint-images');
    if (mode === 'zip') {
      const hasAlready = selectedFiles.some((f) => /\.(mp4|mov|mkv|mp3|aac)$/i.test(f.name));
      return hasAlready ? t('comp-hint-zip-compressed') : t('comp-hint-zip');
    }
    return t('comp-hint-idle');
  }

  function setRunBtnLabel(text) {
    if (runBtnSpan) runBtnSpan.textContent = text;
    else runBtn.textContent = text;
  }

  function handleFiles(fileList) {
    const files = Array.from(fileList || []);
    if (!files.length) return;

    const blockedArchive = files.some((f) => /\.(zip|rar|7z|tar|gz|bz2|xz)$/i.test(f.name));
    if (blockedArchive) {
      clearSelection();
      if (actionFeedback) {
        actionFeedback.textContent = t('comp-err-archive');
        actionFeedback.classList.add('is-error');
      }
      return;
    }

    actionFeedback?.classList.remove('is-error');
    clearPreviewItems();
    selectedFiles = files;
    mode = detectMode(files);
    const totalBytes = files.reduce((acc, f) => acc + f.size, 0);
    const sizeTxt = formatSize(totalBytes);

    let badgeLabel = '';
    let displayName = '';
    if (files.length === 1) {
      const ext = files[0].name.split('.').pop().toUpperCase();
      badgeLabel = ext || 'FILE';
      displayName = files[0].name;
    } else {
      badgeLabel = mode === 'images' ? `${files.length} IMG` : mode === 'pdf' ? `${files.length} PDF` : `${files.length} FILES`;
      displayName = `${files[0].name} (+${files.length - 1})`;
    }

    detectedTypeEl.textContent = badgeLabel;
    detectedTypeEl.classList.add('is-loaded');
    fileNameEl.textContent = displayName;
    dropzone.classList.add('has-file');
    dropTitle.textContent = displayName;
    fileCornerBadge.className = 'link-corner-badge is-success';
    fileCornerBadge.textContent = `${badgeLabel} · ${sizeTxt}`;
    clearBtn.classList.remove('hidden-el');

    const disableLevel = mode === 'zip';
    levelWrap?.classList.toggle('is-disabled', disableLevel);
    levelRadios.forEach((r) => {
      r.disabled = disableLevel;
    });

    lastResultBlob = null;
    lastResultFilename = '';
    runBtn.disabled = false;
    setRunBtnLabel(mode === 'zip' ? t('comp-btn-zip') : t('comp-btn-run'));
    downloadAgainBtn.disabled = true;
    downloadAgainBtn.classList.remove('is-ready');

    statOrigVal.textContent = sizeTxt;
    statNewVal.textContent = '—';
    statSaveVal.textContent = '—';
    const hint = getModeHint();
    if (actionFeedback) actionFeedback.textContent = hint;
    noteEl.textContent = hint;
    setProgress(0, t('comp-status-ready'));
  }

  function clearSelection(e) {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    clearPreviewItems();
    selectedFiles = [];
    mode = null;
    lastResultBlob = null;
    lastResultFilename = '';
    fileInput.value = '';
    actionFeedback?.classList.remove('is-error');
    dropzone.classList.remove('has-file');
    dropTitle.textContent = t('comp-drop-title');
    fileCornerBadge.className = 'link-corner-badge hidden-el';
    fileCornerBadge.textContent = '';
    clearBtn.classList.add('hidden-el');

    levelWrap?.classList.remove('is-disabled');
    levelRadios.forEach((r) => {
      r.disabled = false;
    });

    detectedTypeEl.textContent = t('comp-type-idle');
    detectedTypeEl.classList.remove('is-loaded');
    fileNameEl.textContent = t('comp-no-file');
    statOrigVal.textContent = '—';
    statNewVal.textContent = '—';
    statSaveVal.textContent = '—';
    if (actionFeedback) actionFeedback.textContent = t('comp-hint-idle');
    noteEl.textContent = t('comp-hint-idle');
    runBtn.disabled = true;
    setRunBtnLabel(t('comp-btn-run'));
    downloadAgainBtn.disabled = true;
    downloadAgainBtn.classList.remove('is-ready');
    setProgress(0, t('comp-status-idle'));
  }

  async function renderPdfPreviewPages(pdfBytes, maxPages = 4) {
    const doc = await pdfjsLib.getDocument({ data: pdfBytes.slice(), verbosity: 0 }).promise;
    const count = Math.min(doc.numPages, maxPages);
    const urls = [];
    for (let p = 1; p <= count; p++) {
      const page = await doc.getPage(p);
      const baseVp = page.getViewport({ scale: 1.0 });
      const previewScale = Math.min(1.5, Math.max(0.5, 1100 / Math.max(baseVp.width, baseVp.height, 1)));
      const vp = page.getViewport({ scale: previewScale });
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(vp.width));
      canvas.height = Math.max(1, Math.round(vp.height));
      const ctx = canvas.getContext('2d', { alpha: false });
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      await page.render({ canvasContext: ctx, viewport: vp }).promise;
      page.cleanup();
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.85));
      urls.push(blob ? URL.createObjectURL(blob) : '');
    }
    await doc.destroy();
    return urls;
  }

  async function optimizePdfXObjects(origBytes, cfg) {
    const pdfDoc = await PDFDocument.load(origBytes, { ignoreEncryption: true, updateMetadata: false });
    try {
      pdfDoc.setProducer('');
      pdfDoc.setCreator('');
    } catch {
      // ignore metadata edge cases
    }

    const indirectObjects = pdfDoc.context.enumerateIndirectObjects();
    for (const [ref, obj] of indirectObjects) {
      if (!(obj instanceof PDFRawStream)) continue;
      const subtype = obj.dict.lookup(PDFName.of('Subtype'));
      if (subtype !== PDFName.of('Image')) continue;
      if (
        obj.dict.has(PDFName.of('SMask')) ||
        obj.dict.has(PDFName.of('Mask')) ||
        obj.dict.has(PDFName.of('Decode')) ||
        obj.dict.has(PDFName.of('ImageMask'))
      ) {
        continue;
      }

      const channels = getSafeColorChannels(pdfDoc, obj.dict);
      if (!channels) continue;

      const filter = obj.dict.lookup(PDFName.of('Filter'));
      if (filter === PDFName.of('DCTDecode')) {
        try {
          const rawCopy = obj.contents.buffer.slice(
            obj.contents.byteOffset,
            obj.contents.byteOffset + obj.contents.byteLength
          );
          const compressed = await compressImageBuffer(rawCopy, 'jpg', cfg.pdfImgQuality, cfg.pdfImgMaxRes);
          if (compressed.buffer.byteLength < obj.contents.byteLength * 0.96) {
            const newDict = obj.dict.clone(pdfDoc.context);
            newDict.set(PDFName.of('Width'), PDFNumber.of(compressed.width));
            newDict.set(PDFName.of('Height'), PDFNumber.of(compressed.height));
            newDict.set(PDFName.of('BitsPerComponent'), PDFNumber.of(8));
            newDict.set(PDFName.of('ColorSpace'), PDFName.of('DeviceRGB'));
            newDict.set(PDFName.of('Filter'), PDFName.of('DCTDecode'));
            newDict.delete(PDFName.of('DecodeParms'));
            const newBytes = new Uint8Array(compressed.buffer);
            newDict.set(PDFName.of('Length'), PDFNumber.of(newBytes.byteLength));
            pdfDoc.context.assign(ref, PDFRawStream.of(newDict, newBytes));
          }
        } catch {
          // keep original XObject
        }
      } else if (filter === PDFName.of('FlateDecode') && !obj.dict.has(PDFName.of('DecodeParms'))) {
        try {
          const w = obj.dict.lookupMaybe(PDFName.of('Width'), PDFNumber)?.asNumber();
          const h = obj.dict.lookupMaybe(PDFName.of('Height'), PDFNumber)?.asNumber();
          const bpc = obj.dict.lookupMaybe(PDFName.of('BitsPerComponent'), PDFNumber)?.asNumber() ?? 8;
          if (!w || !h || bpc !== 8) continue;

          const rawPixels = decodePDFRawStream(obj).decode();
          if (!rawPixels || rawPixels.length !== w * h * channels) continue;

          const res = await rawPixelsToJpeg(rawPixels, w, h, channels, cfg.pdfImgMaxRes, cfg.pdfImgQuality);
          if (res && res.buffer.byteLength < obj.contents.byteLength * 0.9) {
            const newDict = obj.dict.clone(pdfDoc.context);
            newDict.set(PDFName.of('Width'), PDFNumber.of(res.width));
            newDict.set(PDFName.of('Height'), PDFNumber.of(res.height));
            newDict.set(PDFName.of('BitsPerComponent'), PDFNumber.of(8));
            newDict.set(PDFName.of('ColorSpace'), PDFName.of('DeviceRGB'));
            newDict.set(PDFName.of('Filter'), PDFName.of('DCTDecode'));
            newDict.delete(PDFName.of('DecodeParms'));
            const newBytes = new Uint8Array(res.buffer);
            newDict.set(PDFName.of('Length'), PDFNumber.of(newBytes.byteLength));
            pdfDoc.context.assign(ref, PDFRawStream.of(newDict, newBytes));
          }
        } catch {
          // keep original XObject
        }
      }
    }

    return await pdfDoc.save({ useObjectStreams: true, addDefaultPage: false, objectsPerTick: 100 });
  }

  async function rasterizePdfPages(origBytes, cfg, progressStart, progressSpan) {
    const srcDoc = await pdfjsLib.getDocument({ data: origBytes.slice(), verbosity: 0 }).promise;
    const totalPages = srcDoc.numPages;
    const outDoc = await PDFDocument.create();

    try {
      for (let p = 1; p <= totalPages; p++) {
        setProgress(
          progressStart + ((p - 1) / totalPages) * progressSpan,
          t('status-compressing-page', { i: p, n: totalPages })
        );
        const page = await srcDoc.getPage(p);
        const baseVp = page.getViewport({ scale: 1.0 });
        const maxPt = Math.max(baseVp.width, baseVp.height, 1);
        const safeScale = Math.min(cfg.pdfScale, Math.max(0.5, 2200 / maxPt));
        const renderVp = page.getViewport({ scale: safeScale });

        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(renderVp.width));
        canvas.height = Math.max(1, Math.round(renderVp.height));
        const ctx = canvas.getContext('2d', { alpha: false });
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        await page.render({
          canvasContext: ctx,
          viewport: renderVp
        }).promise;
        page.cleanup();

        const jpgBlob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', cfg.pdfPageQuality));
        if (jpgBlob) {
          const jpgBytes = new Uint8Array(await jpgBlob.arrayBuffer());
          const embeddedImg = await outDoc.embedJpg(jpgBytes);
          const outPage = outDoc.addPage([baseVp.width, baseVp.height]);
          outPage.drawImage(embeddedImg, {
            x: 0,
            y: 0,
            width: baseVp.width,
            height: baseVp.height
          });
        }
      }
      return await outDoc.save({ useObjectStreams: true });
    } finally {
      await srcDoc.destroy();
    }
  }

  async function compressSinglePdf(file, cfg, basePct = 5, spanPct = 85, collectPreview = true) {
    const origBuf = await file.arrayBuffer();
    const origBytes = new Uint8Array(origBuf);

    setProgress(basePct, t('status-optimizing-pdf'));
    let bestBytes = origBytes;

    try {
      const pass1Bytes = await optimizePdfXObjects(origBytes, cfg);
      if (pass1Bytes.byteLength < bestBytes.byteLength) {
        bestBytes = pass1Bytes;
      }
    } catch {
      // Fall through to rasterization if pdf-lib parsing rejects unusual structure
    }

    if (bestBytes.byteLength > origBytes.byteLength * cfg.pdfTargetRatio) {
      try {
        const pass2Bytes = await rasterizePdfPages(
          origBytes,
          cfg,
          basePct + spanPct * 0.15,
          spanPct * 0.7
        );
        if (pass2Bytes.byteLength < bestBytes.byteLength) {
          bestBytes = pass2Bytes;
        }
      } catch (err) {
        console.warn('PDF rasterization fallback error:', err);
      }
    }

    if (collectPreview) {
      setProgress(basePct + spanPct * 0.88, t('status-rendering-preview'));
      try {
        const origUrls = await renderPdfPreviewPages(origBytes, 4);
        const compUrls =
          bestBytes === origBytes ? origUrls.slice() : await renderPdfPreviewPages(bestBytes, 4);
        const pgLbl = t('page-label');
        for (let i = 0; i < origUrls.length; i++) {
          if (!origUrls[i] || !compUrls[i]) continue;
          const compUrl =
            bestBytes === origBytes
              ? URL.createObjectURL(await (await fetch(origUrls[i])).blob())
              : compUrls[i];
          previewItems.push({
            name: `${file.name} · ${pgLbl} ${i + 1}`,
            origUrl: origUrls[i],
            compUrl,
            origSize: origBytes.byteLength,
            compSize: bestBytes.byteLength
          });
        }
      } catch (err) {
        console.warn('PDF preview error:', err);
      }
    }

    const noSavings = bestBytes.byteLength >= origBytes.byteLength;
    const outBlob = new Blob([noSavings ? origBytes : bestBytes], { type: 'application/pdf' });
    const dotIdx = file.name.lastIndexOf('.');
    const baseName = dotIdx > 0 ? file.name.slice(0, dotIdx) : file.name;
    return {
      blob: outBlob,
      filename: `${baseName}_slim.pdf`,
      note: noSavings ? t('note-no-savings') : ''
    };
  }

  async function compressPdfs(files, cfg) {
    if (files.length === 1) {
      return await compressSinglePdf(files[0], cfg, 8, 85, true);
    }
    const outZip = new JSZip();
    for (let i = 0; i < files.length; i++) {
      const sliceStart = 5 + (i / files.length) * 80;
      const sliceSpan = 80 / files.length;
      const res = await compressSinglePdf(files[i], cfg, sliceStart, sliceSpan, i === 0);
      outZip.file(res.filename, await res.blob.arrayBuffer());
    }
    setProgress(90, t('status-packing'));
    const zipBlob = await outZip.generateAsync({
      type: 'blob',
      compression: 'DEFLATE',
      compressionOptions: { level: 9 }
    });
    return {
      blob: zipBlob,
      filename: 'pdfs_comprimidos.zip',
      note: ''
    };
  }

  async function compressOffice(file, quality, maxResolution) {
    setProgress(5, t('status-analyzing'));
    const inZip = await JSZip.loadAsync(file);
    const entries = Object.values(inZip.files);

    const mediaRegex = /^(?:(?:ppt|word|xl)\/media|Pictures)\/.+\.(png|jpg|jpeg|webp)$/i;
    const mediaEntries = entries.filter((entry) => !entry.dir && mediaRegex.test(entry.name));

    const totalImgs = mediaEntries.length;
    setProgress(10, t('status-found-imgs', { n: totalImgs }));

    const outZip = new JSZip();
    let imgCounter = 0;

    for (let i = 0; i < entries.length; i++) {
      const entry = entries[i];
      if (entry.dir) {
        outZip.folder(entry.name);
        continue;
      }

      const rawData = await entry.async('arraybuffer');

      if (!entry.dir && mediaRegex.test(entry.name)) {
        imgCounter++;
        setProgress(10 + (i / entries.length) * 75, t('status-compressing-img', { i: imgCounter, n: totalImgs }));
        const ext = entry.name.split('.').pop().toLowerCase();
        try {
          const { buffer } = await compressImageBuffer(rawData, ext, quality, maxResolution);
          outZip.file(entry.name, buffer);
          const mime = getMimeFromExt(ext);
          previewItems.push({
            name: entry.name.split('/').pop(),
            origUrl: URL.createObjectURL(new Blob([rawData], { type: mime })),
            compUrl: URL.createObjectURL(new Blob([buffer], { type: mime })),
            origSize: rawData.byteLength,
            compSize: buffer.byteLength
          });
        } catch {
          outZip.file(entry.name, rawData);
        }
      } else {
        outZip.file(entry.name, rawData);
      }
    }

    setProgress(90, t('status-packing'));
    const outBlob = await outZip.generateAsync({
      type: 'blob',
      compression: 'DEFLATE',
      compressionOptions: { level: 9 }
    });

    const dotIdx = file.name.lastIndexOf('.');
    const baseName = dotIdx > 0 ? file.name.slice(0, dotIdx) : file.name;
    const ext = dotIdx > 0 ? file.name.slice(dotIdx) : '';
    return {
      blob: outBlob,
      filename: `${baseName}_slim${ext}`,
      note: outBlob.size >= file.size ? t('note-no-savings') : ''
    };
  }

  async function compressImages(files, quality, maxResolution) {
    const outZip = files.length > 1 ? new JSZip() : null;
    let singleBlob = null;
    let singleFilename = '';

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      setProgress(10 + (i / files.length) * 75, t('status-compressing-img', { i: i + 1, n: files.length }));
      const rawBuf = await file.arrayBuffer();
      const dotIdx = file.name.lastIndexOf('.');
      const baseName = dotIdx > 0 ? file.name.slice(0, dotIdx) : file.name;
      const origExt = dotIdx > 0 ? file.name.slice(dotIdx + 1).toLowerCase() : 'png';

      const { buffer, ext } = await compressImageBuffer(rawBuf, origExt, quality, maxResolution);
      const outName = `${baseName}_slim.${ext}`;
      const mime = getMimeFromExt(ext);
      const blob = new Blob([buffer], { type: mime });

      previewItems.push({
        name: file.name,
        origUrl: URL.createObjectURL(new Blob([rawBuf], { type: mime })),
        compUrl: URL.createObjectURL(blob),
        origSize: rawBuf.byteLength,
        compSize: buffer.byteLength
      });

      if (outZip) {
        outZip.file(outName, buffer);
      } else {
        singleBlob = blob;
        singleFilename = outName;
      }
    }

    if (outZip) {
      setProgress(90, t('status-packing'));
      const zipBlob = await outZip.generateAsync({
        type: 'blob',
        compression: 'DEFLATE',
        compressionOptions: { level: 9 }
      });
      return { blob: zipBlob, filename: 'imagenes_comprimidas.zip', note: '' };
    }

    return {
      blob: singleBlob,
      filename: singleFilename,
      note: singleBlob.size >= files[0].size ? t('note-no-savings') : ''
    };
  }

  async function compressToZip(files) {
    setProgress(15, t('status-packing'));
    const outZip = new JSZip();
    for (let i = 0; i < files.length; i++) {
      const buf = await files[i].arrayBuffer();
      outZip.file(files[i].name, buf);
      setProgress(15 + ((i + 1) / files.length) * 65, t('status-packing'));
    }

    const zipBlob = await outZip.generateAsync({
      type: 'blob',
      compression: 'DEFLATE',
      compressionOptions: { level: 9 }
    });

    const baseName =
      files.length === 1
        ? files[0].name.replace(/\.[^/.]+$/, '') + '.zip'
        : 'archivos_comprimidos.zip';

    const hasAlreadyCompressed = files.some((f) => /\.(mp4|mov|mkv|mp3|aac)$/i.test(f.name));
    return {
      blob: zipBlob,
      filename: baseName,
      note: hasAlreadyCompressed ? t('note-already-compressed') : ''
    };
  }

  async function runCompression() {
    if (!selectedFiles.length) return;
    clearPreviewItems();
    runBtn.disabled = true;
    downloadAgainBtn.disabled = true;
    downloadAgainBtn.classList.remove('is-ready');
    setRunBtnLabel(t('comp-btn-running'));
    noteEl.textContent = '';

    try {
      const origSize = selectedFiles.reduce((acc, f) => acc + f.size, 0);
      const cfg = getLevelConfig();

      let result;
      if (mode === 'pdf') {
        result = await compressPdfs(selectedFiles, cfg);
      } else if (mode === 'office') {
        result = await compressOffice(selectedFiles[0], cfg.quality, cfg.maxResolution);
      } else if (mode === 'images') {
        result = await compressImages(selectedFiles, cfg.quality, cfg.maxResolution);
      } else {
        result = await compressToZip(selectedFiles);
      }

      lastResultBlob = result.blob;
      lastResultFilename = result.filename;

      const newSize = result.blob.size;
      const savings = Math.max(0, ((origSize - newSize) / origSize) * 100);

      statOrigVal.textContent = formatSize(origSize);
      statNewVal.textContent = formatSize(newSize);
      statSaveVal.textContent = `${savings.toFixed(1)}%`;

      if (result.note) {
        noteEl.textContent = result.note;
      } else {
        noteEl.textContent = getModeHint();
      }

      if (previewItems.length > 0 && previewBtn) {
        previewBtn.disabled = false;
        previewBtn.classList.add('is-ready');
      }

      downloadAgainBtn.disabled = false;
      downloadAgainBtn.classList.add('is-ready');
      setProgress(100, t('status-done'));
    } catch (err) {
      console.error('Compression error:', err);
      setProgress(0, `Error: ${err.message}`);
    } finally {
      runBtn.disabled = !selectedFiles.length;
      setRunBtnLabel(mode === 'zip' ? t('comp-btn-zip') : t('comp-btn-run'));
    }
  }

  // Drag & drop + preview modal + formats popover listeners
  fileInput.addEventListener('change', (e) => handleFiles(e.target.files));
  clearBtn.addEventListener('click', clearSelection);
  runBtn.addEventListener('click', runCompression);

  const downloadAction = () => {
    if (lastResultBlob && lastResultFilename) {
      triggerDownload(lastResultBlob, lastResultFilename);
    }
  };
  downloadAgainBtn.addEventListener('click', downloadAction);
  modalDownload?.addEventListener('click', downloadAction);

  previewBtn?.addEventListener('click', () => {
    if (!previewItems.length) return;
    previewIdx = 0;
    const compRadio = document.querySelector('input[name="comp-modal-view"][value="compressed"]');
    if (compRadio) compRadio.checked = true;
    renderPreviewModalItem();
    previewModal?.classList.remove('hidden-el');
  });

  modalClose?.addEventListener('click', () => previewModal?.classList.add('hidden-el'));
  previewModal?.addEventListener('click', (e) => {
    if (e.target === previewModal) previewModal.classList.add('hidden-el');
  });
  modalPrev?.addEventListener('click', () => {
    if (!previewItems.length) return;
    previewIdx = (previewIdx - 1 + previewItems.length) % previewItems.length;
    renderPreviewModalItem();
  });
  modalNext?.addEventListener('click', () => {
    if (!previewItems.length) return;
    previewIdx = (previewIdx + 1) % previewItems.length;
    renderPreviewModalItem();
  });
  modalViewRadios.forEach((r) => {
    r.addEventListener('change', renderPreviewModalItem);
  });

  formatsBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    formatsPopover?.classList.toggle('hidden-el');
  });
  formatsClose?.addEventListener('click', () => formatsPopover?.classList.add('hidden-el'));
  document.addEventListener('click', (e) => {
    if (formatsPopover && !formatsPopover.classList.contains('hidden-el')) {
      if (!formatsPopover.contains(e.target) && e.target !== formatsBtn) {
        formatsPopover.classList.add('hidden-el');
      }
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      formatsPopover?.classList.add('hidden-el');
      previewModal?.classList.add('hidden-el');
    }
  });

  ['dragenter', 'dragover'].forEach((evtName) => {
    dropzone.addEventListener(evtName, (e) => {
      e.preventDefault();
      dropzone.classList.add('drag-over');
    });
  });

  ['dragleave', 'drop'].forEach((evtName) => {
    dropzone.addEventListener(evtName, (e) => {
      e.preventDefault();
      dropzone.classList.remove('drag-over');
    });
  });

  dropzone.addEventListener('drop', (e) => {
    if (e.dataTransfer?.files?.length) {
      handleFiles(e.dataTransfer.files);
    }
  });

  return {
    applyTranslations() {
      const lang = getLang();
      const dict = compTranslations[lang] || compTranslations.es;
      const view = document.getElementById('view-compressor');
      view.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) el.textContent = dict[key];
      });
      if (selectedFiles.length) {
        dropTitle.textContent = fileNameEl.textContent;
        const hint = getModeHint();
        if (actionFeedback) actionFeedback.textContent = hint;
        noteEl.textContent = hint;
        setRunBtnLabel(mode === 'zip' ? t('comp-btn-zip') : t('comp-btn-run'));
      }
    }
  };
}
