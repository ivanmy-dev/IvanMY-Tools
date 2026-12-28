/**
 * Animación líquida / metaballs + partículas en reposo:
 * - #home-idle-layer (sin filtro gooey): partículas ambientales y satélites orbitales visibles en reposo.
 * - #home-liquid-cream y #home-liquid-dark (con filtro #liquid-goo): deformación líquida tipo agua en todo el arco blanco [54°..306°] y en la abertura derecha [-46°..+46°].
 */

const SVG_NS = 'http://www.w3.org/2000/svg';
const CREAM_COLOR = '#F5F5DC';
const DARK_COLOR = '#141414';

// Cobertura completa del arco blanco crema [+54° .. +306°] y sector derecho oscuro [-46° .. +46°]
const CREAM_ARC_START = 54;
const CREAM_ARC_END = 306;
const CREAM_DROP_MIN = 58;
const CREAM_DROP_MAX = 302;

const DARK_ARC_START = -46;
const DARK_ARC_END = 46;
const DARK_DROP_MIN = -34;
const DARK_DROP_MAX = 34;

function degToRad(deg) {
  return (deg * Math.PI) / 180;
}

function describeArc(cx, cy, r, startDeg, endDeg) {
  const startRad = degToRad(startDeg);
  const endRad = degToRad(endDeg);
  const x1 = cx + Math.cos(startRad) * r;
  const y1 = cy + Math.sin(startRad) * r;
  const x2 = cx + Math.cos(endRad) * r;
  const y2 = cy + Math.sin(endRad) * r;
  const largeArc = endDeg - startDeg > 180 ? 1 : 0;
  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 ${largeArc} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}

