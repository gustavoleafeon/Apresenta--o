export type TipoImagem = "normal" | "shiny";

export interface ImagemPortfolio {
  src: string;
  tipo: TipoImagem;
}

export interface ObraPortfolio {
  ordem: number;
  nome: string;
  imagens: ImagemPortfolio[];
}

const imagem = (arquivo: string, tipo: TipoImagem): ImagemPortfolio => ({
  src: `/imagens/${encodeURIComponent(arquivo)}`,
  tipo,
});

export const portfolio: ObraPortfolio[] = [
  {
    ordem: 1,
    nome: "Water Type Bulbasaur",
    imagens: [
      imagem("1water tipe bulbasaur novo.png", "normal"),
      imagem("1_1water tipe bulbasaur novo shiny.png~.png", "shiny"),
    ],
  },
  {
    ordem: 2,
    nome: "Water Type Ivysaur",
    imagens: [
      imagem("2water tipe ivysaur novo.png", "normal"),
      imagem("2_1water tipe ivysaur novo shiny.png", "shiny"),
    ],
  },
  {
    ordem: 3,
    nome: "Water Type Venusaur",
    imagens: [
      imagem("3water tipe venusaur novo.png", "normal"),
      imagem("3_1water tipe venusaur novo shiny.png", "shiny"),
    ],
  },
  {
    ordem: 4,
    nome: "Fennekin Pindoriano - Forma de Folhas",
    imagens: [
      imagem("4fennekin pindoriano forma de folhas.png", "normal"),
      imagem("4_1fennekin pindoriano forma de folhas shiny.png", "shiny"),
    ],
  },
  {
    ordem: 5,
    nome: "Braixen Pindoriana",
    imagens: [
      imagem("5braixen pindoriana.png", "normal"),
      imagem("5_1braixen pindoriana shiny.png", "shiny"),
    ],
  },
  {
    ordem: 6,
    nome: "Delphox Pindoriana",
    imagens: [
      imagem("6delphox pindoriana1.png", "normal"),
      imagem("6_1delphox pindoriana shiny.png", "shiny"),
    ],
  },
  {
    ordem: 7,
    nome: "Mudkip Vapor",
    imagens: [
      imagem("7mudkip vapor.png", "normal"),
      imagem("7_1mudkip vapor shiny.png", "shiny"),
    ],
  },
  {
    ordem: 8,
    nome: "Marshtomp Vapor",
    imagens: [
      imagem("8marshtomp vapor.png", "normal"),
      imagem("8_1marshtomp vapor shiny.png", "shiny"),
    ],
  },
  {
    ordem: 9,
    nome: "Swampert Vapor",
    imagens: [
      imagem("9swampert vapor 1.png", "normal"),
      imagem("9_1swampert vapor shiny.png", "shiny"),
    ],
  },
  {
    ordem: 10,
    nome: "Aero Piplup",
    imagens: [
      imagem("10aero piplup shiny.png", "normal"),
      imagem("10_1aero piplup.png", "shiny"),
    ],
  },
  {
    ordem: 11,
    nome: "Prinplup Pindoriano",
    imagens: [
      imagem("11prinplup pindoriano.png", "normal"),
      imagem("11_1prinplup pindoriano shiny.png", "shiny"),
    ],
  },
  {
    ordem: 12,
    nome: "Obra 12",
    imagens: [imagem("12.png", "normal")],
  },
  {
    ordem: 13,
    nome: "Poison Type Fennekin",
    imagens: [
      imagem("13poison type fennekin.png", "normal"),
      imagem("13_1poison type fennekin shiny.png", "shiny"),
    ],
  },
  {
    ordem: 14,
    nome: "Braixen Poison Type",
    imagens: [
      imagem("14Braixen poison type.png", "normal"),
      imagem("14_1Braixen poison type shiny.png", "shiny"),
    ],
  },
  {
    ordem: 15,
    nome: "Poison Type Delphox",
    imagens: [
      imagem("15poison tyoe delphox.png", "normal"),
      imagem("15_1poison tyoe delphox shiny variantion.png", "shiny"),
    ],
  },
  {
    ordem: 16,
    nome: "Mudkip do Pântano",
    imagens: [
      imagem("16eu_gus-mudkip-do-pantano.webp", "normal"),
      imagem("16_1eu_gus-mudkip-do-pantano (1).webp", "shiny"),
    ],
  },
  {
    ordem: 17,
    nome: "Eu Gus 259",
    imagens: [
      imagem("17eu_gus-259.webp", "normal"),
      imagem("17_1eu_gus-259-shiny.webp", "shiny"),
    ],
  },
  {
    ordem: 18,
    nome: "Swampert Pindoriano - Forma Fantasma",
    imagens: [
      imagem("18eu_gus-swampert-pindoriano-forma-fantasma.webp", "normal"),
      imagem("18_1eu_gus-swampert-pindoriano-forma-fantasma-shiny.webp", "shiny"),
    ],
  },
  {
    ordem: 19,
    nome: "Paras Poison Type",
    imagens: [
      imagem("19eu_gus-poison-tipe-paras2.jpg", "normal"),
      imagem("19_1eu_gus-paras-shiny2.jpg", "shiny"),
    ],
  },
  {
    ordem: 20,
    nome: "Parasect Poison Type",
    imagens: [
      imagem("20eu_gus-poison-tipe-parasect.jpg", "normal"),
      imagem("20_1eu_gus-parasec-shiny.jpg", "shiny"),
    ],
  },
  {
    ordem: 21,
    nome: "Soulsect",
    imagens: [
      imagem("21eu_gus-soulsect-2.webp", "normal"),
      imagem("21_1eu_gus-soulsect-shiny.jpg", "shiny"),
    ],
  },
  {
    ordem: 22,
    nome: "Mankey Leão Dourado",
    imagens: [
      imagem("22eu_gus-mankey-leao-dourado.jpg", "normal"),
      imagem("22_1eu_gus-mankey-leao-dourado-shiny.jpg", "shiny"),
    ],
  },
  {
    ordem: 23,
    nome: "Primeape",
    imagens: [
      imagem("23eu_gus-primeaoe.jpg", "normal"),
      imagem("23_1eu_gus-primeaoe-shiny.jpg", "shiny"),
    ],
  },
  {
    ordem: 24,
    nome: "Annihilape",
    imagens: [
      imagem("24eu_gus-anahilape3.jpg", "normal"),
      imagem("24_1eu_gus-anahilape-shiny.jpg", "shiny"),
    ],
  },
  {
    ordem: 25,
    nome: "New First Evolution",
    imagens: [imagem("25eu_gus-new-first-evolution.jpg", "normal")],
  },
  {
    ordem: 26,
    nome: "Meio",
    imagens: [imagem("26eu_gus-meio.jpg", "normal")],
  },
  {
    ordem: 27,
    nome: "Geoking",
    imagens: [imagem("27eu_gus-geoking.jpg", "normal")],
  },
];