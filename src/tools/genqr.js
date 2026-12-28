import QRCodeStyling from 'qr-code-styling';

const qrTranslations = {
  es: {
    'qr-title': 'GenQR',
    'qr-subtitle': 'Crea tu QR en 3 pasos simples.',
    'step-1-short': 'Enlace',
    'step-2-short': 'Diseño',
    'step-3-short': 'Descargar',
    'sec-content': '1. Enlace',
    'placeholder-data': 'Pega tu enlace aquí...',
    'opt-clean': 'Limpiar enlace',
    'opt-shorten': 'Acortar URL',
    'tooltip-clean': 'Quita códigos de rastreo (utm, igsh, fbclid, si...) para que el QR tenga menos cuadritos y se escanee mejor.',
    'tooltip-shorten': 'Reduce enlaces muy largos usando is.gd.',
    'popover-color-title': 'Estilo de color',
    'warn-contrast-short': '⚠️ Contraste bajo',
    'clean-badge': 'Enlace limpio',
    'btn-next-design': 'Siguiente: Diseño →',
    'btn-prev': '← Atrás',
    'btn-next-style': 'Siguiente: Color y Logo →',
    'btn-next-export': 'Siguiente: Descargar →',
    'acc-shape': 'Forma y Esquinas',
    'acc-logo': 'Icono Central',
    'sec-design': '2. Diseño del QR',
    'label-dots-type': 'Puntos del cuerpo',
    'opt-dot-square': 'Cuadrado',
    'opt-dot-rounded': 'Redondeado',
    'opt-dot-extra': 'Suave',
    'opt-dot-dots': 'Puntos',
    'opt-dot-classy': 'Fluido',
    'opt-dot-classy-round': 'Curvo',
    'label-eye-frame': 'Esquinas (Marco)',
    'label-eye-dot': 'Centro',
    'opt-eye-square': 'Cuadrado',
    'opt-eye-dot': 'Circular',
    'opt-eye-smooth': 'Suave',
    'sec-colors': '3. Colores',
    'label-color-type': 'Estilo de color',
    'val-solid': 'Sólido',
    'val-gradient': 'Degradado',
    'label-color': 'Color del QR',
    'label-grad-start': 'Inicio',
    'label-grad-end': 'Fin',
    'label-grad-style': 'Tipo',
    'val-linear': 'Lineal',
    'val-radial': 'Radial',
    'label-grad-angle': 'Ángulo',
    'label-bg-color': 'Color de fondo',
    'opt-same-eye': 'Mismo color en esquinas',
    'label-eye-frame-color': 'Marco',
    'label-eye-dot-color': 'Centro',
    'sec-logo': 'Icono Central',
    'btn-upload': 'Subir Logo / Imagen (Opcional)',
    'logo-empty-txt': 'Sin logo',
    'btn-remove-logo': 'Quitar',
    'label-logo-size': 'Tamaño del icono',
    'label-logo-margin': 'Margen',
    'badge-preview': 'VISTA PREVIA',
    'preview-empty': 'Ingresa un enlace válido para ver tu código QR',
    'warn-contrast': '⚠️ Contraste bajo entre puntos y fondo: prueba colores más contrastados para asegurar lectura.',
    'char-singular': 'caracter',
    'char-plural': 'caracteres',
    'size-auto': 'Densidad: Auto',
    'size-simple': 'QR Simple',
    'size-medium': 'QR Medio',
    'size-complex': 'QR Denso',
    'quick-qr-color': 'QR',
    'quick-bg-color': 'Fondo',
    'btn-more-colors': 'Más',
    'download-title': '3. Crear y Descargar',
    'opt-svg-bg-short': 'Fondo',
    'hint-png-short': 'Fondo transparente',
    'hint-jpg-short': 'Fondo sólido',
    'hint-svg-short': 'Vectorial puro',
    'hint-gif-short': 'Degradado animado',
    'btn-dl-short': 'Descargar',
    'btn-export-short': 'Exportar',
    'status-shortening': 'Acortando...',
    'status-shortened-success': 'Enlace acortado',
    'status-shortened-fail': 'Error al acortar',
    'status-not-url': 'Enlace no válido',
    'download-error': 'Ingresa un enlace válido en el Paso 1 para crear y descargar el QR.',
    'gif-loading': 'Creando...'
  },
  en: {
    'qr-title': 'GenQR',
    'qr-subtitle': 'Create your QR in 3 simple steps.',
    'step-1-short': 'Link',
    'step-2-short': 'Design',
    'step-3-short': 'Download',
    'sec-content': '1. Link',
    'placeholder-data': 'Paste your link here...',
    'opt-clean': 'Clean link',
    'opt-shorten': 'Shorten URL',
    'tooltip-clean': 'Strips tracking codes (utm, igsh, fbclid, si...) so the QR has fewer dots and scans faster.',
    'tooltip-shorten': 'Shortens long links using is.gd.',
    'popover-color-title': 'Color style',
    'warn-contrast-short': '⚠️ Low contrast',
    'clean-badge': 'Link cleaned',
    'btn-next-design': 'Next: Design →',
    'btn-prev': '← Back',
    'btn-next-style': 'Next: Color & Logo →',
    'btn-next-export': 'Next: Download →',
    'acc-shape': 'Shape & Corners',
    'acc-logo': 'Center Icon',
    'sec-design': '2. QR Design',
    'label-dots-type': 'Body dots',
    'opt-dot-square': 'Square',
    'opt-dot-rounded': 'Rounded',
    'opt-dot-extra': 'Smooth',
    'opt-dot-dots': 'Dots',
    'opt-dot-classy': 'Fluid',
    'opt-dot-classy-round': 'Curved',
    'label-eye-frame': 'Corners (Frame)',
    'label-eye-dot': 'Center',
    'opt-eye-square': 'Square',
    'opt-eye-dot': 'Circular',
    'opt-eye-smooth': 'Soft',
    'sec-colors': '3. Colors',
    'label-color-type': 'Color style',
    'val-solid': 'Solid',
    'val-gradient': 'Gradient',
    'label-color': 'QR Color',
    'label-grad-start': 'Start',
    'label-grad-end': 'End',
    'label-grad-style': 'Type',
    'val-linear': 'Linear',
    'val-radial': 'Radial',
    'label-grad-angle': 'Angle',
    'label-bg-color': 'Background color',
    'opt-same-eye': 'Same color on corners',
    'label-eye-frame-color': 'Frame',
    'label-eye-dot-color': 'Center',
    'sec-logo': 'Center Icon',
    'btn-upload': 'Upload Logo / Image (Optional)',
    'logo-empty-txt': 'No logo',
    'btn-remove-logo': 'Remove',
    'label-logo-size': 'Icon size',
    'label-logo-margin': 'Margin',
    'badge-preview': 'PREVIEW',
    'preview-empty': 'Enter a valid link to preview your QR code',
    'warn-contrast': '⚠️ Low contrast between dots and background: try higher contrast colors.',
    'char-singular': 'character',
    'char-plural': 'characters',
    'size-auto': 'Density: Auto',
    'size-simple': 'Simple QR',
    'size-medium': 'Medium QR',
    'size-complex': 'Dense QR',
    'quick-qr-color': 'QR',
    'quick-bg-color': 'Bg',
    'btn-more-colors': 'More',
    'download-title': '3. Create & Download',
    'opt-svg-bg-short': 'Bg',
    'hint-png-short': 'Transparent background',
    'hint-jpg-short': 'Solid background',
    'hint-svg-short': 'Pure vector',
    'hint-gif-short': 'Animated gradient',
    'btn-dl-short': 'Download',
    'btn-export-short': 'Export',
    'status-shortening': 'Shortening...',
    'status-shortened-success': 'Shortened',
    'status-shortened-fail': 'Shorten failed',
    'status-not-url': 'Invalid link',
    'download-error': 'Enter a valid link in Step 1 to create and download the QR.',
    'gif-loading': 'Creating...'
  }
};

