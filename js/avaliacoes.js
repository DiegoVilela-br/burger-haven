// avaliacoes.js — monta a seção de avaliações a partir de uma lista de dados

const avaliacoes = [
  { nome: 'Cliente Exemplo 1', nota: 5, texto: 'Pão macio e carne no ponto. O pedido chegou rápido.' },
  { nome: 'Cliente Exemplo 2', nota: 5, texto: 'O Burger Inferno vale cada mordida. Já virou meu favorito.' },
  { nome: 'Cliente Exemplo 3', nota: 4, texto: 'Ótimo sabor e atendimento no WhatsApp bem tranquilo.' },
  { nome: 'Cliente Exemplo 4', nota: 3, texto: 'Muito bom o lanche, não dou uma nota maior devido a demora para entregar meu pedido.'}
];

function criarEstrelas(nota) {
  return '★'.repeat(nota) + '☆'.repeat(5 - nota);
}

function criarCard(avaliacao) {
  const card = document.createElement('article');
  card.className = 'review-card';

  const estrelas = document.createElement('span');
  estrelas.className = 'stars';
  estrelas.setAttribute('role', 'img');
  estrelas.setAttribute('aria-label', `Nota ${avaliacao.nota} de 5`);
  estrelas.textContent = criarEstrelas(avaliacao.nota);

  const texto = document.createElement('p');
  texto.textContent = `“${avaliacao.texto}”`;

  const autor = document.createElement('p');
  autor.className = 'review-author';
  autor.textContent = avaliacao.nome;

  card.append(estrelas, texto, autor);
  return card;
}

function renderAvaliacoes() {
  const grid = document.getElementById('reviews-grid');
  const resumo = document.getElementById('reviews-summary');

  avaliacoes.forEach((avaliacao) => grid.append(criarCard(avaliacao)));

  const soma = avaliacoes.reduce((total, a) => total + a.nota, 0);
  const media = soma / avaliacoes.length;
  resumo.textContent = `Nota média ${media.toFixed(1).replace('.', ',')} de 5 · ${avaliacoes.length} avaliações`;
}

renderAvaliacoes();