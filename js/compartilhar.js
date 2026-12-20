// compartilhar.js — botão de compartilhar o site

const botaoCompartilhar = document.getElementById('compartilhar');
const statusCompartilhar = document.getElementById('compartilhar-status');

botaoCompartilhar.addEventListener('click', async () => {
  const dados = {
    title: 'Burger Haven',
    text: 'Conheça a Burger Haven — hambúrgueres artesanais!',
    url: window.location.href,
  };

  if (navigator.share) {
    try {
      await navigator.share(dados);
    } catch {
      // A pessoa fechou a janela sem compartilhar: não é erro.
    }
  } else {
    await navigator.clipboard.writeText(dados.url);
    statusCompartilhar.textContent = 'Link copiado!';
    setTimeout(() => { statusCompartilhar.textContent = ''; }, 3000);
  }
});

// Instagram (demonstração, sem perfil real)
document.getElementById('instagram')?.addEventListener('click', () => {
    alert('Demonstração — num site real, este botão abriria o Instagram da hamburgueria.');
});