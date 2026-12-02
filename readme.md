# Demonstração da biblioteca Lucide

Este projeto demonstra como usar a **Lucide**, uma biblioteca de ícones vetoriais SVG para interfaces web. A página usa HTML, CSS e JavaScript; o Vite inicia o servidor local para visualizar a demonstração.

## Documentação e galeria de ícones

- [Lucide no npm](https://www.npmjs.com/package/lucide?activeTab=readme) — pacote e instruções de instalação.
- [Guia oficial da Lucide](https://lucide.dev/guide/packages/lucide) — exemplos de uso.
- [Galeria de ícones](https://lucide.dev/icons/) — pesquise e visualize os ícones.
- [Ícone Move Right](https://lucide.dev/icons/move-right) — página do ícone Move Right.

## Requisitos

- [Node.js](https://nodejs.org/), que inclui o npm.

## Instalação e execução

Abra o terminal na pasta do projeto e instale as dependências:

```powershell
npm.cmd install
```

Inicie o servidor de desenvolvimento:

```powershell
npm.cmd run dev
```

O Vite mostrará um endereço local no terminal. Abra esse endereço no navegador para ver a demonstração.

> No PowerShell, use `npm.cmd` se aparecer um erro dizendo que a execução do script `npm.ps1` está desabilitada. Em outros terminais, normalmente você pode usar `npm`.

## Como a Lucide é usada

No `index.html`, os atributos `data-lucide` indicam onde os ícones devem aparecer:

```html
<i data-lucide="house"></i>
```

No JavaScript, o projeto importa os ícones escolhidos e chama `createIcons()`. Essa função substitui os elementos marcados pelos respectivos desenhos SVG:

```js
import { createIcons, House, Search, Heart, ArrowRight } from "lucide";

createIcons({
  icons: {
    House,
    Search,
    Heart,
    ArrowRight,
  },
});
```

Os nomes nos dois arquivos correspondem: por exemplo, `ArrowRight` no JavaScript é usado como `data-lucide="arrow-right"` no HTML. Como os ícones são SVG, podem ser redimensionados e estilizados com CSS.

## Como adicionar o ícone Move Right

Para usar o ícone da página [Move Right](https://lucide.dev/icons/move-right), importe `MoveRight` no JavaScript e inclua-o no objeto `icons`:

```js
import { createIcons, MoveRight } from "lucide";

createIcons({
  icons: {
    MoveRight,
  },
});
```

Depois, no HTML, use o nome do ícone em kebab-case:

```html
<i data-lucide="move-right"></i>
```

## Arquivos principais

- `index.html` — estrutura da página e locais dos ícones.
- `src/main.js` — importação dos ícones e chamada de `createIcons()`.
- `src/style.css` — estilos da página e dos ícones.