export function initHomeParticles(isHomeActive) {
  const band = document.querySelector('.home-tools-band');
  const svg = document.getElementById('home-liquid-svg');
  const idleLayer = document.getElementById('home-idle-layer');
  const creamLayer = document.getElementById('home-liquid-cream');
  const darkLayer = document.getElementById('home-liquid-dark');
  if (!band || !svg || !idleLayer || !creamLayer || !darkLayer) return;

  const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
  if (prefersReduced) return;

  const buttons = Array.from(band.querySelectorAll('.home-tool-btn'));
  if (!buttons.length) return;

  let rafId = null;
  let lastFrameTime = 0;
  let activeIndex = -1;
  let hoverIntentTimer = null;
  let lastCreamEmit = 0;
  let lastDarkEmit = 0;

  const iconStates = buttons.map((btn, idx) => {
    const iconWrap = btn.querySelector('.home-tool-icon-wrap') || btn;

    // 1. Arco y lóbulos blanco crema (capa gooey)
    const creamArcEl = document.createElementNS(SVG_NS, 'path');
    creamArcEl.setAttribute('fill', 'none');
    creamArcEl.setAttribute('stroke', CREAM_COLOR);
    creamArcEl.setAttribute('stroke-linecap', 'round');
    creamLayer.appendChild(creamArcEl);

    // 3 lóbulos repartidos a lo largo de todo el arco (arriba, izquierda, abajo)
    const creamLobes = [0, 1, 2].map((k) => {
      const el = document.createElementNS(SVG_NS, 'circle');
      el.setAttribute('fill', CREAM_COLOR);
      creamLayer.appendChild(el);
      const sectorStart = CREAM_DROP_MIN + k * ((CREAM_DROP_MAX - CREAM_DROP_MIN) / 3);
      const sectorEnd = CREAM_DROP_MIN + (k + 1) * ((CREAM_DROP_MAX - CREAM_DROP_MIN) / 3);
      return {
        el,
        sectorStart,
        sectorEnd,
        phaseOffset: k * 2.1 + idx * 1.1,
        speed: 0.75 + k * 0.2
      };
    });

    // 2. Satélites orbitales visibles SIN hover (en #home-idle-layer sin filtro gooey)
    const idleSatellites = [0, 1].map((k) => {
      const el = document.createElementNS(SVG_NS, 'circle');
      el.setAttribute('fill', CREAM_COLOR);
      idleLayer.appendChild(el);
      return {
        el,
        phase: idx * 1.9 + k * Math.PI,
        speed: k === 0 ? 0.45 : -0.36,
        orbitOffset: 1.14 + k * 0.06,
        radius: 3.4 + k * 0.9
      };
    });

    const idleDarkSat = document.createElementNS(SVG_NS, 'circle');
    idleDarkSat.setAttribute('fill', DARK_COLOR);
    idleLayer.appendChild(idleDarkSat);

    // 3. Arco y lóbulo oscuro para hover en la abertura derecha
    const darkArcEl = document.createElementNS(SVG_NS, 'path');
    darkArcEl.setAttribute('fill', 'none');
    darkArcEl.setAttribute('stroke', DARK_COLOR);
    darkArcEl.setAttribute('stroke-linecap', 'round');
    darkLayer.appendChild(darkArcEl);

    const darkLobeEl = document.createElementNS(SVG_NS, 'circle');
    darkLobeEl.setAttribute('fill', DARK_COLOR);
    darkLayer.appendChild(darkLobeEl);

    return {
      idx,
      btn,
      iconWrap,
      creamArcEl,
      creamLobes,
      idleSatellites,
      idleDarkSat,
      darkArcEl,
      darkLobeEl,
      hoverMix: 0,
      phase: idx * 1.7,
      darkPhase: idx * 1.1,
      baseX: 0,
      baseY: 0,
      baseMidR: 0,
      baseStrokeW: 5,
      liveX: 0,
      liveY: 0,
      liveMidR: 0
    };
  });

  // Partículas ambientales visibles en la banda (sin filtro gooey para que no desaparezcan)
  const ambientDots = Array.from({ length: 14 }, (_, i) => {
    const el = document.createElementNS(SVG_NS, 'circle');
    el.setAttribute('fill', i % 4 === 0 ? '#CFCFC2' : CREAM_COLOR);
    idleLayer.appendChild(el);
    return {
      el,
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.016,
      vy: (Math.random() - 0.5) * 0.022,
      r: 1.8 + Math.random() * 1.8,
      phase: Math.random() * Math.PI * 2
    };
  });

  let bandWidth = 0;
  let bandHeight = 0;
  const droplets = [];
  const MAX_DROPLETS = 12;

  function syncItemRect(item, bandRect) {
    const iconRect = item.iconWrap.getBoundingClientRect();
    item.liveX = iconRect.left - bandRect.left + iconRect.width * 0.5117;
    item.liveY = iconRect.top - bandRect.top + iconRect.height * 0.5;
    item.liveMidR = iconRect.width * 0.3333;
    return iconRect;
  }

  function measureLayout() {
    const bandRect = band.getBoundingClientRect();
    bandWidth = bandRect.width;
    bandHeight = bandRect.height;

    for (const item of iconStates) {
      const iconRect = syncItemRect(item, bandRect);
      const w = item.iconWrap.offsetWidth || iconRect.width;
      if (!item.btn.matches(':hover')) {
        item.baseX = item.liveX;
        item.baseY = item.liveY;
      }
      item.baseMidR = w * 0.3333;
      item.baseStrokeW = Math.max(6, w * 0.038);
    }
  }

  function spawnDroplets(itemIdx, kind, count = 1) {
    const item = iconStates[itemIdx];
    if (!item || !item.liveMidR) return;

    const bandRect = band.getBoundingClientRect();
    syncItemRect(item, bandRect);

    const midR = item.liveMidR;
    const isDark = kind === 'dark';
    const minDeg = isDark ? DARK_DROP_MIN : CREAM_DROP_MIN;
    const maxDeg = isDark ? DARK_DROP_MAX : CREAM_DROP_MAX;
    const layer = isDark ? darkLayer : creamLayer;
    const color = isDark ? DARK_COLOR : CREAM_COLOR;

    for (let i = 0; i < count; i++) {
      if (droplets.length >= MAX_DROPLETS) {
        const oldest = droplets.shift();
        oldest?.el?.remove();
      }
      const t = count > 1 ? (i + 0.5) / count : Math.random();
      const deg = minDeg + t * (maxDeg - minDeg) + (Math.random() - 0.5) * (isDark ? 12 : 28);
      const clampedDeg = Math.max(minDeg, Math.min(maxDeg, deg));
      const angle = degToRad(clampedDeg);

      const startR = midR * (isDark ? 0.94 : 1.0);
      const speed = 32 + Math.random() * 18;
      const el = document.createElementNS(SVG_NS, 'circle');
      el.setAttribute('fill', color);
      layer.appendChild(el);

      droplets.push({
        ownerIdx: itemIdx,
        el,
        x: item.liveX + Math.cos(angle) * startR,
        y: item.liveY + Math.sin(angle) * startR,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        maxRadius: (isDark ? 10 : 9) + Math.random() * 3.5,
        life: 1,
        decayRate: 0.34 + Math.random() * 0.12
      });
    }
  }

  function step(now) {
    if (!isHomeActive() || document.hidden) {
      rafId = null;
      lastFrameTime = 0;
      return;
    }

    if (!lastFrameTime) lastFrameTime = now;
    const dt = Math.min(0.05, (now - lastFrameTime) / 1000);
    lastFrameTime = now;

    if (activeIndex >= 0) {
      if (now - lastCreamEmit > 780) {
        lastCreamEmit = now;
        spawnDroplets(activeIndex, 'cream', 1);
      }
      if (now - lastDarkEmit > 1300) {
        lastDarkEmit = now;
        spawnDroplets(activeIndex, 'dark', 1);
      }
    }

    // 1. Partículas ambientales flotando en la banda
    if (bandWidth && bandHeight) {
      for (const dot of ambientDots) {
        dot.phase += dt * 1.1;
        dot.x += dot.vx * dt;
        dot.y += dot.vy * dt;
        if (dot.x < -0.02) dot.x = 1.02;
        if (dot.x > 1.02) dot.x = -0.02;
        if (dot.y < -0.05) dot.y = 1.05;
        if (dot.y > 1.05) dot.y = -0.05;

        const r = dot.r * (0.75 + Math.sin(dot.phase) * 0.25);
        dot.el.setAttribute('cx', (dot.x * bandWidth).toFixed(1));
        dot.el.setAttribute('cy', (dot.y * bandHeight).toFixed(1));
        dot.el.setAttribute('r', r.toFixed(1));
        dot.el.setAttribute('opacity', (0.28 + Math.sin(dot.phase) * 0.12).toFixed(2));
      }
    }

    // 2. Actualizar cada icono
    let cachedBandRect = null;
    for (const item of iconStates) {
      if (!item.baseMidR) continue;
      const isHovered = item.idx === activeIndex;
      const target = isHovered ? 1 : 0;
      const lerpSpeed = isHovered ? 8.5 : 10.5;
      item.hoverMix += (target - item.hoverMix) * Math.min(1, dt * lerpSpeed);
      item.phase += dt * (isHovered ? 1.5 : 0.7);
      item.darkPhase += dt * 1.05;

      // Sincronizar con el rect real solo mientras está en hover o en transición de retorno (evita el desfase vertical de scale(1.12))
      if (item.hoverMix > 0.01) {
        if (!cachedBandRect) cachedBandRect = band.getBoundingClientRect();
        syncItemRect(item, cachedBandRect);
      } else {
        item.liveX = item.baseX;
        item.liveY = item.baseY;
        item.liveMidR = item.baseMidR;
      }

      const idleMix = Math.max(0, 1 - item.hoverMix * 1.25);

      // --- A) Efecto SIN hover: satélites orbitales visibles alrededor del arco ---
      for (const sat of item.idleSatellites) {
        sat.phase += dt * sat.speed;
        if (idleMix <= 0.02) {
          sat.el.setAttribute('r', '0');
          continue;
        }
        const osc = (Math.sin(sat.phase) + 1) * 0.5;
        const deg = (CREAM_DROP_MIN + 8) + osc * (CREAM_DROP_MAX - CREAM_DROP_MIN - 16);
        const rad = degToRad(deg);
        const orbitR = item.baseMidR * (sat.orbitOffset + Math.sin(item.phase + sat.phase) * 0.035);
        sat.el.setAttribute('cx', (item.baseX + Math.cos(rad) * orbitR).toFixed(1));
        sat.el.setAttribute('cy', (item.baseY + Math.sin(rad) * orbitR).toFixed(1));
        sat.el.setAttribute('r', (sat.radius * idleMix).toFixed(1));
        sat.el.setAttribute('opacity', (0.78 * idleMix).toFixed(2));
      }

      if (idleMix > 0.02) {
        const idleDarkDeg = Math.sin(item.darkPhase * 0.85) * 26;
        const idleDarkRad = degToRad(idleDarkDeg);
        const idleDarkR = item.baseMidR * 1.12;
        item.idleDarkSat.setAttribute('cx', (item.baseX + Math.cos(idleDarkRad) * idleDarkR).toFixed(1));
        item.idleDarkSat.setAttribute('cy', (item.baseY + Math.sin(idleDarkRad) * idleDarkR).toFixed(1));
        item.idleDarkSat.setAttribute('r', (5.8 * idleMix).toFixed(1));
        item.idleDarkSat.setAttribute('opacity', (0.9 * idleMix).toFixed(2));
      } else {
        item.idleDarkSat.setAttribute('r', '0');
      }

      // --- B) Efecto CON hover: arco crema completo [54°..306°] alineado al rect real ---
      if (item.hoverMix < 0.03) {
        item.creamArcEl.setAttribute('opacity', '0');
        item.darkArcEl.setAttribute('opacity', '0');
        item.darkLobeEl.setAttribute('r', '0');
        for (const lobe of item.creamLobes) lobe.el.setAttribute('r', '0');
        continue;
      }

      const cx = item.liveX;
      const cy = item.liveY;
      const midR = item.liveMidR;
      const strokeW = item.baseStrokeW * (midR / item.baseMidR);

      item.creamArcEl.setAttribute('d', describeArc(cx, cy, midR, CREAM_ARC_START, CREAM_ARC_END));
      item.creamArcEl.setAttribute('stroke-width', (strokeW * item.hoverMix).toFixed(1));
      item.creamArcEl.setAttribute('opacity', item.hoverMix.toFixed(3));

      // 3 lóbulos cubriendo arriba, izquierda y abajo a lo largo de todo el arco blanco
      for (const lobe of item.creamLobes) {
        lobe.phaseOffset += dt * lobe.speed;
        const osc = (Math.sin(lobe.phaseOffset) + 1) * 0.5;
        const deg = lobe.sectorStart + osc * (lobe.sectorEnd - lobe.sectorStart);
        const rad = degToRad(deg);
        const bulgeR = midR * (1.0 + Math.sin(item.phase + lobe.phaseOffset) * 0.035);
        lobe.el.setAttribute('cx', (cx + Math.cos(rad) * bulgeR).toFixed(1));
        lobe.el.setAttribute('cy', (cy + Math.sin(rad) * bulgeR).toFixed(1));
        lobe.el.setAttribute('r', ((6.4 + Math.sin(item.phase + lobe.phaseOffset) * 1.4) * item.hoverMix).toFixed(1));
      }

      // Sector oscuro derecho sin blanco
      const rDarkArc = midR * 0.94;
      item.darkArcEl.setAttribute('d', describeArc(cx, cy, rDarkArc, DARK_ARC_START, DARK_ARC_END));
      item.darkArcEl.setAttribute('stroke-width', (strokeW * 1.4 * item.hoverMix).toFixed(1));
      item.darkArcEl.setAttribute('opacity', item.hoverMix.toFixed(3));

      const darkDeg = Math.sin(item.darkPhase) * 26;
      const darkRad = degToRad(darkDeg);
      const darkBulge = midR * 0.94;
      item.darkLobeEl.setAttribute('cx', (cx + Math.cos(darkRad) * darkBulge).toFixed(1));
      item.darkLobeEl.setAttribute('cy', (cy + Math.sin(darkRad) * darkBulge).toFixed(1));
      item.darkLobeEl.setAttribute('r', (7.5 * item.hoverMix).toFixed(1));
    }

    // 3. Gotas desprendiéndose en hover
    for (let i = droplets.length - 1; i >= 0; i--) {
      const d = droplets[i];
      const isOwnerActive = d.ownerIdx === activeIndex;
      const damping = Math.pow(0.55, dt);
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      d.vx *= damping;
      d.vy *= damping;
      d.life -= d.decayRate * dt * (isOwnerActive ? 1 : 3.8);

      if (d.life <= 0) {
        d.el.remove();
        droplets.splice(i, 1);
        continue;
      }

      const sizeCurve = d.life > 0.8 ? ((1 - d.life) / 0.2) * 0.35 + 0.65 : d.life / 0.8;
      const r = Math.max(0.4, d.maxRadius * sizeCurve);

      d.el.setAttribute('cx', d.x.toFixed(1));
      d.el.setAttribute('cy', d.y.toFixed(1));
      d.el.setAttribute('r', r.toFixed(1));
    }

    rafId = requestAnimationFrame(step);
  }

  function start() {
    if (!rafId && isHomeActive() && !document.hidden) {
      measureLayout();
      lastFrameTime = 0;
      rafId = requestAnimationFrame(step);
    }
  }

  function activateButton(idx, withIntentDelay = true) {
    clearTimeout(hoverIntentTimer);
    activeIndex = idx;
    const triggerBurst = () => {
      if (activeIndex !== idx) return;
      const now = performance.now();
      lastCreamEmit = now;
      lastDarkEmit = now;
      spawnDroplets(idx, 'cream', 3);
      spawnDroplets(idx, 'dark', 1);
    };

    if (withIntentDelay) {
      hoverIntentTimer = setTimeout(triggerBurst, 65);
    } else {
      triggerBurst();
    }
  }

  function deactivateButton(idx) {
    clearTimeout(hoverIntentTimer);
    if (activeIndex === idx) {
      activeIndex = -1;
    }
  }

  iconStates.forEach((item) => {
    item.btn.addEventListener('pointerenter', () => activateButton(item.idx, true));
    item.btn.addEventListener('pointerleave', () => deactivateButton(item.idx));
    item.btn.addEventListener('focus', () => activateButton(item.idx, false));
    item.btn.addEventListener('blur', () => deactivateButton(item.idx));
  });

  band.addEventListener('pointerleave', () => {
    clearTimeout(hoverIntentTimer);
    activeIndex = -1;
  });

  if (window.ResizeObserver) {
    const ro = new ResizeObserver(() => measureLayout());
    ro.observe(band);
  } else {
    window.addEventListener('resize', measureLayout);
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) start();
  });

  start();
  document.fonts?.ready?.then(() => measureLayout());

  return {
    syncVisibility() {
      if (isHomeActive()) {
        requestAnimationFrame(() => start());
      }
    }
  };
}
