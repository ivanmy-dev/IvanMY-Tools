<p align="center">
  <img src="banner.png" width="460" alt="IvànMY Tools"/>
</p>

<p align="center">
  <a href="https://ivanmy.itch.io/tools" target="_blank"><img src="https://img.shields.io/badge/RUN_ON_ITCH.IO-FA5C5C?style=for-the-badge&logo=itch.io&logoColor=white" alt="Run on Itch.io"/></a>
  <a href="https://ivanmy-dev.github.io" target="_blank"><img src="https://img.shields.io/badge/PORTFOLIO-F5F5DC?style=for-the-badge&logo=googlechrome&logoColor=111111" alt="Portfolio"/></a>
</p>

$$\color{#F5F5DC}{\text{Minimalist browser toolkit to generate static QR codes, compress files, and convert formats locally.}}$$

---

<div align="center">

### $$\color{#F5F5DC}{\text{INCLUDED TOOLS}}$$

</div>

<table>
  <tr>
    <td align="center" width="33%">
      <img src="icon-genqr.png" width="76" alt="GenQR"/><br>
      <strong>GenQR (QR Codes)</strong><br><br>
      Static QR codes that never expire. Customize dot & corner shapes, gradients, background color, and center logo with tracking-link cleanup, optional <code>is.gd</code> shortening, and PNG / JPG / SVG / GIF export.
    </td>
    <td align="center" width="33%">
      <img src="icon-compresor.png" width="76" alt="Compress"/><br>
      <strong>Compress</strong><br><br>
      Client-side size reduction for PDFs, PNG (preserving alpha), JPG, WebP, SVG, and embedded images inside Word, PowerPoint, Excel, and Google Docs/OpenDocument files, with before/after preview.
    </td>
    <td align="center" width="33%">
      <img src="icon-convertidor.png" width="76" alt="Convert"/><br>
      <strong>Convert</strong><br><br>
      Convert documents, images, text, and spreadsheets directly in the browser across PDF, DOCX, PPTX, PNG, JPG, WEBP, TXT, MD, HTML, CSV, XLSX, and JSON with page or image previews.
    </td>
  </tr>
</table>

---

<div align="center">

### $$\color{#F5F5DC}{\text{TECH STACK}}$$

<p>
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite"/>
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5"/>
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css&logoColor=white" alt="CSS3"/>
  <img src="https://img.shields.io/badge/JavaScript-D19A00?style=for-the-badge&logo=javascript&logoColor=white" alt="JavaScript"/>
</p>

</div>

Key libraries used locally in the browser:
- `qr-code-styling` + `gifshot` for static and animated QR rendering
- `pdf-lib`, `pdfjs-dist`, `upng-js`, and `jszip` for client-side PDF, image, Office, and archive compression/conversion

---

### Local Development

```bash
# 1. Install dependencies
npm install

# 2. Run local dev server
npm run dev

# 3. Build production bundle (dist/)
npm run build

# 4. Package ready-to-upload itch.io web zip
node pack-itchio.mjs
```

---

<div align="center">

### $$\color{#F5F5DC}{\text{CREDITS}}$$

Made by **[IvànMY](https://ivanmy.itch.io/)** · Bilingual UI (**EN / ES**) · Processed locally in the browser

</div>
