# Eu_Gus — Pokédex

Projeto pessoal em TypeScript que apresenta uma Pokédex com ilustrações de Pokémon criadas por Eu_Gus. A página inicial também demonstra ícones da biblioteca Lucide.

## Funcionalidades

- Página inicial com o título Eu_Gus e botão “Iniciar Dex”.
- Galeria com os Pokémon cadastrados.
- Página individual para cada Pokémon, acessada ao selecionar seu cartão.
- Exibição dos tipos e das imagens normal/shiny disponíveis.
- Demonstração visual de ícones Lucide em laranja.

## Tecnologias

- Node.js e Express para servir a aplicação.
- TypeScript para o código da interface e os dados.
- [Lucide](https://www.npmjs.com/package/lucide) para os ícones SVG.
- [esbuild](https://esbuild.github.io/) para compilar e empacotar TypeScript, CSS e Lucide.
- [dotenv](https://www.npmjs.com/package/dotenv) para carregar a porta do arquivo `.env`.

Este projeto **não utiliza Vite**.

## Requisitos

- [Node.js](https://nodejs.org/) com npm.

## Configuração

Instale as dependências na pasta do projeto:

```powershell
npm.cmd install
```

O arquivo `.env` na raiz deve conter:

```env
PORT=3000
```

## Executar

No PowerShell:

```powershell
npm.cmd run dev
```

Abra [http://localhost:3000](http://localhost:3000).

O comando compila o projeto e inicia o servidor Express. Após alterar arquivos TypeScript ou CSS, pare o servidor com `Ctrl+C` e inicie novamente.

## Compilar

Para verificar os tipos e gerar os arquivos para o navegador:

```powershell
npm.cmd run build
```

Os arquivos compilados são gerados em `public/app.js` e `public/app.css`.

Para servir uma compilação já gerada:

```powershell
npm.cmd start
```

## Como a Lucide é usada

Os ícones são importados individualmente do pacote `lucide`. Isso permite usar somente os ícones necessários:

```ts
import { createElement, MoveRight } from "lucide";
```

O ícone Move Right da página [lucide.dev/icons/move-right](https://lucide.dev/icons/move-right) é criado como SVG e configurado com tamanho de 104 × 104, traço laranja `#ff6a00` e espessura `2.25`.

```ts
const icon = createElement(MoveRight, {
  width: 104,
  height: 104,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "#ff6a00",
  "stroke-width": 2.25,
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
});
```

A demonstração também apresenta os ícones Book Open, Heart, Palette, Search e Sparkles com a mesma configuração.

## Documentação

- [Lucide no npm](https://www.npmjs.com/package/lucide?activeTab=readme)
- [Guia oficial da Lucide](https://lucide.dev/guide/packages/lucide)
- [Galeria visual de ícones](https://lucide.dev/icons/)
- [Ícone Move Right](https://lucide.dev/icons/move-right)

## Organização do projeto

- `server.cjs` — compila os arquivos e inicia o servidor Express.
- `.env` — configura a porta local.
- `public/index.html` — página HTML servida pelo Express.
- `public/imagens/` — imagens usadas na Pokédex.
- `src/main.ts` — renderização da página e uso dos ícones.
- `src/style.css` — estilos.
- `src/data/pokemon.ts` — ordem e imagens dos Pokémon.
- `src/data/pokemon-info.ts` — nomes e tipos dos Pokémon.
