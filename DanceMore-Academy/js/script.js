function setLang(lang) {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
  document.querySelectorAll('.lang-switch button').forEach(b => b.classList.remove('active'));
  event.target.classList.add('active');
  document.documentElement.lang = lang;
}

// Carrusel
const images = document.querySelectorAll('.carousel img');
let current = 0;
if (images.length > 0) {
  setInterval(() => {
    images[current].classList.remove('active');
    current = (current + 1) % images.length;
    images[current].classList.add('active');
  }, 4000);
}

// Ver más en company packages
function toggleInfo(id) {
  const el = document.getElementById(id);
  if (el) {
    el.style.display = el.style.display === 'none' ? 'block' : 'none';
  }
}