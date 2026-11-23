const projectForm = document.querySelector('#project-form');
const briefOutput = document.querySelector('#brief-output');
const briefText = document.querySelector('#brief-text');
const briefStatus = document.querySelector('#brief-status');

const displayViews = {
  wall: ['studio-wall.jpg', 'Modular video wall in an industrial hall', 'Modular installation · Application concept'],
  advertising: ['studio-advertising.jpg', 'Freestanding advertising screen in a retail interior', 'Retail signage · Application concept'],
  cube: ['studio-cube.jpg', 'Curved Magic Cube LED display in an exhibition space', 'Wraparound display · Application concept'],
  indoor: ['indoor-display.jpg', 'Interior concept showing an LED video wall', 'Commercial interiors · Application concept'],
  outdoor: ['outdoor-display.jpg', 'Building façade with an illuminated outdoor screen', 'Building façades · Application concept'],
  poster: ['studio-folding.jpg', 'A freestanding poster and a folded display in a workshop', 'Portable signage · Application concept'],
  desk: ['mobile-reception.jpg', 'XUXIANG mobile counter with an integrated LED screen', 'Reception & exhibitions · Product demonstration'],
};

const rangeImage = document.querySelector('#range-image');
const rangeButtons = document.querySelectorAll('.range-list button');
for (const button of rangeButtons) {
  button.addEventListener('click', () => {
    const product = button.dataset.product;
    const [file, description, caption] = displayViews[product];
    rangeImage.src = 'assets/' + file;
    rangeImage.alt = description;
    rangeImage.classList.toggle('tall', product === 'desk');
    rangeImage.classList.toggle('product-shot', ['wall', 'advertising', 'poster', 'cube'].includes(product));
    document.querySelector('#range-name').textContent = button.textContent;
    document.querySelector('#range-caption').textContent = caption;
    for (const option of rangeButtons) {
      option.setAttribute('aria-pressed', String(option === button));
    }
  });
}

for (const shortcut of document.querySelectorAll('[data-show]')) {
  shortcut.addEventListener('click', () => {
    document.querySelector(`[data-product="${shortcut.dataset.show}"]`).click();
  });
}

function clearSelectedModel() {
  projectForm.elements.model.value = '';
  projectForm.querySelector('.model-selection').hidden = true;
}
projectForm.elements.application.addEventListener('change', clearSelectedModel);
document.querySelector('#clear-model').addEventListener('click', () => {
  clearSelectedModel();
  projectForm.dispatchEvent(new Event('input'));
  projectForm.elements.application.focus();
});
projectForm.addEventListener('input', () => {
  briefOutput.hidden = true;
  briefStatus.textContent = '';
});

projectForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const fields = new FormData(projectForm);
  const location = fields.get('location').trim();
  if (!location) {
    projectForm.elements.location.focus();
    briefStatus.textContent = 'Enter your project location.';
    return;
  }

  const details = fields.get('details').trim();
  briefText.value = [
    'XUXIANG LED | Project inquiry',
    `Location: ${location}`,
    `Application: ${fields.get('application')}`,
    fields.get('model') && `Model: ${fields.get('model')}`,
    details && `Project details: ${details}`,
  ].filter(Boolean).join('\n');
  const subject = encodeURIComponent('Xuxiang LED inquiry · ' + (fields.get('model') || fields.get('application')));
  const emailBody = encodeURIComponent(briefText.value.replace(/\n/g, '\r\n'));
  document.querySelector('#email-brief').href = document.querySelector('#sales-email').href +
    '?subject=' + subject + '&body=' + emailBody;
  document.querySelector('#whatsapp-brief').href = document.querySelector('#sales-whatsapp').href +
    '?text=' + encodeURIComponent(briefText.value);
  briefOutput.hidden = false;
  briefStatus.textContent = 'Your brief is ready. Review and send it in your email app or WhatsApp.';
});

document.querySelector('#copy-brief').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(briefText.value);
    briefStatus.textContent = 'Project brief copied.';
  } catch {
    briefText.select();
    briefStatus.textContent = 'Project brief selected. Use your device’s copy command.';
  }
});
