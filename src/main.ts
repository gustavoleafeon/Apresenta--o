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
import { portfolio } from "./data/pokemon";
import { pokemonInfo } from "./data/pokemon-info";
import "./style.css";

let dexSearch = "";
let dexTypeFilter = "";

function getApp(): HTMLElement {
  const element = document.querySelector<HTMLElement>("#app");

  if (!element) {
    throw new Error("Não foi encontrado o elemento #app no index.html.");
  }

  return element;
}

function escapeHtml(text: string): string {
  const entities: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  };

  return text.replace(/[&<>"']/g, (character) => entities[character] ?? character);
}

function getInfo(order: number) {
  const info = pokemonInfo[order];

  if (!info) {
    throw new Error(`Faltam informações para o Pokémon de número ${order}.`);
  }

  return info;
}

function renderIcons(): void {
  createIcons({
    icons: {
      ArrowLeft,
      ArrowRight,
      House,
      Image,
      Search,
      SlidersHorizontal,
      Sparkles,
      Tags,
    },
  });
}

function renderHome(): void {
  const app = getApp();

  app.innerHTML = `
    <main class="landing">
      <h1>Eu_Gus</h1>
      <p class="subtitle">pokedex</p>
      <button class="start-button" id="start-button" type="button">
        Iniciar Dex
        <i data-lucide="arrow-right" aria-hidden="true"></i>
      </button>
    </main>
  `;

  document.querySelector<HTMLButtonElement>("#start-button")?.addEventListener(
    "click",
    () => {
      window.location.hash = "/dex";
    },
  );

  renderIcons();
}

function renderDex(): void {
  const app = getApp();

  const types = Array.from(
    new Set(
      portfolio.reduce<string[]>((allTypes, pokemon) => {
        allTypes.push(...getInfo(pokemon.ordem).tipos);
        return allTypes;
      }, []),
    ),
  ).sort((a, b) => a.localeCompare(b, "pt-BR"));

  app.innerHTML = `
    <main class="page">
      <header class="page-header">
        <a class="home-link" href="#/" aria-label="Voltar ao início">
          <i data-lucide="house" aria-hidden="true"></i>
          Eu_Gus
        </a>
        <h1>Pokédex</h1>
      </header>

      <section class="dex-toolbar" aria-label="Buscar e filtrar Pokémon">
        <label class="filter-field">
          <span class="filter-label">
            <i data-lucide="search" aria-hidden="true"></i>
            Buscar Pokémon
          </span>
          <input
            id="pokemon-search"
            type="search"
            placeholder="Nome ou número"
            value="${escapeHtml(dexSearch)}"
          />
        </label>

        <label class="filter-field">
          <span class="filter-label">
            <i data-lucide="sliders-horizontal" aria-hidden="true"></i>
            Filtrar por tipo
          </span>
          <select id="type-filter">
            <option value="" ${dexTypeFilter === "" ? "selected" : ""}>
              Todos os tipos
            </option>
            ${types
              .map(
                (type) => `
                  <option
                    value="${escapeHtml(type)}"
                    ${dexTypeFilter === type ? "selected" : ""}
                  >
                    ${escapeHtml(type)}
                  </option>
                `,
              )
              .join("")}
          </select>
        </label>
      </section>

      <section class="pokemon-grid" id="pokemon-grid" aria-label="Lista de Pokémon"></section>
    </main>
  `;

  const searchInput = app.querySelector<HTMLInputElement>("#pokemon-search");
  const typeFilter = app.querySelector<HTMLSelectElement>("#type-filter");
  const grid = app.querySelector<HTMLElement>("#pokemon-grid");

  if (!searchInput || !typeFilter || !grid) {
    throw new Error("Não foi possível carregar os controles da Pokédex.");
  }

  const renderCards = (): void => {
    const query = dexSearch.trim().toLocaleLowerCase("pt-BR");

    const cards = portfolio
      .filter((pokemon) => {
        const info = getInfo(pokemon.ordem);
        const matchesSearch = `${info.nome} ${pokemon.ordem}`
          .toLocaleLowerCase("pt-BR")
          .includes(query);
        const matchesType =
          dexTypeFilter === "" || info.tipos.includes(dexTypeFilter);

        return matchesSearch && matchesType;
      })
      .map((pokemon) => {
        const info = getInfo(pokemon.ordem);
        const cover =
          pokemon.imagens.find((image) => image.tipo === "normal") ??
          pokemon.imagens[0];

        if (!cover) {
          throw new Error(`O Pokémon ${pokemon.ordem} não tem imagens cadastradas.`);
        }

        const hasShiny = pokemon.imagens.some((image) => image.tipo === "shiny");

        return `
          <a class="pokemon-card" href="#/pokemon/${pokemon.ordem}">
            <img
              src="${escapeHtml(cover.src)}"
              alt="${escapeHtml(info.nome)}"
            />
            <div class="pokemon-card-top">
              <span class="pokemon-number">#${String(pokemon.ordem).padStart(3, "0")}</span>
              ${
                hasShiny
                  ? `
                    <span class="shiny-badge">
                      <i data-lucide="sparkles" aria-hidden="true"></i>
                      Shiny
                    </span>
                  `
                  : ""
              }
            </div>
            <h2>${escapeHtml(info.nome)}</h2>
            <p>${info.tipos.map(escapeHtml).join(" / ")}</p>
          </a>
        `;
      })
      .join("");

    grid.innerHTML =
      cards || `<p class="empty-state">Nenhum Pokémon encontrado.</p>`;

    renderIcons();
  };

  searchInput.addEventListener("input", () => {
    dexSearch = searchInput.value;
    renderCards();
  });

  typeFilter.addEventListener("change", () => {
    dexTypeFilter = typeFilter.value;
    renderCards();
  });

  renderIcons();
  renderCards();
}

function renderPokemon(order: number): void {
  const app = getApp();
  const pokemon = portfolio.find((item) => item.ordem === order);

  if (!pokemon) {
    app.innerHTML = `
      <main class="page not-found">
        <h1>Pokémon não encontrado</h1>
        <a class="back-link" href="#/dex">
          <i data-lucide="arrow-left" aria-hidden="true"></i>
          Voltar à Pokédex
        </a>
      </main>
    `;

    renderIcons();
    return;
  }

  const info = getInfo(pokemon.ordem);

  const images = pokemon.imagens
    .map((image) => {
      const isShiny = image.tipo === "shiny";
      const label = isShiny ? "Shiny" : "Normal";
      const icon = isShiny ? "sparkles" : "image";

      return `
        <figure class="artwork">
          <img
            src="${escapeHtml(image.src)}"
            alt="${escapeHtml(info.nome)} — ${label}"
          />
          <figcaption>
            <i data-lucide="${icon}" aria-hidden="true"></i>
            ${label}
          </figcaption>
        </figure>
      `;
    })
    .join("");

  app.innerHTML = `
    <main class="page">
      <a class="back-link" href="#/dex">
        <i data-lucide="arrow-left" aria-hidden="true"></i>
        Voltar à Pokédex
      </a>

      <article class="pokemon-detail">
        <span class="pokemon-number">#${String(pokemon.ordem).padStart(3, "0")}</span>
        <h1>${escapeHtml(info.nome)}</h1>

        <div class="type-heading">
          <i data-lucide="tags" aria-hidden="true"></i>
          Tipos
        </div>
        <p class="type-list">
          ${info.tipos
            .map((type) => `<span class="type-badge">${escapeHtml(type)}</span>`)
            .join("")}
        </p>

        ${
          info.descricao
            ? `<p class="description">${escapeHtml(info.descricao)}</p>`
            : ""
        }

        <h2 class="artwork-heading">
          <i data-lucide="image" aria-hidden="true"></i>
          Ilustrações
        </h2>
        <section class="artwork-grid" aria-label="Ilustrações">
          ${images}
        </section>
      </article>
    </main>
  `;

  renderIcons();
}

function render(): void {
  const path = window.location.hash.slice(1).replace(/^\/+/, "");
  const [route, id] = path.split("/");

  if (route === "dex") {
    renderDex();
    return;
  }

  if (route === "pokemon") {
    renderPokemon(Number(id));
    return;
  }

  renderHome();
}

window.addEventListener("hashchange", render);
render();