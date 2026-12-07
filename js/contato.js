// contato.js — valida o formulário e abre o WhatsApp com a mensagem pronta

const WHATSAPP_NUMBER = ''; // formato 5511999999999; vazio = o WhatsApp deixa escolher o contato

const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');

// Cada regra recebe o texto digitado e devolve '' (ok) ou a mensagem de erro
const regras = {
  nome: (valor) => (valor.length >= 2 ? '' : 'Informe seu nome (mínimo 2 letras).'),
  telefone: (valor) => {
    const digitos = valor.replace(/\D/g, ''); // remove tudo que não é número
    return digitos.length === 10 || digitos.length === 11 ? '' : 'Informe o DDD e o número (10 ou 11 dígitos).';
  },
  mensagem: (valor) => (valor.length >= 10 ? '' : 'Escreva uma mensagem com pelo menos 10 caracteres.'),
};

function validarCampo(campo) {
  const erro = regras[campo.name](campo.value.trim());
  document.getElementById(`${campo.id}-erro`).textContent = erro;
  campo.setAttribute('aria-invalid', erro ? 'true' : 'false');
  return erro === '';
}

// Valida um campo quando a pessoa sai dele
form.addEventListener('focusout', (e) => {
  if (e.target.matches('input, textarea')) validarCampo(e.target);
});

form.addEventListener('submit', (e) => {
  e.preventDefault(); // impede o navegador de recarregar a página

  const campos = [...form.querySelectorAll('input, textarea')];
  const resultados = campos.map(validarCampo); // valida todos, para mostrar todos os erros de uma vez

  if (resultados.includes(false)) {
    campos[resultados.indexOf(false)].focus(); // leva a pessoa ao primeiro campo com erro
    status.textContent = 'Corrija os campos destacados e tente de novo.';
    return;
  }

  const nome = form.nome.value.trim();
  const telefone = form.telefone.value.trim();
  const mensagem = form.mensagem.value.trim();
  const texto = `Olá! Meu nome é ${nome} (${telefone}).\n${mensagem}`;

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
  status.textContent = 'Abrimos o WhatsApp com a sua mensagem. Falta só enviar por lá.';
  form.reset();
});