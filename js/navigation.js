// navigation.js — abre e fecha o menu no celular
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', () => {
  const aberto = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', aberto); // avisa leitores de tela
});
