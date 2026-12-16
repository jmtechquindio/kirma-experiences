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

/* Motion graphics / life */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Scroll reveal
const revealEls = document.querySelectorAll('.reveal');
if (!reduceMotion && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('is-visible'));
}

// Stagger children for some containers
document.querySelectorAll('.experience-grid, .solutions, .process-steps, .trust-points, .corporate-list').forEach((container) => {
  Array.from(container.children).forEach((child, i) => {
    child.style.setProperty('--stagger', i);
  });
});

// Hero parallax (pointer)
const heroVisual = document.querySelector('[data-parallax]');
const heroCard = document.querySelector('.hero-card--main');
const floatTop = document.querySelector('.floating-tag--top');
const floatBottom = document.querySelector('.floating-tag--bottom');
if (!reduceMotion && heroVisual) {
  const onMove = (e) => {
    const r = heroVisual.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    heroVisual.style.setProperty('--px', x.toFixed(3));
    heroVisual.style.setProperty('--py', y.toFixed(3));
    if (heroCard) heroCard.style.transform = `rotate(-2deg) translate(${x * -10}px, ${y * -10}px)`;
    if (floatTop) floatTop.style.transform = `rotate(8deg) translate(${x * 18}px, ${y * 14}px)`;
    if (floatBottom) floatBottom.style.transform = `rotate(-7deg) translate(${x * -16}px, ${y * 12}px)`;
  };
  const reset = () => {
    if (heroCard) heroCard.style.transform = '';
    if (floatTop) floatTop.style.transform = '';
    if (floatBottom) floatBottom.style.transform = '';
  };
  window.addEventListener('mousemove', onMove, { passive: true });
  heroVisual.addEventListener('mouseleave', reset);
}

// Count-up for proof numbers
function animateCount(el) {
  const final = parseInt(el.textContent, 10);
  if (isNaN(final)) return;
  const duration = 900;
  const start = performance.now();
  const tick = (now) => {
    const p = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - p, 3);
    const val = Math.round(ease * final);
    el.textContent = String(val).padStart(2, '0');
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
if (!reduceMotion && 'IntersectionObserver' in window) {
  const countEls = document.querySelectorAll('.count-num');
  const cio = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { animateCount(e.target); cio.unobserve(e.target); }
    });
  }, { threshold: 0.6 });
  countEls.forEach((el) => cio.observe(el));
}

// Ambient confetti pop in hero
function spawnConfetti() {
  const scene = document.querySelector('.hero-card__scene');
  if (!scene || reduceMotion) return;
  const colors = ['#ff5a4e','#d9ef58','#fffaf0','#ffb3ad','#f7d44c'];
  for (let i = 0; i < 14; i++) {
    const p = document.createElement('span');
    p.className = 'burst';
    const size = 6 + Math.random() * 8;
    p.style.width = size + 'px';
    p.style.height = (size * (0.6 + Math.random()*0.8)) + 'px';
    p.style.background = colors[i % colors.length];
    p.style.left = (20 + Math.random() * 60) + '%';
    p.style.top = (20 + Math.random() * 40) + '%';
    p.style.setProperty('--dx', ((Math.random() - 0.5) * 180) + 'px');
    p.style.setProperty('--dy', ((Math.random() - 0.8) * 160) + 'px');
    p.style.setProperty('--rot', ((Math.random() - 0.5) * 360) + 'deg');
    p.style.animationDelay = (Math.random() * 0.4) + 's';
    scene.appendChild(p);
    p.addEventListener('animationend', () => p.remove());
  }
}
// burst on load and periodically
window.addEventListener('load', () => { spawnConfetti(); setInterval(spawnConfetti, 4200); });
// also burst when clicking the hero card
document.querySelector('.hero-card--main')?.addEventListener('click', spawnConfetti);

// Button ripple
document.querySelectorAll('.button').forEach((btn) => {
  btn.addEventListener('click', function (e) {
    const r = document.createElement('span');
    r.className = 'ripple';
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    r.style.width = r.style.height = size + 'px';
    r.style.left = (e.clientX - rect.left - size/2) + 'px';
    r.style.top = (e.clientY - rect.top - size/2) + 'px';
    this.appendChild(r);
    r.addEventListener('animationend', () => r.remove());
  });
});

// Make header solid on scroll
const header = document.querySelector('.site-header');
const onScroll = () => { header && header.classList.toggle('is-scrolled', window.scrollY > 10); };
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* Gallery: reveal real photos, keep designed placeholders when missing */
const photoSlots = document.querySelectorAll('.photo-slot');
photoSlots.forEach((slot) => {
  const img = slot.querySelector('img');
  if (!img) return;
  const show = () => { img.classList.add('is-loaded'); slot.classList.add('has-photo'); };
  const hide = () => { img.classList.remove('is-loaded'); slot.classList.remove('has-photo'); };
  if (img.complete && img.naturalWidth > 0) show(); else hide();
  img.addEventListener('load', show);
  img.addEventListener('error', hide);
});

// Lightbox for slots with real photos
const lightbox = document.createElement('div');
lightbox.className = 'lightbox';
lightbox.innerHTML = '<button class="lightbox__close" aria-label="Cerrar">×</button><button class="lightbox__nav lightbox__prev" aria-label="Anterior">‹</button><img alt="" /><button class="lightbox__nav lightbox__next" aria-label="Siguiente">›</button><span class="lightbox__caption"></span>';
document.body.appendChild(lightbox);
const lbImg = lightbox.querySelector('img');
const lbCaption = lightbox.querySelector('.lightbox__caption');
const loadedSlots = () => Array.from(photoSlots).filter((s) => s.classList.contains('has-photo'));
let current = 0;
function openLightbox(i) {
  const slots = loadedSlots();
  if (!slots.length) return;
  current = (i + slots.length) % slots.length;
  const slot = slots[current];
  lbImg.src = slot.querySelector('img').src;
  lbCaption.textContent = slot.dataset.caption || '';
  lightbox.classList.add('is-open');
}
function closeLightbox() { lightbox.classList.remove('is-open'); lbImg.src = ''; }
photoSlots.forEach((slot) => slot.addEventListener('click', () => {
  const i = loadedSlots().indexOf(slot);
  if (i >= 0) openLightbox(i);
}));
lightbox.querySelector('.lightbox__close').addEventListener('click', closeLightbox);
lightbox.querySelector('.lightbox__prev').addEventListener('click', () => openLightbox(current - 1));
lightbox.querySelector('.lightbox__next').addEventListener('click', () => openLightbox(current + 1));
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('is-open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') openLightbox(current - 1);
  if (e.key === 'ArrowRight') openLightbox(current + 1);
});
