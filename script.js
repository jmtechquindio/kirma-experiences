const WHATSAPP_NUMBER = '573212257107';
const messageByIntent = {
  general: 'Hola, quiero cotizar una experiencia con Experiencia Eje.',
  familia: 'Hola, quiero cotizar una experiencia familiar con Experiencia Eje.',
  empresa: 'Hola, quiero cotizar un evento empresarial con Experiencia Eje.',
  turismo: 'Hola, quiero cotizar una experiencia para hotel, finca o boda con Experiencia Eje.',
  alianza: 'Hola, quiero conocer el programa de alianzas comerciales de Experiencia Eje.'
};

function whatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

document.querySelectorAll('[data-wa]').forEach((link) => {
  link.addEventListener('click', () => {
    const intent = link.dataset.wa || 'general';
    link.href = whatsappUrl(messageByIntent[intent] || messageByIntent.general);
    link.target = '_blank';
    link.rel = 'noreferrer';
  });
});

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuToggle?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.nav a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

const form = document.querySelector('#quoteForm');
form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const message = [
    'Hola, quiero cotizar con Experiencia Eje.',
    '',
    `Nombre: ${data.get('nombre')}`,
    `WhatsApp: ${data.get('telefono')}`,
    `Ciudad: ${data.get('ciudad')}`,
    `Tipo de evento: ${data.get('tipo')}`,
    `Fecha: ${data.get('fecha')}`,
    `Asistentes: ${data.get('asistentes')}`,
    `Detalles: ${data.get('detalle') || 'Por definir'}`
  ].join('\n');
  window.open(whatsappUrl(message), '_blank', 'noopener,noreferrer');
});
