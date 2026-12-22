// El titular de la calculadora cambia mientras marcas: aquí se vuelve a componer para que llene el papel de lado a lado.
// Es lo mismo que hace imprenta.py al montar la web, pero en el navegador. El h2 de verdad sigue ahí, para quien lo oye.
const h2 = document.getElementById('res-titular');
if (h2) {
  const LADO = 0.035; // blanco que trae cada letra a los lados, en «em»
  const EM = 0.675, ALTO = innerWidth < 900 ? 20 : 19, PUNTOS = [50, 65, 80, 100, 125, 150];
  const FLOJAS = new Set('DE LA EL LO UN UNA A Y O EN CON SU TU SE QUE PARA POR SIN ES SI NO ESO TE'.split(' '));
  const peso = (w) => (w >= 80 ? 900 : Math.round(760 + ((w - 50) / 30) * 140));
  const metro = Object.assign(document.createElement('span'), { ariaHidden: 'true' });
  metro.style.cssText = 'display:inline-block;white-space:pre;font:100px Cartel;text-transform:uppercase';
  const caja = document.createElement('div');  // fuera de la vista y sin ensanchar la página
  caja.style.cssText = 'position:absolute;top:0;left:0;width:0;height:0;overflow:hidden;visibility:hidden';
  caja.append(metro);
  document.body.append(caja);
  const cartel = document.createElement('p');
  cartel.className = 'rot res-cartel';
  cartel.setAttribute('aria-hidden', 'true');

  const medir = (t) => PUNTOS.map((w) => {
    metro.textContent = t;
    metro.style.fontVariationSettings = `"wdth" ${w},"wght" ${peso(w)}`;
    return metro.getBoundingClientRect().width / 100 - 2 * LADO;
  });
  // Entre dos puntos del eje el ancho crece en línea recta: se despeja la anchura que hace falta.
  function ajustar(t) {
    const m = medir(t), quiero = (100 * EM) / ALTO;
    if (quiero <= m[0]) return [50, 99.6 / m[0]];
    for (let i = 1; i < m.length; i += 1) {
      if (quiero <= m[i]) return [PUNTOS[i - 1] + ((quiero - m[i - 1]) / (m[i] - m[i - 1])) * (PUNTOS[i] - PUNTOS[i - 1]), 99.6 / quiero];
    }
    return [150, 99.6 / m.at(-1)];
  }
  const visto = new Map();
  const linea = (t) => { if (!visto.has(t)) visto.set(t, ajustar(t)); return visto.get(t); };
  function partir(texto) {
    const p = texto.split(' ');
    let mejor = null;
    const probar = (desde, lineas, nota) => {
      if (desde === p.length) {
        const n = nota / lineas.length + lineas.length * 0.02;
        if (!mejor || n < mejor[0]) mejor = [n, lineas];
        return;
      }
      if (lineas.length === 6) return;
      for (let i = desde + 1; i <= Math.min(p.length, desde + 5); i += 1) {
        const t = p.slice(desde, i).join(' '), [w, em] = linea(t), limpias = t.toUpperCase().replace(/[¿?¡!:;,.]/g, '').split(' ');
        const floja = limpias.every((x) => FLOJAS.has(x)) ? 1.5 : FLOJAS.has(limpias.at(-1)) && i < p.length ? 0.5 : 0;
        probar(i, [...lineas, t], nota + Math.abs(Math.log((em * EM) / ALTO)) * 1.6 + Math.abs(w - 95) / 200 + floja);
      }
    };
    probar(0, [], 0);
    return mejor[1];
  }
  function componer() {
    const texto = h2.textContent.trim().replace(/\s+/g, ' ');
    cartel.replaceChildren(...partir(texto).flatMap((t, i) => {
      const [w, em] = linea(t), s = document.createElement('span');
      s.textContent = t;
      for (const x of 'mo') { s.style.setProperty(`--w${x}`, w.toFixed(1)); s.style.setProperty(`--p${x}`, peso(w)); s.style.setProperty(`--t${x}`, em.toFixed(3)); s.style.setProperty(`--i${x}`, `-${LADO}em`); }
      return i ? [document.createElement('br'), s] : [s];
    }));
  }
  document.fonts.load('900 100px Cartel').then(() => {
    h2.before(cartel);
    h2.className = 'oculto';
    componer();
    new MutationObserver(componer).observe(h2, { childList: true, characterData: true, subtree: true });
  });
}