const TRACKING_PARAMS = [
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'utm_id',
  'fbclid', 'gclid', 'gbraid', 'wbraid', 'msclkid', 'mc_cid', 'mc_eid', 'yclid',
  'igsh', 'igshid', 'si', 'tt_from', '_ga', 'ref_src', 'ref_url'
];

export function initGenQR(getLang) {
  const qrDataInput = document.getElementById('qr-data');
  const cleanUrlCheckbox = document.getElementById('clean-url');
  const shortenUrlCheckbox = document.getElementById('shorten-url');
  const linkCornerBadge = document.getElementById('link-corner-badge');

  const stepTabs = document.querySelectorAll('.qr-step-tab');
  const stepPanes = document.querySelectorAll('.qr-step-pane');
  const gotoBtns = document.querySelectorAll('[data-qr-goto]');
  const nextStep1Btn = document.getElementById('qr-next-step1-btn');

  const dotsTypeTiles = document.querySelectorAll('#dots-type-picker [data-dots-type]');
  const cornersSquareTiles = document.querySelectorAll('#corners-square-picker [data-corner-square]');
  const cornersDotTiles = document.querySelectorAll('#corners-dot-picker [data-corner-dot]');
  const accShapeSummary = document.getElementById('acc-shape-summary');
  const qrAccItems = document.querySelectorAll('.qr-acc-item');

  const dotsColorTypeRadios = document.getElementsByName('dots-color-type');
  const dotsColorInput = document.getElementById('dots-color');
  const dotsGradColor1Input = document.getElementById('dots-grad-color1');
  const dotsGradColor2Input = document.getElementById('dots-grad-color2');
  const dotsGradTypeSelect = document.getElementById('dots-grad-type');
  const dotsGradAngleInput = document.getElementById('dots-grad-angle');
  const dotsGradAngleVal = document.getElementById('dots-grad-angle-val');

  const sameEyeColorCheckbox = document.getElementById('same-eye-color');
  const customEyeColorsWrap = document.getElementById('custom-eye-colors');
  const cornersSquareColorInput = document.getElementById('corners-square-color');
  const cornersDotColorInput = document.getElementById('corners-dot-color');
  const bgColorInput = document.getElementById('bg-color');
  const toggleColorDrawerBtn = document.getElementById('toggle-color-drawer-btn');
  const closeColorDrawerBtn = document.getElementById('close-color-drawer-btn');
  const previewColorDrawer = document.getElementById('preview-color-drawer');

  const logoFileInput = document.getElementById('logo-file');
  const logoNameDisplay = document.getElementById('logo-name-display');
  const removeLogoBtn = document.getElementById('remove-logo');
  const logoSettings = document.getElementById('logo-settings');
  const logoSizeInput = document.getElementById('logo-size');
  const logoSizeVal = document.getElementById('logo-size-val');
  const logoMarginInput = document.getElementById('logo-margin');
  const logoMarginVal = document.getElementById('logo-margin-val');

  const qrPreviewContainer = document.getElementById('qr-preview');
  const contrastWarning = document.getElementById('contrast-warning');
  const charCounter = document.getElementById('char-counter');
  const qrSizeIndicator = document.getElementById('qr-size-indicator');

  const downloadPngBtn = document.getElementById('download-png');
  const downloadJpgBtn = document.getElementById('download-jpg');
  const downloadSvgBtn = document.getElementById('download-svg');
  const downloadGifBtn = document.getElementById('download-gif');
  const svgBgCheckbox = document.getElementById('svg-bg-active');

  let qrCodeInstance = null;
  let logoDataUrl = '';
  let originalRawData = '';
  let latestRequestId = 0;
  const shortUrlCache = new Map();
  let debounceTimeout = null;
  let selectedDotsType = 'rounded';
  let selectedCornerSquareType = 'extra-rounded';
  let selectedCornerDotType = 'dot';

  function t(key, vars = {}) {
    const lang = getLang();
    let str = qrTranslations[lang]?.[key] || qrTranslations.es[key] || key;
    for (const [k, v] of Object.entries(vars)) {
      str = str.replace(`{${k}}`, v);
    }
    return str;
  }

  function hasLinkInput() {
    return isValidLink(qrDataInput.value);
  }

  function syncStepLock() {
    const unlocked = hasLinkInput();
    stepTabs.forEach((tab) => {
      const num = Number(tab.dataset.qrStep);
      if (num > 1) {
        tab.disabled = !unlocked;
        tab.setAttribute('aria-disabled', String(!unlocked));
      }
    });
    if (nextStep1Btn) {
      nextStep1Btn.disabled = !unlocked;
    }
    if (!unlocked) {
      const activePane = document.querySelector('.qr-step-pane.active');
      if (activePane && Number(activePane.dataset.qrPane) > 1) {
        goToStep(1);
      }
    }
  }

  function goToStep(stepNum) {
    const targetNum = Number(stepNum);
    if (targetNum > 1 && !hasLinkInput()) return;
    const target = String(targetNum);
    stepTabs.forEach((tab) => {
      const isActive = tab.dataset.qrStep === target;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
    });
    stepPanes.forEach((pane) => {
      pane.classList.toggle('active', pane.dataset.qrPane === target);
    });
  }

  function getAutoErrorCorrectionLevel() {
    if (!logoDataUrl) return 'M';
    const size = parseFloat(logoSizeInput.value) || 0.3;
    return size <= 0.25 ? 'Q' : 'H';
  }

  function updateHexLabel(inputEl) {
    const hexSpan = inputEl.closest('.color-ctrl')?.querySelector('.color-hex');
    if (hexSpan) hexSpan.textContent = inputEl.value.toUpperCase();
  }

  function hexLuminance(hex) {
    const clean = hex.replace('#', '');
    const num = parseInt(clean, 16);
    const r = ((num >> 16) & 255) / 255;
    const g = ((num >> 8) & 255) / 255;
    const b = (num & 255) / 255;
    const toLinear = (c) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
    return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
  }

  function checkContrast() {
    const bgLum = hexLuminance(bgColorInput.value);
    const isGrad = document.querySelector('input[name="dots-color-type"]:checked')?.value === 'gradient';
    const fgHex = isGrad ? dotsGradColor1Input.value : dotsColorInput.value;
    const fgLum = hexLuminance(fgHex);
    const ratio = (Math.max(bgLum, fgLum) + 0.05) / (Math.min(bgLum, fgLum) + 0.05);
    contrastWarning.classList.toggle('hidden-el', ratio >= 2.3 || !qrDataInput.value.trim());
  }

  function setInputDisplayValue(nextVal) {
    if (qrDataInput.value !== nextVal) {
      qrDataInput.value = nextVal;
    }
    updateCharCounter(nextVal);
    syncStepLock();
  }

  function updateCharCounter(overrideText = null) {
    const text = typeof overrideText === 'string' ? overrideText : qrDataInput.value;
    const len = text.length;
    const suffix = len === 1 ? t('char-singular') : t('char-plural');
    charCounter.textContent = `${len} ${suffix}`;
    if (len === 0) qrSizeIndicator.textContent = t('size-auto');
    else if (len < 50) qrSizeIndicator.textContent = t('size-simple');
    else if (len < 150) qrSizeIndicator.textContent = t('size-medium');
    else qrSizeIndicator.textContent = t('size-complex');
  }

  function updateUIForColorTypes() {
    const isGrad = document.querySelector('input[name="dots-color-type"]:checked')?.value === 'gradient';
    document.getElementById('dots-single-color-wrapper')?.classList.toggle('hidden-el', isGrad);
    document.getElementById('dots-gradient-wrapper')?.classList.toggle('hidden-el', !isGrad);

    const lockEyes = sameEyeColorCheckbox.checked;
    customEyeColorsWrap.classList.toggle('is-disabled', lockEyes);
    cornersSquareColorInput.disabled = lockEyes;
    cornersDotColorInput.disabled = lockEyes;
  }

  function hasValidHostname(hostname) {
    return /^[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/i.test(hostname);
  }

  function looksLikeDomainUrl(str) {
    return !/\s/.test(str) && /^[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}(:\d+)?([/?#].*)?$/i.test(str);
  }

  function normalizeUrlForServices(str) {
    const trimmed = (str || '').trim();
    if (!trimmed || /\s/.test(trimmed)) return { url: null, addedProtocol: false };
    if (/^https?:\/\//i.test(trimmed)) {
      try {
        const parsed = new URL(trimmed);
        if ((parsed.protocol === 'http:' || parsed.protocol === 'https:') && hasValidHostname(parsed.hostname)) {
          return { url: parsed.toString(), addedProtocol: false };
        }
      } catch {
        return { url: null, addedProtocol: false };
      }
      return { url: null, addedProtocol: false };
    }
    if (looksLikeDomainUrl(trimmed)) {
      try {
        const parsed = new URL(`https://${trimmed}`);
        if (hasValidHostname(parsed.hostname)) {
          return { url: `https://${trimmed}`, addedProtocol: true };
        }
      } catch {
        return { url: null, addedProtocol: false };
      }
    }
    return { url: null, addedProtocol: false };
  }

  function isValidLink(str) {
    return Boolean(normalizeUrlForServices(str).url);
  }

  function cleanURLParams(urlStr) {
    const norm = normalizeUrlForServices(urlStr);
    if (!norm.url) return { cleaned: urlStr, removedCount: 0 };

    try {
      const url = new URL(norm.url);
      let removedCount = 0;
      TRACKING_PARAMS.forEach((p) => {
        if (url.searchParams.has(p)) {
          url.searchParams.delete(p);
          removedCount++;
        }
      });
      let out = url.toString();
      if (norm.addedProtocol && out.startsWith('https://')) {
        out = out.slice('https://'.length);
      }
      return { cleaned: out, removedCount };
    } catch {
      return { cleaned: urlStr, removedCount: 0 };
    }
  }

  function shortenUrlIsGd(longUrl) {
    return new Promise((resolve, reject) => {
      const callbackName = 'isgd_callback_' + Math.round(100000 * Math.random());
      let settled = false;

      const cleanup = () => {
        delete window[callbackName];
        document.getElementById(callbackName)?.remove();
      };

      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        cleanup();
        reject(new Error('Timeout'));
      }, 8000);

      window[callbackName] = function (data) {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        cleanup();
        if (data?.shorturl) resolve(data.shorturl);
        else reject(new Error(data?.errormessage || 'Error'));
      };

      const script = document.createElement('script');
      script.id = callbackName;
      script.src = `https://is.gd/create.php?format=json&callback=${callbackName}&url=${encodeURIComponent(longUrl)}`;
      script.onerror = () => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        cleanup();
        reject(new Error('Network error'));
      };
      document.body.appendChild(script);
    });
  }

  function setCornerBadge(type, text, title = '') {
    if (!linkCornerBadge) return;
    if (!type || !text) {
      linkCornerBadge.className = 'link-corner-badge hidden-el';
      linkCornerBadge.textContent = '';
      linkCornerBadge.removeAttribute('title');
      return;
    }
    linkCornerBadge.className = `link-corner-badge is-${type}`;
    linkCornerBadge.textContent = text;
    if (title) linkCornerBadge.setAttribute('title', title);
    else linkCornerBadge.removeAttribute('title');
  }

  function getBaseData() {
    const raw = originalRawData.trim();
    if (!raw) return { raw: '', base: '', removedCount: 0 };
    if (cleanUrlCheckbox.checked) {
      const { cleaned, removedCount } = cleanURLParams(raw);
      return { raw, base: cleaned, removedCount };
    }
    return { raw, base: raw, removedCount: 0 };
  }

  async function handleDataChange() {
    const reqId = ++latestRequestId;

    const { raw, base, removedCount } = getBaseData();
    if (!raw) {
      setCornerBadge('', '');
      setInputDisplayValue('');
      triggerQrGeneration('');
      return;
    }

    const norm = normalizeUrlForServices(base);
    if (!norm.url) {
      setInputDisplayValue(base);
      setCornerBadge('error', t('status-not-url'));
      triggerQrGeneration('');
      return;
    }

    if (shortenUrlCheckbox.checked) {
      if (shortUrlCache.has(norm.url)) {
        const cached = shortUrlCache.get(norm.url);
        setInputDisplayValue(cached);
        setCornerBadge('success', t('status-shortened-success'), cached);
        triggerQrGeneration(cached);
        return;
      }

      setInputDisplayValue(base);
      setCornerBadge('loading', t('status-shortening'));
      triggerQrGeneration(base);

      try {
        const shortUrl = await shortenUrlIsGd(norm.url);
        shortUrlCache.set(norm.url, shortUrl);
        if (reqId !== latestRequestId || !shortenUrlCheckbox.checked) return;
        setInputDisplayValue(shortUrl);
        setCornerBadge('success', t('status-shortened-success'), shortUrl);
        triggerQrGeneration(shortUrl);
      } catch (err) {
        if (reqId !== latestRequestId || !shortenUrlCheckbox.checked) return;
        setInputDisplayValue(base);
        setCornerBadge('error', t('status-shortened-fail'), err.message);
        triggerQrGeneration(base);
      }
    } else {
      setInputDisplayValue(base);
      if (cleanUrlCheckbox.checked && removedCount > 0) {
        setCornerBadge('success', t('clean-badge'), `-${removedCount}`);
      } else {
        setCornerBadge('', '');
      }
      triggerQrGeneration(base);
    }
  }

  function buildQrOptions(customData = null, renderType = 'svg', forceBg = null, size = 300, marginPx = 15) {
    let dataToEncode = typeof customData === 'string' ? customData : getBaseData().base;
    if (typeof customData !== 'string' && shortenUrlCheckbox.checked && dataToEncode) {
      const norm = normalizeUrlForServices(dataToEncode);
      if (norm.url && shortUrlCache.has(norm.url)) {
        dataToEncode = shortUrlCache.get(norm.url);
      }
    }

    const bgColor = forceBg !== null ? forceBg : bgColorInput.value;
    const isGrad = document.querySelector('input[name="dots-color-type"]:checked')?.value === 'gradient';
    const dotsOptions = { type: selectedDotsType };

    if (!isGrad) {
      dotsOptions.color = dotsColorInput.value;
    } else {
      dotsOptions.gradient = {
        type: dotsGradTypeSelect.value,
        rotation: (parseFloat(dotsGradAngleInput.value) * Math.PI) / 180,
        colorStops: [
          { offset: 0, color: dotsGradColor1Input.value },
          { offset: 1, color: dotsGradColor2Input.value }
        ]
      };
    }

    const eyeFrameColor = sameEyeColorCheckbox.checked
      ? (isGrad ? dotsGradColor1Input.value : dotsColorInput.value)
      : cornersSquareColorInput.value;
    const eyeDotColor = sameEyeColorCheckbox.checked
      ? (isGrad ? dotsGradColor2Input.value : dotsColorInput.value)
      : cornersDotColorInput.value;

    const qrOptions = {
      width: size,
      height: size,
      margin: marginPx,
      type: renderType,
      data: dataToEncode,
      qrOptions: { errorCorrectionLevel: getAutoErrorCorrectionLevel() },
      dotsOptions,
      backgroundOptions: { color: bgColor },
      cornersSquareOptions: {
        type: selectedCornerSquareType,
        color: eyeFrameColor
      },
      cornersDotOptions: {
        type: selectedCornerDotType,
        color: eyeDotColor
      }
    };

    if (logoDataUrl) {
      qrOptions.image = logoDataUrl;
      qrOptions.imageOptions = {
        crossOrigin: 'anonymous',
        hideBackgroundDots: true,
        imageSize: parseFloat(logoSizeInput.value),
        margin: parseInt(logoMarginInput.value, 10)
      };
    }
    return qrOptions;
  }

  function renderEmptyPreview() {
    qrPreviewContainer.classList.add('is-empty');
    qrPreviewContainer.style.backgroundColor = '';
    qrPreviewContainer.innerHTML = '';
    const emptyWrap = document.createElement('div');
    emptyWrap.className = 'empty-state';
    emptyWrap.innerHTML = `
      <svg class="empty-qr-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true">
        <rect x="6" y="6" width="20" height="20" rx="3" fill="none" stroke="currentColor" stroke-width="4" />
        <rect x="12" y="12" width="8" height="8" rx="1" fill="currentColor" />
        <rect x="38" y="6" width="20" height="20" rx="3" fill="none" stroke="currentColor" stroke-width="4" />
        <rect x="44" y="12" width="8" height="8" rx="1" fill="currentColor" />
        <rect x="6" y="38" width="20" height="20" rx="3" fill="none" stroke="currentColor" stroke-width="4" />
        <rect x="12" y="44" width="8" height="8" rx="1" fill="currentColor" />
        <rect x="38" y="38" width="8" height="8" rx="1.5" fill="currentColor" />
        <rect x="50" y="38" width="8" height="8" rx="1.5" fill="currentColor" />
        <rect x="38" y="50" width="8" height="8" rx="1.5" fill="currentColor" />
        <rect x="50" y="50" width="8" height="8" rx="1.5" fill="currentColor" />
      </svg>
    `;
    const msg = document.createElement('p');
    msg.textContent = t('preview-empty');
    emptyWrap.appendChild(msg);
    qrPreviewContainer.appendChild(emptyWrap);
  }

  function triggerQrGeneration(customData = null) {
    const dataToEncode = typeof customData === 'string' ? customData : qrDataInput.value.trim();

    if (!dataToEncode || !isValidLink(dataToEncode)) {
      renderEmptyPreview();
      contrastWarning.classList.add('hidden-el');
      qrCodeInstance = null;
      return;
    }

    checkContrast();

    qrPreviewContainer.classList.remove('is-empty');
    qrPreviewContainer.style.backgroundColor = bgColorInput.value;
    const qrOptions = buildQrOptions(customData, 'svg', null, 300, 15);
    qrPreviewContainer.innerHTML = '';
    try {
      qrCodeInstance = new QRCodeStyling(qrOptions);
      qrCodeInstance.append(qrPreviewContainer);
    } catch (err) {
      console.error('QR generation error:', err);
      qrPreviewContainer.innerHTML = `<div class="status-msg error" style="display:block">Error al generar vista previa.</div>`;
    }
  }

  function getFilename(suffix = '_qr') {
    const rawData = (originalRawData || qrDataInput.value).trim();
    if (!rawData) return 'qr_personalizado';
    try {
      const norm = normalizeUrlForServices(rawData);
      if (norm.url) {
        const url = new URL(norm.url);
        return url.hostname.replace('www.', '').split('.')[0] + suffix;
      }
    } catch {
      // fallback
    }
    return rawData.slice(0, 15).replace(/[^a-z0-9]/gi, '_').toLowerCase() + suffix;
  }

  function downloadQR(format) {
    if (!qrCodeInstance) {
      alert(t('download-error'));
      goToStep(1);
      qrDataInput.focus();
      return;
    }

    let finalBg = bgColorInput.value;
    let renderType = 'canvas';
    let exportSize = 1000;
    let exportMargin = Math.round(exportSize * 0.05);

    if (format === 'png') {
      finalBg = 'rgba(0,0,0,0)';
      exportMargin = 0;
    } else if (format === 'svg') {
      renderType = 'svg';
      exportSize = 500;
      if (!svgBgCheckbox.checked) {
        finalBg = 'rgba(0,0,0,0)';
        exportMargin = 0;
      } else {
        exportMargin = Math.round(exportSize * 0.05);
      }
    }

    const downloadOptions = buildQrOptions(null, renderType, finalBg, exportSize, exportMargin);
    const tempQr = new QRCodeStyling(downloadOptions);
    tempQr.download({
      name: getFilename('_qr'),
      extension: format === 'jpeg' ? 'jpeg' : format
    });
  }

  function blobToDataURL(blob) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.readAsDataURL(blob);
    });
  }

  function adjustColorBrightness(hex, percent) {
    const num = parseInt(hex.replace('#', ''), 16);
    const amt = Math.round(2.55 * percent);
    const R = Math.min(255, Math.max(0, (num >> 16) + amt));
    const G = Math.min(255, Math.max(0, ((num >> 8) & 0x00ff) + amt));
    const B = Math.min(255, Math.max(0, (num & 0x0000ff) + amt));
    return '#' + ((1 << 24) + (R << 16) + (G << 8) + B).toString(16).slice(1);
  }

  async function downloadGif() {
    if (!qrCodeInstance) {
      alert(t('download-error'));
      goToStep(1);
      qrDataInput.focus();
      return;
    }
    if (!window.gifshot) {
      alert('Gifshot no está disponible.');
      return;
    }

    const originalText = downloadGifBtn.textContent;
    downloadGifBtn.disabled = true;
    downloadGifBtn.textContent = t('gif-loading');

    try {
      const baseOptions = buildQrOptions(null, 'canvas', null, 300, 15);
      const frames = [];
      const numFrames = 20;
      const tempQr = new QRCodeStyling(baseOptions);

      for (let i = 0; i < numFrames; i++) {
        const rads = (i / numFrames) * 2 * Math.PI;
        const frameOptions = JSON.parse(JSON.stringify(baseOptions));
        if (baseOptions.image) frameOptions.image = baseOptions.image;

        if (frameOptions.dotsOptions.gradient) {
          frameOptions.dotsOptions.gradient.rotation = rads;
        } else {
          const singleColor = frameOptions.dotsOptions.color || '#000000';
          frameOptions.dotsOptions.gradient = {
            type: 'linear',
            rotation: rads,
            colorStops: [
              { offset: 0, color: singleColor },
              { offset: 1, color: adjustColorBrightness(singleColor, 40) }
            ]
          };
          delete frameOptions.dotsOptions.color;
        }

        tempQr.update(frameOptions);
        await new Promise((r) => setTimeout(r, 70));
        const blob = await tempQr.getRawData('png');
        frames.push(await blobToDataURL(blob));
      }

      window.gifshot.createGIF(
        {
          images: frames,
          gifWidth: 300,
          gifHeight: 300,
          interval: 0.08,
          numFrames
        },
        (obj) => {
          if (!obj.error) {
            const link = document.createElement('a');
            link.href = obj.image;
            link.download = getFilename('_qr_animado') + '.gif';
            document.body.appendChild(link);
            link.click();
            link.remove();
          } else {
            alert('Error GIF: ' + obj.error);
          }
          downloadGifBtn.disabled = false;
          downloadGifBtn.textContent = originalText;
        }
      );
    } catch (err) {
      alert('Error GIF: ' + err.message);
      downloadGifBtn.disabled = false;
      downloadGifBtn.textContent = originalText;
    }
  }

  // Stepper events
  stepTabs.forEach((tab) => {
    tab.addEventListener('click', () => goToStep(tab.dataset.qrStep));
  });
  gotoBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (debounceTimeout) {
        clearTimeout(debounceTimeout);
        debounceTimeout = null;
        handleDataChange();
      }
      goToStep(btn.dataset.qrGoto);
    });
  });

  // Form events
  qrDataInput.addEventListener('input', () => {
    originalRawData = qrDataInput.value;
    updateCharCounter();
    syncStepLock();
    const val = originalRawData.trim();
    if (!val) {
      clearTimeout(debounceTimeout);
      debounceTimeout = null;
      handleDataChange();
      return;
    }
    if (!isValidLink(val)) {
      triggerQrGeneration('');
    } else if (!shortenUrlCheckbox.checked) {
      const { base } = getBaseData();
      triggerQrGeneration(base);
    }
    clearTimeout(debounceTimeout);
    debounceTimeout = setTimeout(() => {
      debounceTimeout = null;
      handleDataChange();
    }, 350);
  });

  cleanUrlCheckbox.addEventListener('change', () => {
    clearTimeout(debounceTimeout);
    debounceTimeout = null;
    handleDataChange();
  });
  shortenUrlCheckbox.addEventListener('change', () => {
    clearTimeout(debounceTimeout);
    debounceTimeout = null;
    handleDataChange();
  });
  function updateShapeSummary() {
    if (!accShapeSummary) return;
    const map = {
      square: 'opt-dot-square',
      rounded: 'opt-dot-rounded',
      'extra-rounded': 'opt-dot-extra',
      dots: 'opt-dot-dots',
      classy: 'opt-dot-classy',
      'classy-rounded': 'opt-dot-classy-round'
    };
    accShapeSummary.textContent = t(map[selectedDotsType] || 'opt-dot-rounded');
  }

  qrAccItems.forEach((item) => {
    const trigger = item.querySelector('.qr-acc-trigger');
    trigger?.addEventListener('click', () => {
      const willOpen = !item.classList.contains('is-open');
      qrAccItems.forEach((other) => {
        other.classList.remove('is-open');
        other.querySelector('.qr-acc-trigger')?.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  dotsTypeTiles.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedDotsType = btn.dataset.dotsType;
      dotsTypeTiles.forEach((b) => b.classList.toggle('active', b === btn));
      updateShapeSummary();
      triggerQrGeneration();
    });
  });

  cornersSquareTiles.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedCornerSquareType = btn.dataset.cornerSquare;
      cornersSquareTiles.forEach((b) => b.classList.toggle('active', b === btn));
      triggerQrGeneration();
    });
  });

  cornersDotTiles.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedCornerDotType = btn.dataset.cornerDot;
      cornersDotTiles.forEach((b) => b.classList.toggle('active', b === btn));
      triggerQrGeneration();
    });
  });

  dotsColorTypeRadios.forEach((r) => {
    r.addEventListener('change', () => {
      updateUIForColorTypes();
      triggerQrGeneration();
    });
  });

  sameEyeColorCheckbox.addEventListener('change', () => {
    updateUIForColorTypes();
    triggerQrGeneration();
  });

  function setColorDrawerOpen(open) {
    if (!previewColorDrawer || !toggleColorDrawerBtn) return;
    previewColorDrawer.classList.toggle('hidden-el', !open);
    toggleColorDrawerBtn.classList.toggle('is-open', open);
    toggleColorDrawerBtn.setAttribute('aria-expanded', String(open));
  }

  toggleColorDrawerBtn?.addEventListener('click', () => {
    const isOpen = !previewColorDrawer.classList.contains('hidden-el');
    setColorDrawerOpen(!isOpen);
  });

  closeColorDrawerBtn?.addEventListener('click', () => {
    setColorDrawerOpen(false);
  });

  document.addEventListener('click', (e) => {
    if (!previewColorDrawer || previewColorDrawer.classList.contains('hidden-el')) return;
    if (previewColorDrawer.contains(e.target) || e.target.closest('.qr-color-dock')) return;
    setColorDrawerOpen(false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && previewColorDrawer && !previewColorDrawer.classList.contains('hidden-el')) {
      setColorDrawerOpen(false);
    }
  });

  [dotsColorInput, dotsGradColor1Input, dotsGradColor2Input, cornersSquareColorInput, cornersDotColorInput, bgColorInput].forEach(
    (input) => {
      input.addEventListener('input', (e) => {
        updateHexLabel(e.target);
        triggerQrGeneration();
      });
    }
  );

  dotsGradTypeSelect.addEventListener('change', () => triggerQrGeneration());
  dotsGradAngleInput.addEventListener('input', (e) => {
    dotsGradAngleVal.textContent = e.target.value;
    triggerQrGeneration();
  });

  logoFileInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    logoNameDisplay.textContent = file.name;
    removeLogoBtn.classList.remove('hidden-el');
    logoSettings.classList.remove('is-disabled');
    logoSizeInput.disabled = false;
    logoMarginInput.disabled = false;

    const reader = new FileReader();
    reader.onload = (ev) => {
      logoDataUrl = ev.target.result;
      triggerQrGeneration();
    };
    reader.readAsDataURL(file);
  });

  removeLogoBtn.addEventListener('click', () => {
    logoFileInput.value = '';
    logoNameDisplay.textContent = t('logo-empty-txt');
    removeLogoBtn.classList.add('hidden-el');
    logoSettings.classList.add('is-disabled');
    logoSizeInput.disabled = true;
    logoMarginInput.disabled = true;
    logoDataUrl = '';
    triggerQrGeneration();
  });

  logoSizeInput.addEventListener('input', (e) => {
    logoSizeVal.textContent = e.target.value;
    triggerQrGeneration();
  });
  logoMarginInput.addEventListener('input', (e) => {
    logoMarginVal.textContent = e.target.value;
    triggerQrGeneration();
  });

  downloadPngBtn.addEventListener('click', () => downloadQR('png'));
  downloadJpgBtn.addEventListener('click', () => downloadQR('jpeg'));
  downloadSvgBtn.addEventListener('click', () => downloadQR('svg'));
  downloadGifBtn.addEventListener('click', downloadGif);

  updateUIForColorTypes();
  updateShapeSummary();
  updateCharCounter();
  syncStepLock();
  triggerQrGeneration();

  return {
    applyTranslations() {
      const lang = getLang();
      const dict = qrTranslations[lang] || qrTranslations.es;
      const view = document.getElementById('view-qr');
      view.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) el.textContent = dict[key];
      });
      view.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (dict[key]) el.setAttribute('placeholder', dict[key]);
      });
      view.querySelectorAll('[data-i18n-tooltip]').forEach((el) => {
        const key = el.getAttribute('data-i18n-tooltip');
        if (dict[key]) el.setAttribute('data-tooltip', dict[key]);
      });
      if (!logoDataUrl) logoNameDisplay.textContent = t('logo-empty-txt');
      updateShapeSummary();
      updateCharCounter();
      if (originalRawData.trim()) handleDataChange();
      else triggerQrGeneration();
    }
  };
}
