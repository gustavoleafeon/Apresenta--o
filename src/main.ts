import { createIcons, ArrowLeft, ArrowRight, House } from "lucide";
import { portfolio } from "./data/pokemon";
import { pokemonInfo } from "./data/pokemon-info";
import "./style.css";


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
  createIcons({ icons: { ArrowLeft, ArrowRight, House } });
}

function renderHome(): void {
  const app = getApp();

  app.innerHTML = `
    <main class="landing">
      <h1>Eu_Gus</h1>
      <p class="subtitle">pokedex</p>
      <button class="start-button" id="start-button" type="button">
        Iniciar Dex
        <i data-lucide="arrow-right"></i>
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

  const cards = portfolio
    .map((pokemon) => {
      const info = getInfo(pokemon.ordem);
      const cover =
        pokemon.imagens.find((image) => image.tipo === "normal") ??
        pokemon.imagens[0];

      if (!cover) {
        throw new Error(`O Pokémon ${pokemon.ordem} não tem imagens cadastradas.`);
      }

      return `
        <a class="pokemon-card" href="#/pokemon/${pokemon.ordem}">
          <img
            src="${escapeHtml(cover.src)}"
            alt="${escapeHtml(info.nome)}"
          />
          <span class="pokemon-number">#${String(pokemon.ordem).padStart(3, "0")}</span>
          <h2>${escapeHtml(info.nome)}</h2>
          <p>${info.tipos.map(escapeHtml).join(" / ")}</p>
        </a>
      `;
    })
    .join("");

  app.innerHTML = `
    <main class="page">
      <header class="page-header">
        <a class="home-link" href="#/" aria-label="Voltar ao início">
          <i data-lucide="house"></i>
          Eu_Gus
        </a>
        <h1>Pokédex</h1>
      </header>

      <section class="pokemon-grid" aria-label="Lista de Pokémon">
        ${cards}
      </section>
    </main>
  `;

  renderIcons();
}

function renderPokemon(order: number): void {
  const app = getApp();
  const pokemon = portfolio.find((item) => item.ordem === order);

  if (!pokemon) {
    app.innerHTML = `
      <main class="page not-found">
        <h1>Pokémon não encontrado</h1>
        <a class="back-link" href="#/dex">
          <i data-lucide="arrow-left"></i>
          Voltar à Pokédex
        </a>
      </main>
    `;

    renderIcons();
    return;
  }

  const info = getInfo(pokemon.ordem);

  const images = pokemon.imagens
    .map(
      (image) => `
        <figure class="artwork">
          <img
            src="${escapeHtml(image.src)}"
            alt="${escapeHtml(info.nome)} — ${image.tipo}"
          />
          <figcaption>${image.tipo}</figcaption>
        </figure>
      `,
    )
    .join("");

  app.innerHTML = `
    <main class="page">
      <a class="back-link" href="#/dex">
        <i data-lucide="arrow-left"></i>
        Voltar à Pokédex
      </a>

      <article class="pokemon-detail">
        <span class="pokemon-number">#${String(pokemon.ordem).padStart(3, "0")}</span>
        <h1>${escapeHtml(info.nome)}</h1>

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