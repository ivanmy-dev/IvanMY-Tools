import './styles/studio.css';
import { initGenQR } from './tools/genqr.js';
import { initCompressor } from './tools/compressor.js';
import { initConverter } from './tools/converter.js';
import { initHomeParticles } from './tools/home-particles.js';

const shellTranslations = {
  es: {
    'nav-back': 'Volver',
    'home-qr-label': 'Códigos QR',
    'home-comp-label': 'Comprimir',
    'home-conv-label': 'Convertir',
    'home-footer-suffix': 'Todos los derechos reservados.'
  },
  en: {
    'nav-back': 'Back',
    'home-qr-label': 'QR Codes',
    'home-comp-label': 'Compress',
    'home-conv-label': 'Convert',
    'home-footer-suffix': 'All rights reserved.'
  }
};

let currentLang = 'es';
let currentView = 'home';

try {
  const savedLang = localStorage.getItem('ivanmy_lang');
  if (savedLang === 'en' || savedLang === 'es') currentLang = savedLang;
} catch {
  currentLang = 'es';
}

document.addEventListener('DOMContentLoaded', () => {
  const shellEl = document.querySelector('.studio-shell');
  const langBtn = document.getElementById('studio-lang-btn');
  const backBtns = document.querySelectorAll('[data-go-home]');
  const homeToolBtns = document.querySelectorAll('[data-open-tool]');

  document.documentElement.setAttribute('data-theme', 'dark');

  const qrApi = initGenQR(() => currentLang);
  const compApi = initCompressor(() => currentLang);
  const convApi = initConverter(() => currentLang);
  const particlesApi = initHomeParticles(() => currentView === 'home');

  function applyShellTranslations() {
    const dict = shellTranslations[currentLang] || shellTranslations.es;
    document.documentElement.lang = currentLang;
    document.querySelectorAll('.studio-topbar [data-i18n], [data-go-home] [data-i18n], #view-home [data-i18n], .home-footer-band [data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    langBtn.textContent = currentLang === 'es' ? 'EN' : 'ES';
    qrApi.applyTranslations();
    compApi.applyTranslations();
    convApi.applyTranslations();

    try {
      localStorage.setItem('ivanmy_lang', currentLang);
    } catch {
      // ignore storage errors
    }
  }

  function switchTool(viewName) {
    currentView = viewName;
    const isHome = viewName === 'home';

    shellEl.classList.toggle('is-home', isHome);

    document.querySelectorAll('.tool-view').forEach((sec) => {
      sec.classList.toggle('active', sec.id === `view-${viewName}`);
    });

    particlesApi?.syncVisibility();
  }

  homeToolBtns.forEach((btn) => {
    btn.addEventListener('click', () => switchTool(btn.dataset.openTool));
  });

  backBtns.forEach((btn) => {
    btn.addEventListener('click', () => switchTool('home'));
  });

  langBtn.addEventListener('click', () => {
    currentLang = currentLang === 'es' ? 'en' : 'es';
    applyShellTranslations();
  });

  applyShellTranslations();
  switchTool('home');
});
