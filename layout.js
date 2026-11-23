const layoutForm = document.querySelector('#layout-form');
const layoutResult = document.querySelector('#layout-result');
const useLayout = document.querySelector('#use-layout');
const cabinetPicker = layoutForm.elements.cabinet;
let layoutSummary = '';

function clearEstimate() {
  layoutSummary = '';
  layoutResult.replaceChildren();
  useLayout.hidden = true;
}

function syncCabinets() {
  const selectedSize = cabinetPicker.value;
  const panel = document.getElementById(seriesPicker.value);
  const sizes = Array.from(panel.querySelectorAll('[data-cabinet-mm]'), row => row.dataset.cabinetMm);
  cabinetPicker.replaceChildren(...sizes.map(size => new Option(size.replace('x', ' × '), size)));
  if (sizes.includes(selectedSize)) cabinetPicker.value = selectedSize;
  document.querySelector('#layout-model').textContent = seriesPicker.selectedOptions[0].textContent + ' · ' + modelPicker.value;
  clearEstimate();
}

comparison.addEventListener('modelchange', syncCabinets);
layoutForm.addEventListener('input', clearEstimate);
syncCabinets();
function openPlanner() {
  const planner = document.querySelector('#layout-planner');
  planner.open = true;
  planner.scrollIntoView();
  planner.querySelector('summary').focus({ preventScroll: true });
}
document.querySelector('#plan-size').addEventListener('click', openPlanner);

layoutForm.addEventListener('submit', event => {
  event.preventDefault();
  clearEstimate();
  const [cabinetWidth, cabinetHeight] = cabinetPicker.value.split('x').map(Number);
  const width = layoutForm.elements.width.valueAsNumber;
  const height = layoutForm.elements.height.valueAsNumber;
  // Calculate in millimetres so exact fits survive decimal metre conversion.
  const columns = Math.floor(Math.round(width * 1000) / cabinetWidth);
  const rows = Math.floor(Math.round(height * 1000) / cabinetHeight);
  if (!columns || !rows) {
    layoutResult.textContent = 'The available space is smaller than one cabinet. Check the dimensions or choose another cabinet size.';
    return;
  }
  const screenWidth = columns * cabinetWidth / 1000;
  const screenHeight = rows * cabinetHeight / 1000;
  const area = screenWidth * screenHeight;
  const panel = document.getElementById(seriesPicker.value);
  const cellIndex = modelPicker.selectedIndex + 1;
  const resolutionRow = panel.querySelector('[data-cabinet-mm="' + cabinetPicker.value + '"]');
  const [pixelWidth, pixelHeight] = resolutionRow.cells[cellIndex].textContent.split('×').map(Number);
  const [maxPower, avgPower] = panel.querySelector('[data-power-density]').cells[cellIndex].textContent.split('/').map(Number);
  const metrics = [
    ['Cabinets', `${columns * rows} (${columns} wide × ${rows} high)`],
    ['Screen dimensions', `${screenWidth} × ${screenHeight} m`],
    ['Native resolution', `${columns * pixelWidth} × ${rows * pixelHeight} px`],
    ['Display power (avg / max)', `${(avgPower * area / 1000).toFixed(2)} / ${(maxPower * area / 1000).toFixed(2)} kW`],
  ];
  const list = document.createElement('dl');
  for (const [label, value] of metrics) {
    const group = document.createElement('div');
    const term = document.createElement('dt');
    const detail = document.createElement('dd');
    term.textContent = label;
    detail.textContent = value;
    group.append(term, detail);
    list.append(group);
  }
  // Scale the opening into a 2:1 drawing area, preserving its real proportions.
  const diagram = document.createElement('figure');
  diagram.className = 'cabinet-diagram';
  const drawing = document.createElement('div');
  drawing.className = 'layout-drawing';
  drawing.setAttribute('aria-hidden', 'true');
  const opening = document.createElement('div');
  opening.className = 'layout-opening';
  opening.style.width = Math.min(1, width / height / 2) * 100 + '%';
  opening.style.height = Math.min(1, height / width * 2) * 100 + '%';
  const screen = document.createElement('div');
  screen.className = 'layout-screen';
  screen.style.width = screenWidth / width * 100 + '%';
  screen.style.height = screenHeight / height * 100 + '%';
  if (columns <= 40 && rows <= 24) {
    screen.classList.add('with-cabinets');
    screen.style.backgroundSize = (100 / columns) + '% ' + (100 / rows) + '%';
  }
  const caption = document.createElement('figcaption');
  caption.textContent = `Available space  ·  ${width} × ${height} m`;
  opening.append(screen);
  drawing.append(opening);
  diagram.append(drawing, caption);
  layoutResult.append(diagram, list);
  layoutSummary = [
    `Estimated layout for ${width} × ${height} m available space`,
    `Cabinet size: ${cabinetWidth} × ${cabinetHeight} mm`,
    ...metrics.map(([label, value]) => label + ': ' + value),
  ].join('\n');
  useLayout.hidden = false;
  const availableMm = Math.round(width * 1000) + 'x' + Math.round(height * 1000);
  const series = seriesPicker.value.slice('spec-'.length);
  history.replaceState(null, '', '#layout-' + [series, modelPicker.value, cabinetPicker.value, availableMm].join('/'));
});

useLayout.addEventListener('click', () => addModelToInquiry(layoutSummary));

function restoreLayout() {
  if (!location.hash.startsWith('#layout-')) return;
  const [series, model, cabinet, space] = location.hash.slice('#layout-'.length).split('/');
  const panel = panels.find(option => option.id === 'spec-' + series);
  if (!panel || !/^\d{1,7}x\d{1,7}$/.test(space)) return;
  const headers = Array.from(panel.querySelector('thead tr').cells).slice(1);
  if (!headers.some(cell => cell.textContent === model)) return;
  const sizes = Array.from(panel.querySelectorAll('[data-cabinet-mm]'), row => row.dataset.cabinetMm);
  if (!sizes.includes(cabinet)) return;
  const dimensions = space.split('x').map(Number);
  if (!dimensions.every(mm => mm >= 1 && mm <= 1000000)) return;
  showSeries(panel.id, model);
  cabinetPicker.value = cabinet;
  layoutForm.elements.width.value = dimensions[0] / 1000;
  layoutForm.elements.height.value = dimensions[1] / 1000;
  openPlanner();
  layoutForm.requestSubmit();
}
restoreLayout();
window.addEventListener('hashchange', restoreLayout);
