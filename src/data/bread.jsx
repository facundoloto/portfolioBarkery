
import panDeCampo from "../assets/img/bread/panDeCampo.jpg";
import panDeCampoTwo from "../assets/img/bread/panDeCampo2.jpg";
import migaPanDeCampo from "../assets/img/bread/MigaPanDeCampo.jpg";

import panDeCenteno from "../assets/img/bread/PanDeCenteno.jpg";

import panBrioche from "../assets/img/bread/panBrioche.jpg";
import panBriocheTwo from "../assets/img/bread/panBriochePollo.jpg";

import focacciaCruda from "../assets/img/bread/foccaciaCruda.jpg";
import focacciaCocida from "../assets/img/bread/foccaciaCocida.jpg";
import focacciaMiga from "../assets/img/bread/foccaciaMiga.jpg";

import panMoldeIntegral from "../assets/img/bread/panMolde.jpg";

import panMoldeMasaMadre from "../assets/img/bread/panMoldeMM.jpg";
import panMoldeMasaMadreTwo from "../assets/img/bread/panMoldeMM2.jpg";

const breads = [
  {
    title: {
      en: "Sourdough bread",
      es: "Pan de campo",
    },
    description: {
      en: "Traditional artisan bread made with natural sourdough fermentation.",
      es: "Pan artesanal elaborado mediante fermentación natural con masa madre.",
    },
    images: [
      panDeCampo,
      panDeCampoTwo,
      migaPanDeCampo,
    ],
  },

  {
    title: {
      en: "Sourdough rye bread",
      es: "Pan de centeno con masa madre",
    },
    description: {
      en: "Rye bread with a rich aroma and distinctive flavor, made with rye sourdough.",
      es: "Pan de centeno con masa madre, aroma intenso y sabor característico.",
    },
    images: [
      panDeCenteno,
    ],
  },

  {
    title: {
      en: "Brioche burger buns",
      es: "Pan brioche para hamburguesas",
    },
    description: {
      en: "Soft and enriched brioche buns with a delicate texture.",
      es: "Pan brioche de miga tierna, textura suave y sabor delicado.",
    },
    images: [
      panBrioche,
      panBriocheTwo,
    ],
  },

  {
    title: {
      en: "Homemade focaccia",
      es: "Focaccia artesanal",
    },
    description: {
      en: "Italian-style focaccia with a soft crumb, golden crust and natural fermentation.",
      es: "Focaccia artesanal de miga esponjosa, corteza dorada y fermentación natural.",
    },
    images: [
      focacciaCruda,
      focacciaCocida,
      focacciaMiga,
    ],
  },

  {
    title: {
      en: "Whole wheat seeded bread",
      es: "Pan de molde integral con semillas",
    },
    description: {
      en: "Whole wheat sandwich bread enriched with seeds, with a soft texture and balanced flavor.",
      es: "Pan de molde integral con semillas, miga tierna y sabor equilibrado.",
    },
    images: [
      panMoldeIntegral,
    ],
  },

  {
    title: {
      en: "Sourdough sandwich bread",
      es: "Pan de molde con masa madre",
    },
    description: {
      en: "Soft homemade sandwich bread made with natural sourdough fermentation.",
      es: "Pan de molde artesanal elaborado con masa madre y fermentación natural.",
    },
    images: [
      panMoldeMasaMadre,
      panMoldeMasaMadreTwo,
    ],
  },
];

export default breads;
