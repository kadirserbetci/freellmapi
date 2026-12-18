if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
window.addEventListener('pageshow', () => {
  const hash = window.location.hash;
  if (hash) {
    const el = document.querySelector(hash);
    if (el) {
      el.scrollIntoView({ block: 'start', behavior: 'instant' });
      return;
    }
  }
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
});

const toggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  }));
}

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

const mapUrl = 'https://maps.app.goo.gl/4jsDKbn8ioku2HZf9';
document.querySelectorAll('#mapBtn, #addressLink').forEach((link) => {
  link.href = mapUrl;
  link.target = '_blank';
  link.rel = 'noopener';
});

const talepForm = document.getElementById('talepForm');
if (talepForm) {
  talepForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) return form.reportValidity();
    const data = Object.fromEntries(new FormData(form));
    const message = `Yeni Servis Talebi\nAd Soyad: ${data.ad}\nTelefon: ${data.telefon}\nİlçe: ${data.ilce}\nAdres: ${data.adres}\nMarka: ${data.marka}\nTalep: ${data.ariza}\nNot: ${data.aciklama || '-'}`;
    window.open(`https://wa.me/905357212190?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
  });
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js'));
}
