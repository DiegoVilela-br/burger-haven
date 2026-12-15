// navigation.js — abre e fecha o menu no celular
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.getElementById('nav-links');

function fecharMenu() {
  navLinks.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Abrir menu');
}

menuToggle.addEventListener('click', () => {
  const aberto = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', aberto); // avisa leitores de tela
  menuToggle.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
});

// Ao navegar por um link, o menu fecha junto
navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', fecharMenu);
});