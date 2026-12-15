// main.js — página inicial: clicar numa miniatura troca a foto principal
const heroImage = document.getElementById('hero-image');
const thumbs = document.querySelectorAll('.thumb');
const heroNome = document.getElementById('hero-nome');
const heroPreco = document.getElementById('hero-preco');

thumbs.forEach((thumb) => {
  thumb.addEventListener('click', () => {
    heroImage.src = thumb.dataset.large; // data-large vem do HTML
    heroImage.alt = thumb.dataset.alt;
    thumbs.forEach((t) => t.classList.remove('active'));
    thumb.classList.add('active');
    heroNome.textContent = thumb.dataset.nome;
    heroPreco.textContent = thumb.dataset.preco;
  });
});

// Botão Favoritar: alterna o coração, atualiza a contagem e lembra a escolha
const favoriteBtn = document.getElementById('favorite-btn');
const favoriteCount = document.getElementById('favorite-count');
const BASE_COUNT = 42;

function renderFavorite(favorited) {
  favoriteBtn.setAttribute('aria-pressed', String(favorited));
  favoriteCount.textContent = BASE_COUNT + (favorited ? 1 : 0);
}

let favorited = localStorage.getItem('burger-haven:favorito') === 'sim';
renderFavorite(favorited);

favoriteBtn.addEventListener('click', () => {
  favorited = !favorited;
  localStorage.setItem('burger-haven:favorito', favorited ? 'sim' : 'nao');
  renderFavorite(favorited);
});
