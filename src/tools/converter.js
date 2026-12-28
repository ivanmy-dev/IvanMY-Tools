import JSZip from 'jszip';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

const convTranslations = {
  es: {
    'conv-title': 'Convertir',
    'conv-subtitle': 'Cambia el formato de tus archivos.',
    'conv-sec-file': 'Archivo',
    'conv-drop-title': 'Subir archivo(s) o arrastrar aquí',
    'conv-clear': 'Cambiar',
    'conv-target-label': 'Convertir a',
    'conv-formats-btn': 'Formatos admitidos',
    'conv-formats-title': 'Conversiones admitidas',
    'conv-fmt-list-note': 'Se muestran solo formatos compatibles',
    'conv-btn-run': 'Convertir',
    'conv-btn-running': 'Convirtiendo...',
    'conv-btn-preview': 'Vista previa',
    'conv-badge-summary': 'RESULTADO',
    'conv-type-idle': 'ARCHIVO',
    'conv-no-file': 'Ningún archivo seleccionado',
    'conv-status-idle': 'Esperando archivo',
    'conv-status-ready': 'Listo para convertir',
    'conv-stat-orig': 'Origen',
    'conv-stat-dest': 'Destino',
    'conv-stat-new': 'Final',
    'conv-btn-download': 'Descargar',
    'conv-hint-idle': 'Selecciona o arrastra un archivo para comenzar.',
    'conv-hint-pdf-docx': 'Extrae párrafos editables; páginas escaneadas se incluyen como imagen.',
    'conv-hint-pdf-img': 'Renderiza cada página del PDF en alta calidad.',
    'conv-hint-pdf-txt': 'Extrae el texto legible de todas las páginas.',
    'conv-hint-docx-pdf': 'Genera un PDF paginado en formato A4 con texto e imágenes.',
    'conv-hint-docx-txt': 'Extrae el texto limpio de párrafos y tablas.',
    'conv-hint-docx-html': 'Exporta un HTML autónomo con estilos e imágenes.',
    'conv-hint-pptx-pdf': 'Convierte texto e imágenes de cada diapositiva a PDF.',
    'conv-hint-pptx-txt': 'Extrae el texto de todas las diapositivas.',
    'conv-hint-img': 'Transforma al formato elegido manteniendo resolución.',
    'conv-hint-img-pdf': 'Une las imágenes seleccionadas en un solo documento PDF.',
    'conv-hint-text': 'Convierte texto o Markdown al formato seleccionado.',
    'conv-hint-table': 'Transforma datos tabulares con compatibilidad UTF-8.',
    'conv-err-unsupported': 'Formato no compatible para conversión directa.',
    'conv-err-mixed': 'Usa archivos del mismo tipo (por ejemplo, solo imágenes) para convertir en lote.',
    'status-reading': 'Leyendo archivo...',
    'status-page': 'Procesando página {i} de {n}...',
    'status-slide': 'Procesando diapositiva {i} de {n}...',
    'status-image': 'Convirtiendo imagen {i} de {n}...',
    'status-building': 'Generando archivo final...',
    'status-rendering-preview': 'Generando vista previa...',
    'status-done': 'Listo para revisar o descargar',
    'page-label': 'Pág.'
  },
  en: {
    'conv-title': 'Convert',
    'conv-subtitle': 'Change your file formats.',
    'conv-sec-file': 'File',
    'conv-drop-title': 'Upload file(s) or drag here',
    'conv-clear': 'Change',
    'conv-target-label': 'Convert to',
    'conv-formats-btn': 'Supported formats',
    'conv-formats-title': 'Supported conversions',
    'conv-fmt-list-note': 'Only compatible formats are shown',
    'conv-btn-run': 'Convert',
    'conv-btn-running': 'Converting...',
    'conv-btn-preview': 'Preview',
    'conv-badge-summary': 'RESULT',
    'conv-type-idle': 'FILE',
    'conv-no-file': 'No file selected',
    'conv-status-idle': 'Waiting for file',
    'conv-status-ready': 'Ready to convert',
    'conv-stat-orig': 'Source',
    'conv-stat-dest': 'Target',
    'conv-stat-new': 'Final',
    'conv-btn-download': 'Download',
    'conv-hint-idle': 'Select or drag a file to start.',
    'conv-hint-pdf-docx': 'Extracts editable paragraphs; scanned pages are embedded as images.',
    'conv-hint-pdf-img': 'Renders every PDF page as crisp high-DPI images.',
    'conv-hint-pdf-txt': 'Extracts readable text across all pages.',
    'conv-hint-docx-pdf': 'Builds a paginated A4 PDF with text and embedded images.',
    'conv-hint-docx-txt': 'Extracts plain text from paragraphs and tables.',
    'conv-hint-docx-html': 'Exports a standalone styled HTML file.',
    'conv-hint-pptx-pdf': 'Converts slide text and images into a PDF deck.',
    'conv-hint-pptx-txt': 'Extracts text from every slide.',
    'conv-hint-img': 'Converts to the target format preserving resolution.',
    'conv-hint-img-pdf': 'Combines selected image(s) into a single PDF document.',
    'conv-hint-text': 'Converts text or Markdown into the selected format.',
    'conv-hint-table': 'Converts tabular data with UTF-8 compatibility.',
    'conv-err-unsupported': 'Unsupported format for direct conversion.',
    'conv-err-mixed': 'Use files of the same category (e.g. images only) for batch conversion.',
    'status-reading': 'Reading file...',
    'status-page': 'Processing page {i} of {n}...',
    'status-slide': 'Processing slide {i} of {n}...',
    'status-image': 'Converting image {i} of {n}...',
    'status-building': 'Building output file...',
    'status-rendering-preview': 'Preparing preview...',
    'status-done': 'Ready to preview or download',
    'page-label': 'Page'
  }
};

const TARGET_MATRIX = {
  pdf: [
    { value: 'docx', es: 'DOCX', en: 'DOCX' },
    { value: 'png', es: 'PNG', en: 'PNG' },
    { value: 'jpg', es: 'JPG', en: 'JPG' },
    { value: 'webp', es: 'WEBP', en: 'WEBP' },
    { value: 'txt', es: 'TXT', en: 'TXT' }
  ],
  docx: [
    { value: 'pdf', es: 'PDF', en: 'PDF' },
    { value: 'txt', es: 'TXT', en: 'TXT' },
    { value: 'html', es: 'HTML', en: 'HTML' }
  ],
  pptx: [
    { value: 'pdf', es: 'PDF', en: 'PDF' },
    { value: 'txt', es: 'TXT', en: 'TXT' }
  ],
  image: [
    { value: 'png', es: 'PNG', en: 'PNG' },
    { value: 'jpg', es: 'JPG', en: 'JPG' },
    { value: 'webp', es: 'WEBP', en: 'WEBP' },
    { value: 'pdf', es: 'PDF', en: 'PDF' }
  ],
  txt: [
    { value: 'pdf', es: 'PDF', en: 'PDF' },
    { value: 'docx', es: 'DOCX', en: 'DOCX' },
    { value: 'html', es: 'HTML', en: 'HTML' }
  ],
  md: [
    { value: 'pdf', es: 'PDF', en: 'PDF' },
    { value: 'docx', es: 'DOCX', en: 'DOCX' },
    { value: 'html', es: 'HTML', en: 'HTML' },
    { value: 'txt', es: 'TXT', en: 'TXT' }
  ],
  html: [
    { value: 'pdf', es: 'PDF', en: 'PDF' },
    { value: 'docx', es: 'DOCX', en: 'DOCX' },
    { value: 'txt', es: 'TXT', en: 'TXT' }
  ],
  csv: [
    { value: 'xlsx', es: 'XLSX', en: 'XLSX' },
    { value: 'json', es: 'JSON', en: 'JSON' },
    { value: 'pdf', es: 'PDF', en: 'PDF' }
  ],
  xlsx: [
    { value: 'csv', es: 'CSV', en: 'CSV' },
    { value: 'json', es: 'JSON', en: 'JSON' },
    { value: 'pdf', es: 'PDF', en: 'PDF' }
  ],
  json: [
    { value: 'xlsx', es: 'XLSX', en: 'XLSX' },
    { value: 'csv', es: 'CSV', en: 'CSV' },
    { value: 'txt', es: 'TXT', en: 'TXT' }
  ]
};

const IMAGE_EXTS = new Set(['png', 'jpg', 'jpeg', 'webp', 'svg', 'bmp', 'gif']);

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

