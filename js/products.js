// products.js — dados do cardápio, carrinho e link do WhatsApp

// Número no formato internacional, só dígitos (ex.: "5511999999999").
// Vazio = o WhatsApp deixa escolher o contato.
const WHATSAPP_NUMBER = '';

// Preços em centavos (evita erros de arredondamento com decimais)
const produtos = [
  { id: 'inferno', categoria: 'Burgers', nome: 'Burger Inferno', descricao: 'Blend bovino 160g, cheddar, bacon e cebola caramelizada no pão brioche.', preco: 3890, imagem: 'assets/images/burger-inferno-thumb.jpg', alt: 'Hambúrguer com bacon e cebola caramelizada diante de chamas' },
  { id: 'classico', categoria: 'Burgers', nome: 'Clássico Cheddar', descricao: 'Blend bovino 160g, cheddar derretido, alface e tomate.', preco: 3290, imagem: 'assets/images/burger-classico-thumb.jpg', alt: 'Hambúrguer clássico com cheddar, alface e tomate' },
  { id: 'haven', categoria: 'Burgers', nome: 'Burger Haven', descricao: 'Blend bovino 160g, cheddar, alface, tomate e o molho da casa.', preco: 3690, imagem: 'assets/images/burger-haven-thumb.jpg', alt: 'Hambúrguer desmontado no ar com molho de queijo escorrendo' },
  { id: 'duplo', categoria: 'Burgers', nome: 'Duplo Bacon', descricao: 'Dois blends de 160g, cheddar em dobro e bacon crocante.', preco: 4490, imagem: 'assets/images/burger-duplo-thumb.jpg', alt: 'Hambúrguer duplo com cheddar e bacon ao lado de tomates' },
  { id: 'batata', categoria: 'Acompanhamentos', nome: 'Batata Frita', descricao: 'Porção crocante com sal e páprica.', preco: 1890, imagem: 'assets/images/batata-frita-thumb.jpg', alt: 'Porção de batatas fritas douradas com páprica em cestinha preta' },
  { id: 'refri', categoria: 'Bebidas', nome: 'Refrigerante Lata', descricao: '350 ml, gelado.', preco: 700, imagem: 'assets/images/refrigerante-lata-thumb.jpg', alt: 'Lata de refrigerante gelada com gotas de condensação ao lado de copo com gelo' },
  { id: 'smash', categoria: 'Burgers', nome: 'Smash da Casa', descricao: 'Dois smash de 90g prensados na chapa, cheddar e molho da casa.', preco: 2890, imagem: '', alt: '' },
  { id: 'frango', categoria: 'Burgers', nome: 'Frango Crocante', descricao: 'Filé de frango empanado, alface, tomate e maionese temperada.', preco: 3190, imagem: '', alt: '' },
  { id: 'veggie', categoria: 'Burgers', nome: 'Veggie Haven', descricao: 'Hambúrguer de grão-de-bico, queijo, alface, tomate e molho da casa.', preco: 2990, imagem: '', alt: '' },
  { id: 'batata-cheddar', categoria: 'Acompanhamentos', nome: 'Batata Cheddar e Bacon', descricao: 'Batata frita coberta com cheddar cremoso e bacon crocante.', preco: 2490, imagem: 'assets/images/batata-frita-thumb.jpg', alt: 'Batata frita com cheddar e bacon' },
  { id: 'onion', categoria: 'Acompanhamentos', nome: 'Onion Rings', descricao: 'Anéis de cebola empanados, crocantes, com molho da casa.', preco: 1990, imagem: '', alt: '' },
  { id: 'nuggets', categoria: 'Acompanhamentos', nome: 'Nuggets da Casa', descricao: '10 unidades crocantes com molho à escolha.', preco: 2190, imagem: '', alt: '' },
  { id: 'mandioca', categoria: 'Acompanhamentos', nome: 'Mandioca Frita', descricao: 'Porção dourada e macia por dentro, com sal e páprica.', preco: 1890, imagem: '', alt: '' },
  { id: 'suco', categoria: 'Bebidas', nome: 'Suco Natural', descricao: 'Laranja ou maracujá, 400 ml, feito na hora.', preco: 990, imagem: '', alt: '' },
  { id: 'milkshake', categoria: 'Bebidas', nome: 'Milkshake', descricao: 'Chocolate, morango ou baunilha, 400 ml bem cremoso.', preco: 1890, imagem: '', alt: '' },
  { id: 'cha', categoria: 'Bebidas', nome: 'Chá Gelado', descricao: 'Limão ou pêssego, 400 ml gelado.', preco: 890, imagem: '', alt: '' },
  { id: 'agua', categoria: 'Bebidas', nome: 'Água Mineral', descricao: '500 ml, com ou sem gás.', preco: 400, imagem: '', alt: '' },
  { id: 'combo-haven', categoria: 'Combos', nome: 'Combo Haven', descricao: 'Burger Haven + batata frita + refrigerante lata. Economize no conjunto!', preco: 5290, imagem: 'assets/images/burger-haven-thumb.jpg', alt: 'Combo com hambúrguer, batata e refrigerante' },
  { id: 'combo-duplo', categoria: 'Combos', nome: 'Combo Duplo Bacon', descricao: 'Duplo Bacon + batata cheddar e bacon + refrigerante lata.', preco: 6490, imagem: 'assets/images/burger-duplo-thumb.jpg', alt: 'Combo duplo bacon com batata e refrigerante' },
  { id: 'combo-casal', categoria: 'Combos', nome: 'Combo Casal', descricao: '2 burgers à escolha + 2 batatas fritas + 2 refrigerantes lata.', preco: 8990, imagem: 'assets/images/burger-classico-thumb.jpg', alt: 'Combo para casal com dois hambúrgueres' },
  { id: 'combo-familia', categoria: 'Combos', nome: 'Combo Família', descricao: '4 burgers + 2 porções grandes de batata + refrigerante 2 litros.', preco: 12990, imagem: 'assets/images/burger-inferno-thumb.jpg', alt: 'Combo família com hambúrgueres e acompanhamentos' },
];
const categorias = ['Todos', 'Combos', 'Burgers', 'Acompanhamentos', 'Bebidas'];

