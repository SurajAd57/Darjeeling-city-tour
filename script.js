const imageModal = document.getElementById('imageModal');
const modalImage = document.getElementById('modalImg');
const modalTitle = document.getElementById('imageModalTitle');

imageModal.addEventListener('show.bs.modal', (event) => {
  const trigger = event.relatedTarget;
  if (!(trigger instanceof HTMLElement)) return;

  modalImage.src = trigger.dataset.image;
  modalImage.alt = trigger.dataset.imageAlt || '';
  modalTitle.textContent = trigger.dataset.imageTitle || 'Photo preview';
});

imageModal.addEventListener('hidden.bs.modal', () => {
  modalImage.removeAttribute('src');
  modalImage.alt = '';
});

const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  formStatus.textContent = `Thanks, ${name}. The form is complete, but this demo does not send or store your details.`;
});

const visitDate = document.getElementById('visitDate');
const today = new Date();
today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
visitDate.min = today.toISOString().slice(0, 10);

document.getElementById('currentYear').textContent = String(new Date().getFullYear());

const navMenu = document.getElementById('navmenu');
navMenu.querySelectorAll('.nav-link').forEach((link) => {
  link.addEventListener('click', () => {
    if (window.matchMedia('(max-width: 991.98px)').matches) {
      bootstrap.Collapse.getInstance(navMenu)?.hide();
    }
  });
});
