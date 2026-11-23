const projectForm = document.querySelector('#project-form');
const briefOutput = document.querySelector('#brief-output');
const briefText = document.querySelector('#brief-text');
const briefStatus = document.querySelector('#brief-status');
const inquiryLayout = document.querySelector('#inquiry-layout');

const displayViews = {
  wall: {
    file: 'studio-wall.jpg',
    alt: 'Modular video wall in an industrial hall',
    caption: 'Modular installation · Application concept',
    application: 'Modular LED wall system',
    advice: 'For a stage backdrop, send the wall width, height and closest audience distance so we can match the panel pitch and cabinet layout.',
  },
  indoor: {
    file: 'indoor-display.jpg',
    alt: 'Interior concept showing an LED video wall',
    caption: 'Commercial interiors · Application concept',
    application: 'Indoor LED display',
    advice: 'For a meeting room or control room, measure the available wall and the distance to the front row. Tell us whether the cabinets can be accessed from behind.',
  },
  outdoor: {
    file: 'outdoor-display.jpg',
    alt: 'Building façade with an illuminated outdoor screen',
    caption: 'Building façades · Application concept',
    application: 'Outdoor LED display',
    advice: 'For a façade or roadside screen, tell us the mounting location, hours of direct sun and typical viewing distance. A site photo helps us discuss access for servicing.',
  },
  advertising: {
    file: 'studio-advertising.jpg',
    alt: 'Freestanding advertising screen in a retail interior',
    caption: 'Retail signage · Application concept',
    application: 'Advertising screen',
    advice: 'For a shop entrance or showroom, tell us the available floor space, whether the unit will move between locations and how customers approach the screen.',
  },
  poster: {
    file: 'studio-folding.jpg',
    alt: 'A freestanding poster and a folded display in a workshop',
    caption: 'Portable signage · Application concept',
    application: 'Foldable LED poster',
    advice: 'For exhibitions and pop-up stores, check the route from storage to the stand. Send the doorway width, storage space and number of displays you need.',
  },
  cube: {
    file: 'studio-cube.jpg',
    alt: 'Curved Magic Cube LED display in an exhibition space',
    caption: 'Wraparound display · Application concept',
    application: 'Magic Cube LED display',
    advice: 'For a display that wraps around a feature, send a sketch with the footprint and the sides visitors will see. Include the viewing distance at the nearest point.',
  },
  desk: {
    file: 'mobile-reception.jpg',
    alt: 'XUXIANG mobile counter with an integrated LED screen',
    caption: 'Reception & exhibitions · Product demonstration',
    application: 'Mobile LED reception desk',
    advice: 'For a reception or exhibition counter, tell us the counter width and where staff and visitors will stand. Include any limits on access through doors or lifts.',
  },
};

const rangeImage = document.querySelector('#range-image');
const rangeButtons = document.querySelectorAll('.range-list button');
for (const button of rangeButtons) {
  button.addEventListener('click', () => {
    const product = button.dataset.product;
    const { file, alt, caption, advice } = displayViews[product];
    rangeImage.src = 'assets/' + file;
    rangeImage.alt = alt;
    rangeImage.classList.toggle('tall', product === 'desk');
    rangeImage.classList.toggle('product-shot', ['wall', 'advertising', 'poster', 'cube'].includes(product));
    document.querySelector('#range-name').textContent = button.textContent;
    document.querySelector('#range-caption').textContent = caption;
    document.querySelector('#range-advice').textContent = advice;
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
  inquiryLayout.textContent = '';
  inquiryLayout.hidden = true;
}
projectForm.elements.application.addEventListener('change', clearSelectedModel);
document.querySelector('#range-inquiry').addEventListener('click', () => {
  const product = document.querySelector('.range-list [aria-pressed="true"]').dataset.product;
  clearSelectedModel();
  projectForm.elements.application.value = displayViews[product].application;
  projectForm.dispatchEvent(new Event('input'));
});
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
    inquiryLayout.textContent,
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
