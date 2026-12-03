# Eu_Gus — Pokédex

Projeto pessoal em TypeScript com uma Pokédex de ilustrações criadas por Eu_Gus. A interface usa ícones Lucide na navegação, na busca, nos filtros, nos detalhes dos Pokémon e numa galeria de demonstração.

## Funcionalidades

- Página inicial com o título Eu_Gus e botão “Iniciar Dex”.
- Galeria de Pokémon com busca por nome ou número e filtro por tipo.
- Indicador para Pokémon que possuem uma variante shiny.
- Página individual com os tipos e as ilustrações normal e shiny disponíveis.
- Navegação com ícones de início, voltar e avançar.
- Ícones Lucide na interface e na galeria de demonstração.

## Tecnologias

- Node.js e Express para servir a aplicação.
- TypeScript para a interface e os dados.
- [Lucide](https://www.npmjs.com/package/lucide) para os ícones SVG.
- [esbuild](https://esbuild.github.io/) para compilar e empacotar TypeScript, CSS e Lucide.
- [dotenv](https://www.npmjs.com/package/dotenv) para carregar a configuração do arquivo `.env`.

## Requisitos

- [Node.js](https://nodejs.org/) com npm.

## Como iniciar o projeto

Siga estes passos na primeira vez que for executar o projeto:

1. Instale o Node.js pelo [site oficial](https://nodejs.org/). O npm é instalado junto com ele.
2. Abra a pasta do projeto no VS Code.
3. Abra o terminal integrado pelo menu **Terminal → Novo Terminal**.
4. Instale as dependências:

   ```text
   npm install
   ```

   No terminal do Windows, se o comando `npm` não funcionar, use:

   ```text
   npm.cmd install
   ```

5. Na raiz do projeto, crie um arquivo chamado `.env`. Se ele já existir, apenas confira o conteúdo.
6. Coloque esta configuração dentro do arquivo `.env`:

   ```env
   PORT=3000
   ```

   O projeto já inclui a dependência `dotenv`; não é necessário instalá-la separadamente.

7. Inicie o projeto:

   ```text
   npm run dev
   ```

   No terminal do Windows, se necessário, use:

   ```text
   npm.cmd run dev
   ```

8. Abra [http://localhost:3000](http://localhost:3000) no navegador.

O comando `npm run dev` compila o projeto e inicia o servidor Express. Para encerrar, volte ao terminal e pressione `Ctrl+C`. Após alterar arquivos TypeScript ou CSS, inicie o comando novamente.

## Compilar

Para verificar os tipos e gerar os arquivos para o navegador sem iniciar o servidor:

```text
npm run build
```

No terminal do Windows, se necessário, use:

```text
npm.cmd run build
```

Os arquivos compilados são gerados em `public/app.js` e `public/app.css`.

Para iniciar o servidor usando uma compilação já gerada:

```text
npm start
```

No terminal do Windows, se necessário, use:

```text
npm.cmd start
```

## Como a Lucide é usada

Os ícones são importados individualmente do pacote `lucide` e registrados com `createIcons`:

```ts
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
```

A aplicação usa House e as setas na navegação, Search e SlidersHorizontal na busca e nos filtros, Sparkles para indicar variantes shiny, Tags junto aos tipos e Image junto às ilustrações.

Os elementos com `data-lucide` são transformados em SVG por `createIcons`. As cores dos ícones são definidas no CSS.

## Documentação

- [Lucide no npm](https://www.npmjs.com/package/lucide?activeTab=readme)
- **[Guia oficial da Lucide](https://lucide.dev/guide/lucide/)**
- **[Galeria visual de ícones](https://lucide.dev/icons/)**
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