// Estado da página: o que está selecionado agora
let categoriaAtual = 'Todos';
// ----- Carrinho salvo no navegador (localStorage) -----
const CHAVE_CARRINHO = 'burger-haven:carrinho';

function carregarCarrinho() {
  try {
    const salvo = localStorage.getItem(CHAVE_CARRINHO);
    return salvo ? JSON.parse(salvo) : {};
  } catch (erro) {
    return {}; // texto corrompido ou storage bloqueado: começa vazio
  }
}

function salvarCarrinho() {
  try {
    localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(carrinho));
  } catch (erro) {
    // sem espaço ou bloqueado: o site continua funcionando, só não salva
  }
}

const carrinho = carregarCarrinho(); // { idDoProduto: quantidade }

const formatarPreco = (centavos) =>
  (centavos / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

// ----- Desenhar na tela -----
function renderAbas() {
  document.getElementById('tabs').innerHTML = categorias
    .map((c) => `<button class="tab${c === categoriaAtual ? ' active' : ''}" data-categoria="${c}" aria-pressed="${c === categoriaAtual}">${c}</button>`)
    .join('');
}

function renderProdutos() {
  const lista = produtos.filter((p) => categoriaAtual === 'Todos' || p.categoria === categoriaAtual);
  document.getElementById('menu-grid').innerHTML = lista
    .map((p) => `
      <article class="product-card">
        ${p.imagem
        ? `<img src="${p.imagem}" alt="${p.alt}" width="400" height="400" loading="lazy">`
        : `<div class="product-placeholder">${p.categoria}</div>`}
        <div class="product-info">
          <h2>${p.nome}</h2>
          <p>${p.descricao}</p>
          <div class="product-footer">
            <span class="price">${formatarPreco(p.preco)}</span>
            <div class="qty">
              <button class="qty-btn" data-id="${p.id}" data-delta="-1" aria-label="Remover ${p.nome}">−</button>
              <span aria-live="polite">${carrinho[p.id] || 0}</span>
              <button class="qty-btn" data-id="${p.id}" data-delta="1" aria-label="Adicionar ${p.nome}">+</button>
            </div>
          </div>
        </div>
      </article>`)
    .join('');
}

function renderCarrinho() {
  const itens = produtos.filter((p) => carrinho[p.id] > 0);
  const total = itens.reduce((soma, p) => soma + p.preco * carrinho[p.id], 0);
  const botao = document.getElementById('whatsapp-btn');

  document.getElementById('cart-empty').hidden = itens.length > 0;
  document.getElementById('cart-total').hidden = itens.length === 0;
  document.getElementById('cart-list').innerHTML = itens
    .map((p) => `<li><span>${carrinho[p.id]}x ${p.nome}</span><span>${formatarPreco(p.preco * carrinho[p.id])}</span></li>`)
    .join('');
  document.getElementById('total-value').textContent = formatarPreco(total);

  // Barra fixa do carrinho (celular): aparece só quando tem item
  const quantidade = itens.reduce((soma, p) => soma + carrinho[p.id], 0);
  const barra = document.getElementById('cart-bar');
  barra.hidden = quantidade === 0;
  document.getElementById('cart-bar-count').textContent =
    quantidade === 1 ? '1 item' : `${quantidade} itens`;
  document.getElementById('cart-bar-total').textContent = formatarPreco(total);

  if (itens.length === 0) {
    botao.removeAttribute('href');
    botao.setAttribute('aria-disabled', 'true');
  } else {
    const mensagem = 'Olá! Quero fazer um pedido:\n'
      + itens.map((p) => `- ${carrinho[p.id]}x ${p.nome} (${formatarPreco(p.preco * carrinho[p.id])})`).join('\n')
      + `\nTotal: ${formatarPreco(total)}`;
    botao.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensagem)}`;
    botao.setAttribute('aria-disabled', 'false');
  }
}

// ----- Reagir aos cliques (um "ouvinte" por área, em vez de um por botão) -----
document.getElementById('tabs').addEventListener('click', (e) => {
  const aba = e.target.closest('[data-categoria]');
  if (!aba) return;
  categoriaAtual = aba.dataset.categoria;
  renderAbas();
  renderProdutos();
});

document.getElementById('menu-grid').addEventListener('click', (e) => {
  const botao = e.target.closest('.qty-btn');
  if (!botao) return;
  const id = botao.dataset.id;
  carrinho[id] = Math.max(0, (carrinho[id] || 0) + Number(botao.dataset.delta));
  salvarCarrinho();
  renderProdutos();
  renderCarrinho();
});

// Primeira exibição
renderAbas();
renderProdutos();
renderCarrinho();
