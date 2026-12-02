export interface PokemonInfo {
  nome: string;
  tipos: string[];
  descricao?: string;
}

export const pokemonInfo: Record<number, PokemonInfo> = {
  1: { nome: "Bulbasaur Pindoriano", tipos: ["Planta", "Água"] },
  2: { nome: "Ivysaur Pindoriano", tipos: ["Planta", "Água"] },
  3: { nome: "Venusaur Pindoriano", tipos: ["Planta", "Água"] },
  4: { nome: "Fennekin Pindoriana", tipos: ["Fogo", "Planta"] },
  5: { nome: "Braixen Pindoriana", tipos: ["Fogo", "Planta"] },
  6: { nome: "Delphox Pindoriana", tipos: ["Fogo", "Planta"] },
  7: { nome: "Mudkip Pindoriano", tipos: ["Água", "Fogo"] },
  8: { nome: "Marshtomp Pindoriano", tipos: ["Água", "Fogo"] },
  9: { nome: "Swampert Pindoriano", tipos: ["Água", "Fogo"] },
  10: { nome: "Piplup Pindoriano", tipos: ["Água", "Voador"] },
  11: { nome: "Prinplup Pindoriano", tipos: ["Água", "Voador"] },
  12: { nome: "Empoleon Pindoriano", tipos: ["Água", "Voador"] },
  13: { nome: "Fennekin Poison Type", tipos: ["Fogo", "Veneno"] },
  14: { nome: "Braixen Poison Type", tipos: ["Fogo", "Veneno"] },
  15: { nome: "Delphox Poison Type", tipos: ["Fogo", "Veneno"] },
  16: { nome: "Mudkip Pindoriano", tipos: ["Água", "Fantasma"] },
  17: { nome: "Marshtomp Pindoriano", tipos: ["Água", "Fantasma"] },
  18: { nome: "Swampert Pindoriano", tipos: ["Água", "Fantasma"] },
  19: { nome: "Paras Pindoriano", tipos: ["Água", "Fantasma"] },
  20: { nome: "Parasect Pindoriano", tipos: ["Água", "Fantasma"] },
  21: { nome: "Soulsect", tipos: ["Água", "Fantasma"] },
  22: { nome: "Mankey Pindoriano", tipos: ["Lutador"] },
  23: { nome: "Primeape Pindoriano", tipos: ["Lutador"] },
  24: { nome: "Annihilape Pindoriano", tipos: ["Lutador", "Fantasma"] },
  25: { nome: "Gebble", tipos: ["Preda", "Terra"] },
  26: { nome: "Stotursoise", tipos: ["Pedra", "Terra"] },
  27: { nome: "Geoking", tipos: ["Pedra", "Terra"] },
};