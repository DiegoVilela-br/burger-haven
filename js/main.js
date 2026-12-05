// main.js — página inicial: clicar numa miniatura troca a foto principal
const heroImage = document.getElementById('hero-image');
const thumbs = document.querySelectorAll('.thumb');

thumbs.forEach((thumb) => {
  thumb.addEventListener('click', () => {
    heroImage.src = thumb.dataset.large; // data-large vem do HTML
    heroImage.alt = thumb.dataset.alt;
    thumbs.forEach((t) => t.classList.remove('active'));
    thumb.classList.add('active');
  });
});
