import Alfajores from "../assets/img/pasteleria/Alfajores1.jpg";
import AlfajoresTwo from "../assets/img/pasteleria/Alfajores2.jpg";

import CheescakeOne from "../assets/img/pasteleria/Cheescake.jpg";


import tiramisu from "../assets/img/pasteleria/tiramisu.jpg";



const pastries = [
  {
    title: {
      en: "Alfajores",
      es: "Alfajores",
    },

    description: {
      en: "Traditional artisan alfajores filled with dulce de leche.",
      es: "Alfajores artesanales rellenos con dulce de leche.",
    },

    images: [
      Alfajores,
      AlfajoresTwo,
    ],
  },

  {
    title: {
      en: "Cheesecake",
      es: "Cheesecake",
    },

    description: {
      en: "Creamy cheesecake with a smooth texture.",
      es: "Cheesecake cremoso con textura suave.",
    },

    images: [
      CheescakeOne,
    ],
  },

  {
    title: {
      en: "Tiramisu",
      es: "Tiramisú",
    },

    description: {
      en: "Classic Italian dessert with coffee and cream layers.",
      es: "Postre italiano clásico con capas de café y crema.",
    },

    images: [
      tiramisu,
    ],
  },

];

export default pastries;