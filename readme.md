# Eu_Gus — Pokédex

Projeto pessoal em TypeScript com uma Pokédex de ilustrações criadas por Eu_Gus. A interface usa ícones Lucide na navegação, na busca, nos filtros, nos detalhes dos Pokémon e numa galeria de demonstração.

## Funcionalidades

- Página inicial com o título Eu_Gus e botão “Iniciar Dex”.
- Galeria de Pokémon com busca por nome ou número e filtro por tipo.
- Indicador para Pokémon que possuem uma variante shiny.
- Página individual com os tipos e as ilustrações normal e shiny disponíveis.
- Navegação com ícones de início, voltar e avançar.
- Ícones Lucide em laranja e em branco sobre fundo laranja.

## Tecnologias

- Node.js e Express para servir a aplicação.
- TypeScript para a interface e os dados.
- [Lucide](https://www.npmjs.com/package/lucide) para os ícones SVG.
- [esbuild](https://esbuild.github.io/) para compilar e empacotar TypeScript, CSS e Lucide.
- [dotenv](https://www.npmjs.com/package/dotenv) para carregar a porta do arquivo `.env`.

## Requisitos

- [Node.js](https://nodejs.org/) com npm.

## Configuração

Instale as dependências na pasta do projeto:

`npm.cmd install`

O arquivo `.env` na raiz deve conter `PORT=3000`.

## Executar

No terminal, execute `npm.cmd run dev` e abra [http://localhost:3000](http://localhost:3000).

O comando compila o projeto e inicia o servidor Express. Após alterar arquivos TypeScript ou CSS, pare o servidor com `Ctrl+C` e inicie novamente.

## Compilar

Para verificar os tipos e gerar os arquivos para o navegador, execute `npm.cmd run build`.

Os arquivos compilados são gerados em `public/app.js` e `public/app.css`.

Para servir uma compilação já gerada, execute `npm.cmd start`.

## Como a Lucide é usada

Os ícones são importados individualmente do pacote `lucide` e registrados com `createIcons`:

    import {
      createIcons,
      ArrowLeft,
      ArrowRight,
      House,
      Image,
      Search,
      SlidersHorizontal,
      Sparkles,
      Tags,
    } from "lucide";

A aplicação usa House e as setas na navegação, Search e SlidersHorizontal na busca e nos filtros, Sparkles para indicar variantes shiny, Tags junto aos tipos e Image junto às ilustrações.

Os elementos com `data-lucide` são transformados em SVG por `createIcons`. As cores são definidas no CSS: laranja `#f07819` e branco sobre fundo laranja na galeria de demonstração.

## Documentação

- [Lucide no npm](https://www.npmjs.com/package/lucide?activeTab=readme)
- [Guia oficial da Lucide](https://lucide.dev/guide/packages/lucide)
- [Galeria visual de ícones](https://lucide.dev/icons/)
- [Ícone Search](https://lucide.dev/icons/search)
- [Ícone Sparkles](https://lucide.dev/icons/sparkles)
- [Ícone Sliders Horizontal](https://lucide.dev/icons/sliders-horizontal)

## Organização do projeto

- `server.cjs` — compila os arquivos e inicia o servidor Express.
- `.env` — configura a porta local.
- `public/index.html` — página HTML servida pelo Express e galeria de ícones.
- `public/imagens/` — imagens usadas na Pokédex.
- `src/main.ts` — renderização da página, busca, filtros e uso dos ícones.
- `src/style.css` — estilos da aplicação e dos ícones.
- `src/data/pokemon.ts` — ordem e imagens dos Pokémon.
- `src/data/pokemon-info.ts` — nomes, tipos e descrições dos Pokémon.
  .
