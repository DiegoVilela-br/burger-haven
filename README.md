# Burger Haven

Site de demonstração de uma hamburgueria (HTML, CSS e JavaScript puros): página inicial com troca de foto e cardápio com pedido pelo WhatsApp. Itens, preços e fotos são de demonstração.

## Estrutura

```
burger-haven/
├── index.html        página inicial
├── cardapio.html     cardápio + carrinho
├── css/              variables → reset → global → components → responsive (nessa ordem)
├── js/               navigation.js (menu), main.js (início), products.js (cardápio)
└── assets/images/    fotos e logo
```

## Como abrir no VS Code

1. Instale a extensão **Live Server**.
2. Abra a pasta `burger-haven` no VS Code (Arquivo → Abrir Pasta).
3. Clique com o botão direito em `index.html` → **Open with Live Server**.

## Publicar no GitHub Pages

```bash
git init
git add .
git commit -m "Primeira versão do Burger Haven"
git branch -M main
git remote add origin https://github.com/DiegoVilela-br/burger-haven.git
git push -u origin main
```

Depois, no GitHub: **Settings → Pages → Branch: main / (root) → Save**. O link aparece em alguns minutos.

## Onde mexer

- Cores e fontes: `css/variables.css`
- Itens e preços do cardápio: lista `produtos` em `js/products.js`
- Número do WhatsApp: `WHATSAPP_NUMBER` em `js/products.js`

## Próximos passos para praticar

1. Trocar as cores em `variables.css` e ver o site mudar.
2. Adicionar um novo produto na lista `produtos`.
3. Criar a seção de horário, endereço e mapa.
4. Guardar o carrinho no `localStorage` para não perder ao recarregar.
