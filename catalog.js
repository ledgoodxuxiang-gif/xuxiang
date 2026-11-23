const panels = [...document.querySelectorAll('.spec-panel')];
const seriesPicker = document.querySelector('#spec-series');
const productsMenu = document.querySelector('.products-menu');
const familyRail = document.querySelector('.family-rail');
const previousSeries = document.querySelector('.rail-prev');
const nextSeries = document.querySelector('.rail-next');
const modelPicker = document.querySelector('#spec-model');
const comparison = document.querySelector('#comparison');
const modelApplication = {
  'spec-indoor-rental': 'Indoor LED display',
  'spec-outdoor-rental': 'Outdoor LED display',
  'spec-indoor-fixed': 'Indoor LED display',
  'spec-outdoor-fixed': 'Outdoor LED display',
};

function highlightModel() {
  const panel = document.getElementById(seriesPicker.value);
  const column = modelPicker.selectedIndex + 1;
  for (const row of panel.querySelector('table').rows) {
    for (const cell of row.cells) cell.classList.toggle('model-column', cell.cellIndex === column);
  }
  const scroller = panel.querySelector('.table-scroll');
  const headers = panel.querySelector('thead tr').cells;
  scroller.scrollLeft += headers[column].getBoundingClientRect().left -
    scroller.getBoundingClientRect().left - headers[0].offsetWidth;
}

function showSeries(id) {
  if (!panels.some(panel => panel.id === id)) return;
  for (const panel of panels) panel.hidden = panel.id !== id;
  seriesPicker.value = id;
  const headers = document.getElementById(id).querySelectorAll('thead th[scope="col"]');
  modelPicker.replaceChildren(...Array.from(headers).slice(1).map(header => new Option(header.textContent)));
  for (const card of familyRail.querySelectorAll('.family-card')) {
    if (card.hash === '#' + id) card.setAttribute('aria-current', 'true');
    else card.removeAttribute('aria-current');
  }
  highlightModel();
}

function followSeriesLink() {
  const id = location.hash.slice(1);
  if (!panels.some(panel => panel.id === id)) return;
  showSeries(id);
  comparison.scrollIntoView();
}

showSeries(seriesPicker.value);
followSeriesLink();
window.addEventListener('hashchange', followSeriesLink);
seriesPicker.addEventListener('change', () => {
  showSeries(seriesPicker.value);
  history.replaceState(null, '', '#' + seriesPicker.value);
});
modelPicker.addEventListener('change', highlightModel);
document.querySelector('#use-model').addEventListener('click', () => {
  const form = document.querySelector('#project-form');
  form.elements.model.value = seriesPicker.selectedOptions[0].textContent + ' · ' + modelPicker.value;
  form.elements.application.value = modelApplication[seriesPicker.value];
  form.querySelector('.model-selection').hidden = false;
  form.dispatchEvent(new Event('input'));
});
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#spec-"]');
  if (link) {
    event.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    followSeriesLink();
  }
  if (!event.target.closest('.products-menu summary')) productsMenu.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && productsMenu.open) {
    productsMenu.open = false;
    productsMenu.querySelector('summary').focus();
  }
});

function updateRailButtons() {
  previousSeries.disabled = familyRail.scrollLeft <= 1;
  nextSeries.disabled = familyRail.scrollLeft + familyRail.clientWidth >= familyRail.scrollWidth - 1;
}
function scrollSeries(direction) {
  const card = familyRail.querySelector('.family-card');
  const gap = parseFloat(getComputedStyle(familyRail).columnGap);
  familyRail.scrollBy({ left: direction * (card.offsetWidth + gap) });
}
previousSeries.addEventListener('click', () => scrollSeries(-1));
nextSeries.addEventListener('click', () => scrollSeries(1));
familyRail.addEventListener('scroll', updateRailButtons);
new ResizeObserver(updateRailButtons).observe(familyRail);
updateRailButtons();