function splitBaseAndExt(filename) {
  const dot = filename.lastIndexOf('.');
  if (dot <= 0) return { base: filename, ext: '' };
  return { base: filename.slice(0, dot), ext: filename.slice(dot + 1).toLowerCase() };
}

function escXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function sanitizeWinAnsi(text) {
  return String(text || '')
    .replace(/[\u2018\u2019\u201A]/g, "'")
    .replace(/[\u201C\u201D\u201E]/g, '"')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u2026/g, '...')
    .replace(/[\u2022\u25CF\u25CB\u25AA]/g, '*')
    .replace(/\u2192/g, '->')
    .replace(/\u2190/g, '<-')
    .replace(/\u00A0/g, ' ')
    .replace(/[^\x09\x0A\x0D\x20-\xFF]/g, '');
}

function getMime(ext) {
  const e = ext.toLowerCase();
  if (e === 'jpg' || e === 'jpeg') return 'image/jpeg';
  if (e === 'png') return 'image/png';
  if (e === 'webp') return 'image/webp';
  if (e === 'svg') return 'image/svg+xml';
  if (e === 'gif') return 'image/gif';
  if (e === 'bmp') return 'image/bmp';
  return 'application/octet-stream';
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

async function transcodeImageBytes(buffer, srcExt, targetExt, quality = 0.92) {
  const mimeIn = getMime(srcExt);
  const srcBlob = new Blob([buffer], { type: mimeIn });
  const img = await loadImageFromBlob(srcBlob);

  const w = Math.max(1, img.naturalWidth || img.width || 800);
  const h = Math.max(1, img.naturalHeight || img.height || 600);
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  const mimeOut = targetExt === 'jpg' ? 'image/jpeg' : targetExt === 'webp' ? 'image/webp' : 'image/png';
  if (mimeOut === 'image/jpeg') {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);
  }
  ctx.drawImage(img, 0, 0, w, h);

  const outBlob = await new Promise((resolve) => canvas.toBlob(resolve, mimeOut, quality));
  if (!outBlob) throw new Error('No se pudo renderizar la imagen.');
  return { blob: outBlob, width: w, height: h };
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

// --- Constructor mínimo válido de DOCX (OOXML WordprocessingML) ---
async function buildDocxBlob(blocks) {
  // blocks: [{ type: 'heading1' | 'heading2' | 'paragraph' | 'image', text?, jpgBytes?, widthPx?, heightPx? }]
  const zip = new JSZip();
  const rels = [
    '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>'
  ];
  let relIdx = 2;
  let mediaIdx = 1;
  let docPrId = 1;

  const bodyXmlParts = [];

  for (const blk of blocks) {
    if (blk.type === 'image' && blk.jpgBytes) {
      const mediaName = `image_${mediaIdx++}.jpg`;
      zip.file(`word/media/${mediaName}`, blk.jpgBytes);
      const rId = `rId${relIdx++}`;
      rels.push(
        `<Relationship Id="${rId}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/${mediaName}"/>`
      );
      const maxWidthEmu = 5670000; // ~6.2 pulgadas (ancho útil A4)
      const aspect = (blk.heightPx || 1) / Math.max(1, blk.widthPx || 1);
      const cx = maxWidthEmu;
      const cy = Math.min(8200000, Math.round(cx * aspect));
      const dId = docPrId++;
      bodyXmlParts.push(`
        <w:p>
          <w:r>
            <w:drawing>
              <wp:inline distT="0" distB="0" distL="0" distR="0"
                xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing">
                <wp:extent cx="${cx}" cy="${cy}"/>
                <wp:docPr id="${dId}" name="Img${dId}"/>
                <a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">
                  <a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture">
                    <pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">
                      <pic:nvPicPr><pic:cNvPr id="${dId}" name="${mediaName}"/><pic:cNvPicPr/></pic:nvPicPr>
                      <pic:blipFill><a:blip r:embed="${rId}" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill>
                      <pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr>
                    </pic:pic>
                  </a:graphicData>
                </a:graphic>
              </wp:inline>
            </w:drawing>
          </w:r>
        </w:p>`);
    } else if (blk.type === 'pageBreak') {
      bodyXmlParts.push('<w:p><w:r><w:br w:type="page"/></w:r></w:p>');
    } else {
      const styleId =
        blk.type === 'heading1' ? 'Heading1' : blk.type === 'heading2' ? 'Heading2' : 'Normal';
      const lines = String(blk.text || '').split('\n');
      const runsXml = lines
        .map((ln, idx) => {
          const br = idx > 0 ? '<w:br/>' : '';
          return `${br}<w:t xml:space="preserve">${escXml(ln)}</w:t>`;
        })
        .join('');
      const rPr = blk.bold ? '<w:rPr><w:b/></w:rPr>' : '';
      bodyXmlParts.push(
        `<w:p><w:pPr><w:pStyle w:val="${styleId}"/></w:pPr><w:r>${rPr}${runsXml}</w:r></w:p>`
      );
    }
  }

  zip.file(
    '[Content_Types].xml',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Default Extension="jpg" ContentType="image/jpeg"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
</Types>`
  );

  zip.file(
    '_rels/.rels',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`
  );

  zip.file(
    'word/_rels/document.xml.rels',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  ${rels.join('\n  ')}
</Relationships>`
  );

  zip.file(
    'word/styles.xml',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:style w:type="paragraph" w:default="1" w:styleId="Normal">
    <w:name w:val="Normal"/>
    <w:pPr><w:spacing w:after="140" w:line="276" w:lineRule="auto"/></w:pPr>
    <w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:sz w:val="22"/></w:rPr>
  </w:style>
  <w:style w:type="paragraph" w:styleId="Heading1">
    <w:name w:val="heading 1"/>
    <w:basedOn w:val="Normal"/>
    <w:pPr><w:spacing w:before="240" w:after="120"/></w:pPr>
    <w:rPr><w:b/><w:sz w:val="32"/></w:rPr>
  </w:style>
  <w:style w:type="paragraph" w:styleId="Heading2">
    <w:name w:val="heading 2"/>
    <w:basedOn w:val="Normal"/>
    <w:pPr><w:spacing w:before="180" w:after="100"/></w:pPr>
    <w:rPr><w:b/><w:sz w:val="26"/></w:rPr>
  </w:style>
</w:styles>`
  );

  zip.file(
    'word/document.xml',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <w:body>
    ${bodyXmlParts.join('\n')}
    <w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440"/></w:sectPr>
  </w:body>
</w:document>`
  );

  return await zip.generateAsync({
    type: 'blob',
    mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    compression: 'DEFLATE',
    compressionOptions: { level: 9 }
  });
}

// --- Paginador A4 limpio sobre pdf-lib ---
async function buildPdfFromBlocks(blocks, landscape = false) {
  const pdfDoc = await PDFDocument.create();
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  const pageW = landscape ? 841.89 : 595.28;
  const pageH = landscape ? 595.28 : 841.89;
  const marginX = 48;
  const marginTop = 52;
  const marginBottom = 48;
  const maxWidth = pageW - marginX * 2;

  let page = pdfDoc.addPage([pageW, pageH]);
  let cursorY = pageH - marginTop;

  const ensureSpace = (neededH) => {
    if (cursorY - neededH < marginBottom) {
      page = pdfDoc.addPage([pageW, pageH]);
      cursorY = pageH - marginTop;
    }
  };

  const wrapParagraph = (text, font, size) => {
    const clean = sanitizeWinAnsi(text);
    const hardLines = clean.split('\n');
    const out = [];
    for (const hLine of hardLines) {
      const trimmed = hLine.trimEnd();
      if (!trimmed) {
        out.push('');
        continue;
      }
      const words = trimmed.split(/\s+/);
      let current = '';
      for (const word of words) {
        const candidate = current ? `${current} ${word}` : word;
        if (font.widthOfTextAtSize(candidate, size) <= maxWidth) {
          current = candidate;
        } else {
          if (current) out.push(current);
          // Partir palabras muy largas si superan el ancho
          if (font.widthOfTextAtSize(word, size) > maxWidth) {
            let chunk = '';
            for (const ch of word) {
              if (font.widthOfTextAtSize(chunk + ch, size) > maxWidth && chunk) {
                out.push(chunk);
                chunk = ch;
              } else {
                chunk += ch;
              }
            }
            current = chunk;
          } else {
            current = word;
          }
        }
      }
      if (current) out.push(current);
    }
    return out;
  };

  for (const blk of blocks) {
    if (blk.type === 'pageBreak') {
      if (cursorY < pageH - marginTop - 4) {
        page = pdfDoc.addPage([pageW, pageH]);
        cursorY = pageH - marginTop;
      }
      continue;
    }

    if (blk.type === 'image' && blk.imgBytes) {
      try {
        const embedded =
          blk.imgKind === 'png'
            ? await pdfDoc.embedPng(blk.imgBytes)
            : await pdfDoc.embedJpg(blk.imgBytes);
        const maxH = pageH - marginTop - marginBottom;
        const scale = Math.min(maxWidth / embedded.width, maxH / embedded.height, 1);
        const drawW = embedded.width * scale;
        const drawH = embedded.height * scale;
        ensureSpace(drawH + 8);
        page.drawImage(embedded, {
          x: marginX,
          y: cursorY - drawH,
          width: drawW,
          height: drawH
        });
        cursorY -= drawH + 12;
      } catch {
        // Ignorar imágenes no decodificables
      }
      continue;
    }

    const size = blk.type === 'heading1' ? 16 : blk.type === 'heading2' ? 13 : 10.5;
    const lineH = size * 1.38;
    const font = blk.type === 'heading1' || blk.type === 'heading2' || blk.bold ? fontBold : fontRegular;
    const gapAfter = blk.type === 'heading1' ? 10 : blk.type === 'heading2' ? 8 : 6;
    const wrapped = wrapParagraph(blk.text, font, size);

    if (blk.type === 'heading1' || blk.type === 'heading2') {
      cursorY -= 4;
    }

    for (const line of wrapped) {
      ensureSpace(lineH);
      if (line) {
        page.drawText(line, {
          x: marginX,
          y: cursorY - size,
          size,
          font,
          color: rgb(0.1, 0.1, 0.1)
        });
      }
      cursorY -= lineH;
    }
    cursorY -= gapAfter;
  }

  const outBytes = await pdfDoc.save();
  return new Blob([outBytes], { type: 'application/pdf' });
}

// --- Parser CSV RFC-4180 (soporta ',' y ';') ---
function parseCsvText(rawText) {
  const text = rawText.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  const firstLine = text.split('\n')[0] || '';
  const semiCount = (firstLine.match(/;/g) || []).length;
  const commaCount = (firstLine.match(/,/g) || []).length;
  const delim = semiCount > commaCount ? ';' : ',';

  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === delim) {
      row.push(field);
      field = '';
    } else if (ch === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows.filter((r) => r.some((cell) => cell !== ''));
}

function rowsToCsvBlob(rows) {
  const lines = rows.map((r) =>
    r
      .map((val) => {
        const s = String(val ?? '');
        return /[",\n\r;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
      })
      .join(',')
  );
  return new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
}

function colIndexToLetter(idx) {
  let n = idx + 1;
  let s = '';
  while (n > 0) {
    const rem = (n - 1) % 26;
    s = String.fromCharCode(65 + rem) + s;
    n = Math.floor((n - 1) / 26);
  }
  return s;
}

function colLettersToIndex(letters) {
  let idx = 0;
  for (const ch of letters.toUpperCase()) {
    idx = idx * 26 + (ch.charCodeAt(0) - 64);
  }
  return idx - 1;
}

async function rowsToXlsxBlob(rows) {
  const zip = new JSZip();

  const sheetRowsXml = rows
    .map((r, rIdx) => {
      const cellsXml = r
        .map((val, cIdx) => {
          const ref = `${colIndexToLetter(cIdx)}${rIdx + 1}`;
          const strVal = String(val ?? '');
          const trimmed = strVal.trim();
          const isNum = trimmed !== '' && /^-?\d+(\.\d+)?$/.test(trimmed);
          if (isNum) {
            return `<c r="${ref}"><v>${trimmed}</v></c>`;
          }
          return `<c r="${ref}" t="inlineStr"><is><t xml:space="preserve">${escXml(strVal)}</t></is></c>`;
        })
        .join('');
      return `<row r="${rIdx + 1}">${cellsXml}</row>`;
    })
    .join('\n');

  zip.file(
    '[Content_Types].xml',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
</Types>`
  );

  zip.file(
    '_rels/.rels',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`
  );

  zip.file(
    'xl/_rels/workbook.xml.rels',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`
  );

  zip.file(
    'xl/styles.xml',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <fonts count="1"><font><sz val="11"/><name val="Calibri"/></font></fonts>
  <fills count="1"><fill><patternFill patternType="none"/></fill></fills>
  <borders count="1"><border/></borders>
  <cellXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellXfs>
</styleSheet>`
  );

  zip.file(
    'xl/workbook.xml',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets><sheet name="Datos" sheetId="1" r:id="rId1"/></sheets>
</workbook>`
  );

  zip.file(
    'xl/worksheets/sheet1.xml',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <sheetData>
    ${sheetRowsXml}
  </sheetData>
</worksheet>`
  );

  return await zip.generateAsync({
    type: 'blob',
    mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    compression: 'DEFLATE',
    compressionOptions: { level: 9 }
  });
}

async function parseXlsxRows(file) {
  const zip = await JSZip.loadAsync(file);
  const parser = new DOMParser();

  const sharedStrings = [];
  const ssFile = zip.file('xl/sharedStrings.xml');
  if (ssFile) {
    const ssXml = parser.parseFromString(await ssFile.async('text'), 'application/xml');
    const siList = Array.from(ssXml.getElementsByTagName('si'));
    for (const si of siList) {
      const tList = Array.from(si.getElementsByTagName('t'));
      sharedStrings.push(tList.map((n) => n.textContent || '').join(''));
    }
  }

  const sheetPaths = Object.keys(zip.files)
    .filter((k) => /^xl\/worksheets\/sheet\d+\.xml$/i.test(k))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

  if (!sheetPaths.length) throw new Error('El archivo XLSX no contiene hojas legibles.');
  const sheetXml = parser.parseFromString(await zip.file(sheetPaths[0]).async('text'), 'application/xml');
  const rowNodes = Array.from(sheetXml.getElementsByTagName('row'));
  const rows = [];

  for (const rNode of rowNodes) {
    const rowArr = [];
    const cNodes = Array.from(rNode.getElementsByTagName('c'));
    for (const cNode of cNodes) {
      const ref = cNode.getAttribute('r') || '';
      const m = ref.match(/^([A-Za-z]+)\d+$/);
      const colIdx = m ? colLettersToIndex(m[1]) : rowArr.length;
      while (rowArr.length < colIdx) rowArr.push('');

      const t = cNode.getAttribute('t') || '';
      let val = '';
      if (t === 's') {
        const idx = parseInt(cNode.getElementsByTagName('v')[0]?.textContent || '-1', 10);
        val = idx >= 0 && idx < sharedStrings.length ? sharedStrings[idx] : '';
      } else if (t === 'inlineStr') {
        const tNodes = Array.from(cNode.getElementsByTagName('t'));
        val = tNodes.map((n) => n.textContent || '').join('');
      } else {
        val = cNode.getElementsByTagName('v')[0]?.textContent || '';
      }
      rowArr[colIdx] = val;
    }
    rows.push(rowArr);
  }
  return rows;
}

function rowsToJsonBlob(rows) {
  if (!rows.length) return new Blob(['[]'], { type: 'application/json;charset=utf-8' });
  const headers = rows[0].map((h, i) => (String(h || '').trim() || `col_${i + 1}`));
  const items = rows.slice(1).map((r) => {
    const obj = {};
    headers.forEach((h, i) => {
      obj[h] = r[i] ?? '';
    });
    return obj;
  });
  return new Blob([JSON.stringify(items, null, 2)], { type: 'application/json;charset=utf-8' });
}

function jsonTextToRows(rawText) {
  const parsed = JSON.parse(rawText);
  const arr = Array.isArray(parsed) ? parsed : [parsed];
  if (!arr.length) return [];
  if (Array.isArray(arr[0])) return arr;
  const headers = [];
  const seen = new Set();
  for (const item of arr) {
    if (item && typeof item === 'object') {
      for (const k of Object.keys(item)) {
        if (!seen.has(k)) {
          seen.add(k);
          headers.push(k);
        }
      }
    }
  }
  const rows = [headers];
  for (const item of arr) {
    rows.push(
      headers.map((h) => {
        const v = item?.[h];
        return v !== null && typeof v === 'object' ? JSON.stringify(v) : (v ?? '');
      })
    );
  }
  return rows;
}

export function initConverter(getLang) {
  const dropzone = document.getElementById('conv-dropzone');
  const dropTitle = document.getElementById('conv-drop-title');
  const fileInput = document.getElementById('conv-file-input');
  const fileCornerBadge = document.getElementById('conv-file-corner-badge');
  const actionFeedback = document.getElementById('conv-action-feedback');
  const clearBtn = document.getElementById('conv-clear-btn');

  const detectedTypeEl = document.getElementById('conv-detected-type');
  const fileNameEl = document.getElementById('conv-file-name');

  const targetWrap = document.getElementById('conv-target-wrap');
  const targetSelect = document.getElementById('conv-target-select');
  const runBtn = document.getElementById('conv-run-btn');
  const runBtnSpan = runBtn?.querySelector('span');
  const statusText = document.getElementById('conv-status-text');
  const progressPct = document.getElementById('conv-progress-pct');
  const progressFill = document.getElementById('conv-progress-fill');

  const statOrigVal = document.getElementById('conv-stat-orig-val');
  const statDestVal = document.getElementById('conv-stat-dest-val');
  const statNewVal = document.getElementById('conv-stat-new-val');
  const noteEl = document.getElementById('conv-note');
  const previewBtn = document.getElementById('conv-preview-btn');
  const downloadBtn = document.getElementById('conv-download-btn');

  const formatsBtn = document.getElementById('conv-formats-btn');
  const formatsPopover = document.getElementById('conv-formats-popover');
  const formatsClose = document.getElementById('conv-formats-close');

  const previewModal = document.getElementById('conv-preview-modal');
  const modalTitle = document.getElementById('conv-modal-title');
  const modalStats = document.getElementById('conv-modal-stats');
  const modalImg = document.getElementById('conv-modal-img');
  const modalClose = document.getElementById('conv-modal-close');
  const modalNav = document.getElementById('conv-modal-nav');
  const modalPrev = document.getElementById('conv-modal-prev');
  const modalNext = document.getElementById('conv-modal-next');
  const modalCounter = document.getElementById('conv-modal-counter');
  const modalDownload = document.getElementById('conv-modal-download');

  let selectedFiles = [];
  let sourceKind = null;
  let lastResultBlob = null;
  let lastResultFilename = '';
  let previewItems = []; // [{ name, url, info }]
  let previewIdx = 0;

  function t(key, vars = {}) {
    const lang = getLang();
    let str = convTranslations[lang]?.[key] || convTranslations.es[key] || key;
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

  function setRunBtnLabel(text) {
    if (runBtnSpan) runBtnSpan.textContent = text;
    else runBtn.textContent = text;
  }

  function clearPreviewItems() {
    previewItems.forEach((item) => {
      if (item.url) URL.revokeObjectURL(item.url);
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
    modalImg.src = item.url;
    modalTitle.textContent = item.name;
    modalStats.textContent = item.info || '';

    const multi = previewItems.length > 1;
    modalNav?.classList.toggle('hidden-el', !multi);
    if (multi && modalCounter) {
      modalCounter.textContent = `${previewIdx + 1} / ${previewItems.length}`;
    }
  }

  function detectKind(files) {
    const exts = files.map((f) => splitBaseAndExt(f.name).ext);
    if (exts.every((e) => IMAGE_EXTS.has(e))) return 'image';
    if (files.length > 1) return 'mixed';
    const ext = exts[0];
    if (ext === 'htm') return 'html';
    if (TARGET_MATRIX[ext]) return ext;
    return 'unsupported';
  }

  function getSelectedTarget() {
    return targetSelect?.value || null;
  }

  function getConversionHint(kind, target) {
    if (!kind || !target) return t('conv-hint-idle');
    if (kind === 'pdf' && target === 'docx') return t('conv-hint-pdf-docx');
    if (kind === 'pdf' && (target === 'png' || target === 'jpg' || target === 'webp')) return t('conv-hint-pdf-img');
    if (kind === 'pdf' && target === 'txt') return t('conv-hint-pdf-txt');
    if (kind === 'docx' && target === 'pdf') return t('conv-hint-docx-pdf');
    if (kind === 'docx' && target === 'txt') return t('conv-hint-docx-txt');
    if (kind === 'docx' && target === 'html') return t('conv-hint-docx-html');
    if (kind === 'pptx' && target === 'pdf') return t('conv-hint-pptx-pdf');
    if (kind === 'pptx' && target === 'txt') return t('conv-hint-pptx-txt');
    if (kind === 'image' && target === 'pdf') return t('conv-hint-img-pdf');
    if (kind === 'image') return t('conv-hint-img');
    if (kind === 'csv' || kind === 'xlsx' || kind === 'json') return t('conv-hint-table');
    return t('conv-hint-text');
  }

  function getUniformImageExt(files) {
    if (!files?.length) return null;
    const exts = files.map((f) => {
      const ext = splitBaseAndExt(f.name).ext;
      return ext === 'jpeg' ? 'jpg' : ext;
    });
    const first = exts[0];
    return exts.every((e) => e === first) ? first : null;
  }

  function renderTargetOptions(kind, excludeExt) {
    const lang = getLang();
    const rawList = kind ? TARGET_MATRIX[kind] || [] : [];
    const filtered = rawList.filter((opt) => !excludeExt || opt.value !== excludeExt);
    const enabled = Boolean(kind && filtered.length);

    targetWrap?.classList.toggle('is-disabled', !enabled);
    if (!targetSelect) return;

    if (!enabled) {
      targetSelect.innerHTML = '<option value="">—</option>';
      targetSelect.disabled = true;
      return;
    }

    targetSelect.innerHTML = filtered
      .map((opt) => {
        const label = lang === 'en' ? opt.en : opt.es;
        return `<option value="${opt.value}">${label}</option>`;
      })
      .join('');
    targetSelect.disabled = false;
    targetSelect.selectedIndex = 0;
  }

  function handleFiles(fileList) {
    const files = Array.from(fileList || []);
    if (!files.length) return;

    const kind = detectKind(files);
    if (kind === 'mixed' || kind === 'unsupported') {
      clearSelection();
      if (actionFeedback) {
        actionFeedback.textContent = kind === 'mixed' ? t('conv-err-mixed') : t('conv-err-unsupported');
        actionFeedback.classList.add('is-error');
      }
      return;
    }

    actionFeedback?.classList.remove('is-error');
    clearPreviewItems();
    selectedFiles = files;
    sourceKind = kind;
    const totalBytes = files.reduce((acc, f) => acc + f.size, 0);
    const sizeTxt = formatSize(totalBytes);
    const { ext: firstExt } = splitBaseAndExt(files[0].name);
    const srcExtUpper = (firstExt || kind).toUpperCase();

    const badgeLabel = files.length === 1 ? srcExtUpper : `${files.length} IMG`;
    const displayName = files.length === 1 ? files[0].name : `${files[0].name} (+${files.length - 1})`;

    const excludeExt = kind === 'image' ? getUniformImageExt(files) : kind;
    renderTargetOptions(kind, excludeExt);
    const target = getSelectedTarget();

    detectedTypeEl.textContent = badgeLabel;
    detectedTypeEl.classList.add('is-loaded');
    fileNameEl.textContent = displayName;
    dropzone.classList.add('has-file');
    dropTitle.textContent = displayName;
    fileCornerBadge.className = 'link-corner-badge is-success';
    fileCornerBadge.textContent = `${badgeLabel} · ${sizeTxt}`;
    clearBtn.classList.remove('hidden-el');

    lastResultBlob = null;
    lastResultFilename = '';
    runBtn.disabled = false;
    setRunBtnLabel(t('conv-btn-run'));
    downloadBtn.disabled = true;
    downloadBtn.classList.remove('is-ready');

    statOrigVal.textContent = `${srcExtUpper}`;
    statDestVal.textContent = target ? target.toUpperCase() : '—';
    statNewVal.textContent = '—';

    const hint = getConversionHint(kind, target);
    if (actionFeedback) actionFeedback.textContent = hint;
    noteEl.textContent = hint;
    setProgress(0, t('conv-status-ready'));
  }

  function clearSelection(e) {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    clearPreviewItems();
    selectedFiles = [];
    sourceKind = null;
    lastResultBlob = null;
    lastResultFilename = '';
    fileInput.value = '';
    actionFeedback?.classList.remove('is-error');
    dropzone.classList.remove('has-file');
    dropTitle.textContent = t('conv-drop-title');
    fileCornerBadge.className = 'link-corner-badge hidden-el';
    fileCornerBadge.textContent = '';
    clearBtn.classList.add('hidden-el');

    renderTargetOptions(null, '');
    detectedTypeEl.textContent = t('conv-type-idle');
    detectedTypeEl.classList.remove('is-loaded');
    fileNameEl.textContent = t('conv-no-file');
    statOrigVal.textContent = '—';
    statDestVal.textContent = '—';
    statNewVal.textContent = '—';
    if (actionFeedback) actionFeedback.textContent = t('conv-hint-idle');
    noteEl.textContent = t('conv-hint-idle');
    runBtn.disabled = true;
    setRunBtnLabel(t('conv-btn-run'));
    downloadBtn.disabled = true;
    downloadBtn.classList.remove('is-ready');
    setProgress(0, t('conv-status-idle'));
  }

  async function renderPdfPagesForPreview(pdfBytes, maxPages = 6) {
    const doc = await pdfjsLib.getDocument({ data: pdfBytes.slice(), verbosity: 0 }).promise;
    const count = Math.min(doc.numPages, maxPages);
    const pgLbl = t('page-label');
    for (let p = 1; p <= count; p++) {
      const page = await doc.getPage(p);
      const baseVp = page.getViewport({ scale: 1.0 });
      const scale = Math.min(1.5, Math.max(0.5, 1100 / Math.max(baseVp.width, baseVp.height, 1)));
      const vp = page.getViewport({ scale });
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(vp.width));
      canvas.height = Math.max(1, Math.round(vp.height));
      const ctx = canvas.getContext('2d', { alpha: false });
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      await page.render({ canvasContext: ctx, viewport: vp }).promise;
      page.cleanup();
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.86));
      if (blob) {
        previewItems.push({
          name: `${pgLbl} ${p} / ${doc.numPages}`,
          url: URL.createObjectURL(blob),
          info: `${canvas.width}×${canvas.height} px`
        });
      }
    }
    await doc.destroy();
  }

  async function renderPageToJpgBytes(page, scale = 1.65) {
    const baseVp = page.getViewport({ scale: 1.0 });
    const clampedScale = Math.min(scale, 2200 / Math.max(baseVp.width, baseVp.height, 1));
    const vp = page.getViewport({ scale: Math.max(1.0, clampedScale) });
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(vp.width));
    canvas.height = Math.max(1, Math.round(vp.height));
    const ctx = canvas.getContext('2d', { alpha: false });
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    await page.render({ canvasContext: ctx, viewport: vp }).promise;
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.88));
    return {
      jpgBytes: new Uint8Array(await blob.arrayBuffer()),
      blob,
      width: canvas.width,
      height: canvas.height
    };
  }

  function extractStructuredPdfLines(items) {
    const valid = items
      .filter((it) => typeof it.str === 'string' && it.str.length > 0 && Array.isArray(it.transform))
      .map((it) => {
        const h = Math.max(6, Math.abs(it.transform[3]) || Math.abs(it.height) || 11);
        return {
          str: it.str,
          x: it.transform[4] || 0,
          y: it.transform[5] || 0,
          w: Math.max(0, it.width || 0),
          h,
          hasEOL: Boolean(it.hasEOL)
        };
      });

    if (!valid.length) return { lines: [], bodySize: 11 };

    const heights = valid.map((v) => v.h).sort((a, b) => a - b);
    const bodySize = heights[Math.floor(heights.length / 2)] || 11;

    valid.sort((a, b) => {
      const dy = b.y - a.y;
      if (Math.abs(dy) > Math.max(2.5, Math.min(a.h, b.h) * 0.45)) return dy;
      return a.x - b.x;
    });

    const lines = [];
    for (const item of valid) {
      const last = lines[lines.length - 1];
      const tol = last ? Math.max(2.8, Math.min(last.h, item.h) * 0.48) : 0;
      if (last && Math.abs(last.y - item.y) <= tol) {
        const gap = item.x - last.endX;
        const needsSpace =
          gap > item.h * 0.22 && !last.text.endsWith(' ') && !item.str.startsWith(' ');
        last.text += (needsSpace ? ' ' : '') + item.str;
        last.endX = Math.max(last.endX, item.x + item.w);
        last.h = Math.max(last.h, item.h);
      } else {
        lines.push({
          y: item.y,
          endX: item.x + item.w,
          h: item.h,
          text: item.str
        });
      }
    }
    return { lines, bodySize };
  }

  // --- Conversiones desde PDF ---
  async function convertPdf(file, target) {
    setProgress(5, t('status-reading'));
    const origBytes = new Uint8Array(await file.arrayBuffer());
    const { base } = splitBaseAndExt(file.name);
    const doc = await pdfjsLib.getDocument({ data: origBytes, verbosity: 0 }).promise;
    const total = doc.numPages;

    try {
      if (target === 'txt') {
        const pageTexts = [];
        for (let p = 1; p <= total; p++) {
          setProgress(10 + (p / total) * 80, t('status-page', { i: p, n: total }));
          const page = await doc.getPage(p);
          const content = await page.getTextContent();
          const { lines } = extractStructuredPdfLines(content.items);
          page.cleanup();
          pageTexts.push(`--- ${t('page-label')} ${p} ---\n${lines.map((l) => l.text.trimEnd()).join('\n')}`);
        }
        return {
          blob: new Blob([pageTexts.join('\n\n')], { type: 'text/plain;charset=utf-8' }),
          filename: `${base}.txt`
        };
      }

      if (target === 'png' || target === 'jpg' || target === 'webp') {
        const mime = target === 'png' ? 'image/png' : target === 'webp' ? 'image/webp' : 'image/jpeg';
        const zip = total > 1 ? new JSZip() : null;
        let singleBlob = null;

        for (let p = 1; p <= total; p++) {
          setProgress(10 + (p / total) * 78, t('status-page', { i: p, n: total }));
          const page = await doc.getPage(p);
          const baseVp = page.getViewport({ scale: 1.0 });
          const scale = Math.min(2.0, 2400 / Math.max(baseVp.width, baseVp.height, 1));
          const vp = page.getViewport({ scale: Math.max(1.2, scale) });
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(vp.width));
          canvas.height = Math.max(1, Math.round(vp.height));
          const ctx = canvas.getContext('2d', { alpha: false });
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          await page.render({ canvasContext: ctx, viewport: vp }).promise;
          page.cleanup();

          const blob = await new Promise((resolve) => canvas.toBlob(resolve, mime, 0.92));
          if (previewItems.length < 12) {
            previewItems.push({
              name: `${base}_p${String(p).padStart(2, '0')}.${target}`,
              url: URL.createObjectURL(blob),
              info: `${canvas.width}×${canvas.height} px`
            });
          }
          if (zip) {
            zip.file(`${base}_p${String(p).padStart(2, '0')}.${target}`, await blob.arrayBuffer());
          } else {
            singleBlob = blob;
          }
        }

        if (zip) {
          setProgress(92, t('status-building'));
          const zipBlob = await zip.generateAsync({
            type: 'blob',
            compression: 'DEFLATE',
            compressionOptions: { level: 9 }
          });
          return { blob: zipBlob, filename: `${base}_${target}.zip` };
        }
        return { blob: singleBlob, filename: `${base}.${target}` };
      }

      // PDF -> DOCX (texto estructurado + respaldo imagen en páginas escaneadas)
      const blocks = [];
      for (let p = 1; p <= total; p++) {
        setProgress(10 + (p / total) * 74, t('status-page', { i: p, n: total }));
        const page = await doc.getPage(p);
        const content = await page.getTextContent();
        const { lines, bodySize } = extractStructuredPdfLines(content.items);
        const joinedChars = lines.map((l) => l.text.trim()).join('').length;

        if (p <= 4) {
          const thumb = await renderPageToJpgBytes(page, 1.35);
          previewItems.push({
            name: `${t('page-label')} ${p} / ${total}`,
            url: URL.createObjectURL(thumb.blob),
            info: `${thumb.width}×${thumb.height} px`
          });
          if (joinedChars < 12) {
            blocks.push({
              type: 'image',
              jpgBytes: thumb.jpgBytes,
              widthPx: thumb.width,
              heightPx: thumb.height
            });
          }
        } else if (joinedChars < 12) {
          const rendered = await renderPageToJpgBytes(page, 1.65);
          blocks.push({
            type: 'image',
            jpgBytes: rendered.jpgBytes,
            widthPx: rendered.width,
            heightPx: rendered.height
          });
        }

        if (joinedChars >= 12) {
          let currentPara = '';
          let currentType = 'paragraph';
          let prevY = null;
          let prevH = bodySize;

          const flushPara = () => {
            if (currentPara.trim()) {
              blocks.push({ type: currentType, text: currentPara.trim() });
            }
            currentPara = '';
            currentType = 'paragraph';
          };

          for (const ln of lines) {
            const txt = ln.text.trim();
            if (!txt) {
              flushPara();
              continue;
            }
            const isHeading = ln.h >= bodySize * 1.28 && txt.length <= 160;
            const kind = isHeading ? (ln.h >= bodySize * 1.55 ? 'heading1' : 'heading2') : 'paragraph';
            const bigGap = prevY !== null && Math.abs(prevY - ln.y) > Math.max(prevH, ln.h) * 1.75;

            if (kind !== 'paragraph' || currentType !== kind || bigGap) {
              flushPara();
              currentType = kind;
              currentPara = txt;
            } else {
              const joiner = currentPara.endsWith('-') ? '' : ' ';
              currentPara = currentPara.endsWith('-')
                ? currentPara.slice(0, -1) + txt
                : currentPara + joiner + txt;
            }
            prevY = ln.y;
            prevH = ln.h;
          }
          flushPara();
        }

        if (p < total) {
          blocks.push({ type: 'pageBreak' });
        }
        page.cleanup();
      }

      setProgress(90, t('status-building'));
      const docxBlob = await buildDocxBlob(blocks.length ? blocks : [{ type: 'paragraph', text: '' }]);
      return { blob: docxBlob, filename: `${base}.docx` };
    } finally {
      await doc.destroy();
    }
  }

  // --- Conversiones desde DOCX ---
  async function parseDocxBlocks(file) {
    const zip = await JSZip.loadAsync(file);
    const docEntry = zip.file('word/document.xml');
    if (!docEntry) throw new Error('El DOCX no contiene word/document.xml válido.');
    const parser = new DOMParser();
    const docXml = parser.parseFromString(await docEntry.async('text'), 'application/xml');

    const relMap = {};
    const relEntry = zip.file('word/_rels/document.xml.rels');
    if (relEntry) {
      const relXml = parser.parseFromString(await relEntry.async('text'), 'application/xml');
      for (const r of Array.from(relXml.getElementsByTagName('Relationship'))) {
        const id = r.getAttribute('Id');
        const tgt = r.getAttribute('Target');
        if (id && tgt) {
          relMap[id] = tgt.startsWith('word/') ? tgt : `word/${tgt.replace(/^\/+/, '')}`;
        }
      }
    }

    const body = docXml.getElementsByTagNameNS('*', 'body')[0] || docXml.getElementsByTagName('w:body')[0];
    if (!body) return [];
    const blocks = [];

    const extractPara = (pNode) => {
      const pStyle =
        pNode.getElementsByTagNameNS('*', 'pStyle')[0]?.getAttribute('w:val') ||
        pNode.getElementsByTagNameNS('*', 'pStyle')[0]?.getAttribute('val') ||
        '';
      const styleLow = pStyle.toLowerCase();
      let type = 'paragraph';
      if (styleLow.includes('heading1') || styleLow.includes('titulo1') || styleLow === 'title') {
        type = 'heading1';
      } else if (styleLow.includes('heading') || styleLow.includes('titulo') || styleLow.includes('subtitle')) {
        type = 'heading2';
      }

      const runs = Array.from(pNode.getElementsByTagNameNS('*', 'r'));
      let text = '';
      let hasBold = false;
      for (const r of runs) {
        if (r.getElementsByTagNameNS('*', 'b').length > 0) hasBold = true;
        for (const ch of Array.from(r.childNodes)) {
          const ln = ch.localName;
          if (ln === 't') text += ch.textContent || '';
          else if (ln === 'tab') text += '    ';
          else if (ln === 'br') text += '\n';
        }
      }

      if (text.trim()) {
        blocks.push({ type, text: text.trimEnd(), bold: hasBold && type === 'paragraph' });
      }

      // Buscar imágenes embebidas en este párrafo
      const blips = Array.from(pNode.getElementsByTagNameNS('*', 'blip'));
      return blips
        .map((b) => b.getAttribute('r:embed') || b.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'embed'))
        .filter(Boolean);
    };

    const appendMediaIds = async (rIds) => {
      for (const rId of rIds) {
        const mediaPath = relMap[rId];
        const mFile = mediaPath ? zip.file(mediaPath) : null;
        if (!mFile) continue;
        const ext = splitBaseAndExt(mediaPath).ext;
        const raw = new Uint8Array(await mFile.async('arraybuffer'));
        if (ext === 'png' || ext === 'jpg' || ext === 'jpeg') {
          blocks.push({
            type: 'image',
            imgBytes: raw,
            imgKind: ext === 'png' ? 'png' : 'jpg',
            mime: getMime(ext)
          });
        } else if (IMAGE_EXTS.has(ext)) {
          try {
            const { blob } = await transcodeImageBytes(raw.buffer, ext, 'png');
            blocks.push({
              type: 'image',
              imgBytes: new Uint8Array(await blob.arrayBuffer()),
              imgKind: 'png',
              mime: 'image/png'
            });
          } catch {
            // ignorar formatos embebidos no soportados
          }
        }
      }
    };

    for (const child of Array.from(body.childNodes)) {
      if (child.localName === 'p') {
        const rIds = extractPara(child);
        await appendMediaIds(rIds);
      } else if (child.localName === 'tbl') {
        const trs = Array.from(child.getElementsByTagNameNS('*', 'tr'));
        for (const tr of trs) {
          const tcs = Array.from(tr.getElementsByTagNameNS('*', 'tc'));
          const rowText = tcs
            .map((tc) =>
              Array.from(tc.getElementsByTagNameNS('*', 't'))
                .map((n) => n.textContent || '')
                .join('')
                .trim()
            )
            .join('  |  ');
          if (rowText.trim()) {
            blocks.push({ type: 'paragraph', text: rowText });
          }
        }
      }
    }

    return blocks;
  }

  async function convertDocx(file, target) {
    setProgress(15, t('status-reading'));
    const blocks = await parseDocxBlocks(file);
    const { base } = splitBaseAndExt(file.name);

    if (target === 'txt') {
      const txt = blocks
        .filter((b) => b.type !== 'image' && b.type !== 'pageBreak')
        .map((b) => b.text)
        .join('\n\n');
      return {
        blob: new Blob([txt], { type: 'text/plain;charset=utf-8' }),
        filename: `${base}.txt`
      };
    }

    if (target === 'html') {
      setProgress(65, t('status-building'));
      const htmlParts = blocks.map((b) => {
        if (b.type === 'image' && b.imgBytes) {
          let bin = '';
          for (let i = 0; i < b.imgBytes.length; i++) bin += String.fromCharCode(b.imgBytes[i]);
          const b64 = btoa(bin);
          return `<p><img src="data:${b.mime};base64,${b64}" style="max-width:100%;height:auto;" /></p>`;
        }
        if (b.type === 'heading1') return `<h1>${escHtml(b.text)}</h1>`;
        if (b.type === 'heading2') return `<h2>${escHtml(b.text)}</h2>`;
        const content = escHtml(b.text).replace(/\n/g, '<br/>');
        return `<p>${b.bold ? `<strong>${content}</strong>` : content}</p>`;
      });
      const fullHtml = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${escHtml(base)}</title>
<style>body{font-family:system-ui,-apple-system,sans-serif;max-width:820px;margin:40px auto;padding:0 20px;line-height:1.6;color:#1a1a1a}h1,h2{line-height:1.25}</style>
</head>
<body>
${htmlParts.join('\n')}
</body>
</html>`;
      return {
        blob: new Blob([fullHtml], { type: 'text/html;charset=utf-8' }),
        filename: `${base}.html`
      };
    }

    // DOCX -> PDF
    setProgress(55, t('status-building'));
    const pdfBlob = await buildPdfFromBlocks(blocks, false);
    setProgress(85, t('status-rendering-preview'));
    try {
      await renderPdfPagesForPreview(new Uint8Array(await pdfBlob.arrayBuffer()), 6);
    } catch {
      // opcional
    }
    return { blob: pdfBlob, filename: `${base}.pdf` };
  }

  // --- Conversiones desde PPTX ---
  async function convertPptx(file, target) {
    setProgress(10, t('status-reading'));
    const zip = await JSZip.loadAsync(file);
    const parser = new DOMParser();
    const { base } = splitBaseAndExt(file.name);

    const slidePaths = Object.keys(zip.files)
      .filter((k) => /^ppt\/slides\/slide\d+\.xml$/i.test(k))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

    if (!slidePaths.length) throw new Error('No se encontraron diapositivas en el PPTX.');

    if (target === 'txt') {
      const chunks = [];
      for (let i = 0; i < slidePaths.length; i++) {
        setProgress(15 + ((i + 1) / slidePaths.length) * 75, t('status-slide', { i: i + 1, n: slidePaths.length }));
        const xml = parser.parseFromString(await zip.file(slidePaths[i]).async('text'), 'application/xml');
        const paras = Array.from(xml.getElementsByTagNameNS('*', 'p'));
        const lines = paras
          .map((p) =>
            Array.from(p.getElementsByTagNameNS('*', 't'))
              .map((n) => n.textContent || '')
              .join('')
              .trim()
          )
          .filter(Boolean);
        chunks.push(`--- Diapositiva ${i + 1} ---\n${lines.join('\n')}`);
      }
      return {
        blob: new Blob([chunks.join('\n\n')], { type: 'text/plain;charset=utf-8' }),
        filename: `${base}.txt`
      };
    }

    // PPTX -> PDF
    const blocks = [];
    for (let i = 0; i < slidePaths.length; i++) {
      setProgress(15 + ((i + 1) / slidePaths.length) * 65, t('status-slide', { i: i + 1, n: slidePaths.length }));
      const slidePath = slidePaths[i];
      const xml = parser.parseFromString(await zip.file(slidePath).async('text'), 'application/xml');
      blocks.push({ type: 'heading2', text: `Diapositiva ${i + 1}` });

      const paras = Array.from(xml.getElementsByTagNameNS('*', 'p'));
      let firstLineDone = false;
      for (const p of paras) {
        const line = Array.from(p.getElementsByTagNameNS('*', 't'))
          .map((n) => n.textContent || '')
          .join('')
          .trim();
        if (!line) continue;
        blocks.push({ type: !firstLineDone ? 'heading1' : 'paragraph', text: line });
        firstLineDone = true;
      }

      // Buscar imágenes asociadas a la diapositiva
      const slideName = slidePath.split('/').pop();
      const relFile = zip.file(`ppt/slides/_rels/${slideName}.rels`);
      if (relFile) {
        const relXml = parser.parseFromString(await relFile.async('text'), 'application/xml');
        for (const r of Array.from(relXml.getElementsByTagName('Relationship'))) {
          const tgt = r.getAttribute('Target') || '';
          if (!/\.(png|jpg|jpeg|webp)$/i.test(tgt)) continue;
          const resolved = tgt.replace(/^\.\.\//, 'ppt/');
          const imgEntry = zip.file(resolved);
          if (!imgEntry) continue;
          const raw = new Uint8Array(await imgEntry.async('arraybuffer'));
          const ext = splitBaseAndExt(resolved).ext;
          if (ext === 'png' || ext === 'jpg' || ext === 'jpeg') {
            blocks.push({ type: 'image', imgBytes: raw, imgKind: ext === 'png' ? 'png' : 'jpg' });
          } else {
            try {
              const { blob } = await transcodeImageBytes(raw.buffer, ext, 'jpg');
              blocks.push({ type: 'image', imgBytes: new Uint8Array(await blob.arrayBuffer()), imgKind: 'jpg' });
            } catch {
              // ignorar
            }
          }
        }
      }

      if (i < slidePaths.length - 1) blocks.push({ type: 'pageBreak' });
    }

    setProgress(85, t('status-building'));
    const pdfBlob = await buildPdfFromBlocks(blocks, true);
    setProgress(92, t('status-rendering-preview'));
    try {
      await renderPdfPagesForPreview(new Uint8Array(await pdfBlob.arrayBuffer()), 6);
    } catch {
      // opcional
    }
    return { blob: pdfBlob, filename: `${base}.pdf` };
  }

  // --- Conversiones desde Imágenes ---
  async function convertImages(files, target) {
    if (target === 'pdf') {
      const pdfDoc = await PDFDocument.create();
      for (let i = 0; i < files.length; i++) {
        setProgress(10 + ((i + 1) / files.length) * 75, t('status-image', { i: i + 1, n: files.length }));
        const file = files[i];
        const { ext } = splitBaseAndExt(file.name);
        const rawBuf = await file.arrayBuffer();

        let embedded;
        let previewUrl = '';
        let w = 0;
        let h = 0;

        if (ext === 'jpg' || ext === 'jpeg') {
          embedded = await pdfDoc.embedJpg(rawBuf);
          w = embedded.width;
          h = embedded.height;
          previewUrl = URL.createObjectURL(new Blob([rawBuf], { type: 'image/jpeg' }));
        } else if (ext === 'png') {
          embedded = await pdfDoc.embedPng(rawBuf);
          w = embedded.width;
          h = embedded.height;
          previewUrl = URL.createObjectURL(new Blob([rawBuf], { type: 'image/png' }));
        } else {
          const { blob, width, height } = await transcodeImageBytes(rawBuf, ext, 'png', 0.94);
          embedded = await pdfDoc.embedPng(await blob.arrayBuffer());
          w = width;
          h = height;
          previewUrl = URL.createObjectURL(blob);
        }

        const page = pdfDoc.addPage([w, h]);
        page.drawImage(embedded, { x: 0, y: 0, width: w, height: h });
        previewItems.push({
          name: file.name,
          url: previewUrl,
          info: `${w}×${h} px`
        });
      }

      setProgress(92, t('status-building'));
      const bytes = await pdfDoc.save();
      const outName = files.length === 1 ? `${splitBaseAndExt(files[0].name).base}.pdf` : 'imagenes.pdf';
      return { blob: new Blob([bytes], { type: 'application/pdf' }), filename: outName };
    }

    // Imagen -> PNG / JPG / WEBP
    const zip = files.length > 1 ? new JSZip() : null;
    let singleBlob = null;
    let singleName = '';

    for (let i = 0; i < files.length; i++) {
      setProgress(10 + ((i + 1) / files.length) * 78, t('status-image', { i: i + 1, n: files.length }));
      const file = files[i];
      const { base, ext } = splitBaseAndExt(file.name);
      const { blob, width, height } = await transcodeImageBytes(await file.arrayBuffer(), ext, target, 0.92);
      const outName = `${base}.${target}`;

      previewItems.push({
        name: outName,
        url: URL.createObjectURL(blob),
        info: `${width}×${height} px · ${formatSize(blob.size)}`
      });

      if (zip) {
        zip.file(outName, await blob.arrayBuffer());
      } else {
        singleBlob = blob;
        singleName = outName;
      }
    }

    if (zip) {
      setProgress(92, t('status-building'));
      const zipBlob = await zip.generateAsync({
        type: 'blob',
        compression: 'DEFLATE',
        compressionOptions: { level: 9 }
      });
      return { blob: zipBlob, filename: `imagenes_${target}.zip` };
    }
    return { blob: singleBlob, filename: singleName };
  }

  // --- Conversiones desde TXT / MD / HTML ---
  async function convertTextBased(file, kind, target) {
    setProgress(15, t('status-reading'));
    const raw = await file.text();
    const { base } = splitBaseAndExt(file.name);

    const htmlToBlocks = (htmlStr) => {
      const doc = new DOMParser().parseFromString(htmlStr, 'text/html');
      const out = [];
      const walk = (el) => {
        for (const ch of Array.from(el.children || [])) {
          const tag = ch.tagName.toLowerCase();
          if (tag === 'script' || tag === 'style') continue;
          const txt = (ch.textContent || '').trim();
          if (tag === 'h1' && txt) out.push({ type: 'heading1', text: txt });
          else if ((tag === 'h2' || tag === 'h3') && txt) out.push({ type: 'heading2', text: txt });
          else if ((tag === 'p' || tag === 'li' || tag === 'blockquote' || tag === 'pre') && txt) {
            out.push({ type: 'paragraph', text: tag === 'li' ? `• ${txt}` : txt });
          } else if (ch.children?.length) {
            walk(ch);
          } else if (txt) {
            out.push({ type: 'paragraph', text: txt });
          }
        }
      };
      walk(doc.body);
      if (!out.length && doc.body?.textContent?.trim()) {
        out.push({ type: 'paragraph', text: doc.body.textContent.trim() });
      }
      return out;
    };

    const mdToBlocks = (mdStr) => {
      const lines = mdStr.replace(/\r\n/g, '\n').split('\n');
      const out = [];
      let buf = [];
      const flush = () => {
        if (buf.length) out.push({ type: 'paragraph', text: buf.join('\n') });
        buf = [];
      };
      for (const ln of lines) {
        const tln = ln.trim();
        if (!tln) {
          flush();
          continue;
        }
        if (tln.startsWith('# ')) {
          flush();
          out.push({ type: 'heading1', text: tln.slice(2).trim() });
        } else if (tln.startsWith('## ') || tln.startsWith('### ')) {
          flush();
          out.push({ type: 'heading2', text: tln.replace(/^#{2,3}\s+/, '').trim() });
        } else {
          buf.push(tln.replace(/\*\*(.*?)\*\*/g, '$1'));
        }
      }
      flush();
      return out;
    };

    const blocks =
      kind === 'html'
        ? htmlToBlocks(raw)
        : kind === 'md'
          ? mdToBlocks(raw)
          : raw
              .replace(/\r\n/g, '\n')
              .split(/\n{2,}/)
              .map((p) => ({ type: 'paragraph', text: p.trim() }))
              .filter((b) => b.text);

    if (target === 'txt') {
      const txt = blocks.map((b) => b.text).join('\n\n');
      return { blob: new Blob([txt], { type: 'text/plain;charset=utf-8' }), filename: `${base}.txt` };
    }

    if (target === 'html') {
      const body = blocks
        .map((b) => {
          if (b.type === 'heading1') return `<h1>${escHtml(b.text)}</h1>`;
          if (b.type === 'heading2') return `<h2>${escHtml(b.text)}</h2>`;
          return `<p>${escHtml(b.text).replace(/\n/g, '<br/>')}</p>`;
        })
        .join('\n');
      const html = `<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"/><title>${escHtml(base)}</title><style>body{font-family:system-ui,sans-serif;max-width:820px;margin:40px auto;padding:0 20px;line-height:1.6}</style></head><body>\n${body}\n</body></html>`;
      return { blob: new Blob([html], { type: 'text/html;charset=utf-8' }), filename: `${base}.html` };
    }

    if (target === 'docx') {
      setProgress(65, t('status-building'));
      const docxBlob = await buildDocxBlob(blocks);
      return { blob: docxBlob, filename: `${base}.docx` };
    }

    setProgress(65, t('status-building'));
    const pdfBlob = await buildPdfFromBlocks(blocks, false);
    setProgress(88, t('status-rendering-preview'));
    try {
      await renderPdfPagesForPreview(new Uint8Array(await pdfBlob.arrayBuffer()), 6);
    } catch {
      // opcional
    }
    return { blob: pdfBlob, filename: `${base}.pdf` };
  }

  // --- Conversiones desde CSV / XLSX / JSON ---
  async function convertTabular(file, kind, target) {
    setProgress(15, t('status-reading'));
    const { base } = splitBaseAndExt(file.name);

    let rows;
    if (kind === 'csv') {
      rows = parseCsvText(await file.text());
    } else if (kind === 'xlsx') {
      rows = await parseXlsxRows(file);
    } else {
      rows = jsonTextToRows(await file.text());
    }

    setProgress(65, t('status-building'));
    if (target === 'xlsx') {
      return { blob: await rowsToXlsxBlob(rows), filename: `${base}.xlsx` };
    }
    if (target === 'csv') {
      return { blob: rowsToCsvBlob(rows), filename: `${base}.csv` };
    }
    if (target === 'json') {
      return { blob: rowsToJsonBlob(rows), filename: `${base}.json` };
    }
    if (target === 'txt') {
      const txt = rows.map((r) => r.join('\t')).join('\n');
      return { blob: new Blob([txt], { type: 'text/plain;charset=utf-8' }), filename: `${base}.txt` };
    }

    // Tabla -> PDF
    const blocks = rows.map((r, i) => ({
      type: i === 0 ? 'heading2' : 'paragraph',
      text: r.join('  |  ')
    }));
    const pdfBlob = await buildPdfFromBlocks(blocks, true);
    setProgress(88, t('status-rendering-preview'));
    try {
      await renderPdfPagesForPreview(new Uint8Array(await pdfBlob.arrayBuffer()), 6);
    } catch {
      // opcional
    }
    return { blob: pdfBlob, filename: `${base}.pdf` };
  }

  async function runConversion() {
    if (!selectedFiles.length || !sourceKind) return;
    const target = getSelectedTarget();
    if (!target) return;

    clearPreviewItems();
    runBtn.disabled = true;
    downloadBtn.disabled = true;
    downloadBtn.classList.remove('is-ready');
    setRunBtnLabel(t('conv-btn-running'));

    try {
      let result;
      if (sourceKind === 'pdf') {
        result = await convertPdf(selectedFiles[0], target);
      } else if (sourceKind === 'docx') {
        result = await convertDocx(selectedFiles[0], target);
      } else if (sourceKind === 'pptx') {
        result = await convertPptx(selectedFiles[0], target);
      } else if (sourceKind === 'image') {
        result = await convertImages(selectedFiles, target);
      } else if (sourceKind === 'csv' || sourceKind === 'xlsx' || sourceKind === 'json') {
        result = await convertTabular(selectedFiles[0], sourceKind, target);
      } else {
        result = await convertTextBased(selectedFiles[0], sourceKind, target);
      }

      lastResultBlob = result.blob;
      lastResultFilename = result.filename;

      statNewVal.textContent = formatSize(result.blob.size);
      if (previewItems.length > 0 && previewBtn) {
        previewBtn.disabled = false;
        previewBtn.classList.add('is-ready');
      }
      downloadBtn.disabled = false;
      downloadBtn.classList.add('is-ready');
      setProgress(100, t('status-done'));
    } catch (err) {
      console.error('Conversion error:', err);
      setProgress(0, `Error: ${err.message}`);
    } finally {
      runBtn.disabled = !selectedFiles.length;
      setRunBtnLabel(t('conv-btn-run'));
    }
  }

  fileInput.addEventListener('change', (e) => handleFiles(e.target.files));
  clearBtn.addEventListener('click', clearSelection);
  runBtn.addEventListener('click', runConversion);
  targetSelect?.addEventListener('change', () => {
    const target = getSelectedTarget();
    statDestVal.textContent = target ? target.toUpperCase() : '—';
    statNewVal.textContent = '—';
    downloadBtn.disabled = true;
    downloadBtn.classList.remove('is-ready');
    clearPreviewItems();
    const hint = getConversionHint(sourceKind, target);
    if (actionFeedback) actionFeedback.textContent = hint;
    noteEl.textContent = hint;
    if (selectedFiles.length && target) setProgress(0, t('conv-status-ready'));
  });

  const downloadAction = () => {
    if (lastResultBlob && lastResultFilename) {
      triggerDownload(lastResultBlob, lastResultFilename);
    }
  };
  downloadBtn.addEventListener('click', downloadAction);
  modalDownload?.addEventListener('click', downloadAction);

  previewBtn?.addEventListener('click', () => {
    if (!previewItems.length) return;
    previewIdx = 0;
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
      const dict = convTranslations[lang] || convTranslations.es;
      const view = document.getElementById('view-converter');
      view.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) el.textContent = dict[key];
      });
      const currentTarget = getSelectedTarget();
      if (selectedFiles.length && sourceKind) {
        const excludeExt = sourceKind === 'image' ? getUniformImageExt(selectedFiles) : sourceKind;
        renderTargetOptions(sourceKind, excludeExt);
        if (currentTarget && targetSelect) {
          targetSelect.value = currentTarget;
        }
        dropTitle.textContent = fileNameEl.textContent;
        const hint = getConversionHint(sourceKind, getSelectedTarget());
        if (actionFeedback) actionFeedback.textContent = hint;
        noteEl.textContent = hint;
      } else {
        renderTargetOptions(null, '');
      }
    }
  };
}
