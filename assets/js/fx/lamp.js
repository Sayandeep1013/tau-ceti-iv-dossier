/* E11 the lamp + X7 night veil (Dire Marsh [NIGHT] only). Loaded at every motion setting (A3):
   under reduced motion no veil is added, so plates simply show. The veil carries no text (A8). */
const RM = document.documentElement.classList.contains('rm');
const FINE = matchMedia('(pointer: fine)').matches;
let done = false;
export function init(panel) {
  if (!panel || done) return; done = true;
  if (RM) return;
  const { K } = window.TC4;
  const plates = [...panel.querySelectorAll('figure.plate[data-lamp]')];
  const all = panel.querySelector('[data-recover-all]');
  if (all) all.hidden = false;
  plates.forEach(fig => {
    const id = fig.dataset.lamp;
    if (K.has('lamp', id)) return;
    const frame = fig.querySelector('.frame'), cap = fig.querySelector('[data-state-text]');
    const veil = document.createElement('div'); veil.className = 'veil'; veil.setAttribute('aria-hidden', 'true');
    frame.append(veil);
    fig.tabIndex = 0; fig.setAttribute('aria-label', `${fig.dataset.label}, not recovered. Press Enter to recover.`);
    fig.dataset.rf = 'LAMP';
    if (cap) cap.textContent = 'NOT RECOVERED // INSPECT';
    let acc = 0, last = 0;
    const recover = () => {
      if (!veil.isConnected) return;
      veil.classList.add('x2', 'out');
      setTimeout(() => veil.remove(), 480);
      K.add('lamp', id); if (cap) cap.textContent = 'RECOVERED';
      fig.setAttribute('aria-label', `${fig.dataset.label}, recovered.`); fig.dataset.rf = `PLATE ${fig.dataset.pn}`;
    };
    if (FINE) fig.addEventListener('rf', e => {
      const r = frame.getBoundingClientRect();
      const x = Math.round((e.detail.x - r.left - 80) / 8) * 8, y = Math.round((e.detail.y - r.top - 80) / 8) * 8;
      veil.style.setProperty('--lx', x + 'px'); veil.style.setProperty('--ly', y + 'px');
      const now = performance.now(); if (last && now - last < 100) acc += now - last; last = now;
      if (acc >= 1200) recover();
    });
    fig.addEventListener('pointerleave', () => { last = 0; veil.style.setProperty('--lx', '-400px'); });
    fig.addEventListener('click', recover);
    fig.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); recover(); } });
    fig._recover = recover;
  });
  all?.addEventListener('click', () => plates.forEach(p => p._recover?.()));
}
