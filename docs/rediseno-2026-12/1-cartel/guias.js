// Lista de guías: buscador y temas. Sin JavaScript se ven todas.
const llano = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const buscar = document.getElementById('buscar');
const temas = [...document.querySelectorAll('.filtro-temas button')];
const guias = [...document.querySelectorAll('[data-guia]')];
const resto = document.getElementById('resto-guias');
const mas = document.getElementById('ver-mas');
const vacio = document.getElementById('sin-resultados');
let tema = new URLSearchParams(location.search).get('tema') || '';
let todas = false;

function pintar() {
  const palabras = llano(buscar.value).split(/\s+/).filter(Boolean);
  const filtrando = palabras.length > 0 || tema !== '';
  let visibles = 0;
  for (const g of guias) {
    const vale = (!tema || g.dataset.tema === tema) && palabras.every((p) => g.dataset.texto.includes(p));
    g.hidden = !vale;
    if (vale) visibles += 1;
  }
  resto.hidden = !filtrando && !todas;
  mas.hidden = filtrando || todas;
  vacio.hidden = visibles > 0;
  document.getElementById('lista-guias').classList.toggle('filtrada', filtrando);
  for (const b of temas) b.setAttribute('aria-pressed', String(b.dataset.tema === tema));
}
for (const b of temas) b.addEventListener('click', () => { tema = b.dataset.tema; pintar(); });
buscar.addEventListener('input', pintar);
mas.addEventListener('click', () => { todas = true; pintar(); resto.querySelector('a')?.focus(); });
pintar();
