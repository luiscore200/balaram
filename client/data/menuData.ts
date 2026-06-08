export interface MenuItem {
  id: number;
  category: string;
  name: string;
  description: string;
  price: number;
  image: string;
  popular: boolean;
}

export interface MenuCategory {
  id: string;
  name: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  { id: "hamburguesas", name: "Hamburguesas" },
  { id: "perros", name: "Perros Calientes" },
  { id: "salchipapas", name: "Salchipapas y Picadas" },
  { id: "adicionales", name: "Adicionales" },
  { id: "bebidas", name: "Bebidas" },
];

export const MENU_ITEMS: MenuItem[] = [
  // HAMBURGUESAS
  {
    id: 1,
    category: "hamburguesas",
    name: "Hamburguesa Sencilla",
    description: "Pan Brioche, 120g de carne de res, vegetales, queso americano y queso cheddar, tocineta, salsa de la casa.",
    price: 21000,
    image: "https://cdn.builder.io/api/v1/image/assets%2Fdfbc2a8aefcc49fc93040ca86156a811%2F2e15318d8c9e4bf4afdeb13cf055a2dd?format=webp&width=800&height=1200",
    popular: false,
  },
  {
    id: 2,
    category: "hamburguesas",
    name: "Hamburguesa Doble Deluxe",
    description: "Pan orégano, 120g de carne de res, 120g de carne de cerdo, tocineta, queso cheddar, queso americano, salsa de la casa.",
    price: 25000,
    image: "https://cdn.builder.io/api/v1/image/assets%2Fdfbc2a8aefcc49fc93040ca86156a811%2Fa3d1cd2c3d5f480a89a6a84395a84a60?format=webp&width=800&height=1200",
    popular: true,
  },
  {
    id: 3,
    category: "hamburguesas",
    name: "Hamburguesa La Triple X",
    description: "Pan orégano parmesano, 120g carne de res, 120g de carne de cerdo, pollo a la plancha, queso cheddar, queso americano, tocineta, salsa de la casa.",
    price: 28000,
    image: "https://cdn.builder.io/api/v1/image/assets%2Fdfbc2a8aefcc49fc93040ca86156a811%2F4633b72197ef4b739753d6dfe761ecc3?format=webp&width=800&height=1200",
    popular: true,
  },
  {
    id: 4,
    category: "hamburguesas",
    name: "Hamburguesa La Carnívora",
    description: "Pan Brioche, pollo a la plancha, 120g carne de cerdo, 120g carne desmechada, vegetales, tocineta, salsa de la casa.",
    price: 35000,
    image: "https://cdn.builder.io/api/v1/image/assets%2Fdfbc2a8aefcc49fc93040ca86156a811%2F30d85bfe82354f51a34ae434e5cf6aed?format=webp&width=800&height=1200",
    popular: false,
  },

  // PERROS CALIENTES
  {
    id: 5,
    category: "perros",
    name: "Perro Sencillo",
    description: "Salchicha, salsa de la casa, papa ripio, cebolla, queso mozzarella, tocineta.",
    price: 13000,
    image: "https://images.unsplash.com/photo-1559328007-9a82edc13efb?w=500&q=80",
    popular: false,
  },
  {
    id: 6,
    category: "perros",
    name: "Perro Chori Dog",
    description: "Chorizo, salsa de la casa, cebolla, papa ripio, queso mozzarella.",
    price: 16000,
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561df1?w=500&q=80",
    popular: false,
  },
  {
    id: 7,
    category: "perros",
    name: "Perro Suizo House",
    description: "Salchicha suiza, salsa de la casa, cebolla, papa ripio, tocineta, queso mozzarella.",
    price: 22000,
    image: "https://images.unsplash.com/photo-1559328007-9a82edc13efb?w=500&q=80",
    popular: false,
  },
  {
    id: 8,
    category: "perros",
    name: "Perro de la Casa",
    description: "Salchicha ranchera, carnes a la parrilla, cebolla, salsa de la casa, papa ripio, queso mozzarella, tocineta.",
    price: 26000,
    image: "https://images.unsplash.com/photo-1559328007-9a82edc13efb?w=500&q=80",
    popular: true,
  },

  // SALCHIPAPAS Y PICADAS
  {
    id: 9,
    category: "salchipapas",
    name: "Salchipapa Sencilla",
    description: "Papas, salchicha, salsas de la casa, queso, papas ripio.",
    price: 18000,
    image: "https://cdn.builder.io/api/v1/image/assets%2Fdfbc2a8aefcc49fc93040ca86156a811%2Fd68e44da75c148c88e1da25515e75046?format=webp&width=800&height=1200",
    popular: false,
  },
  {
    id: 10,
    category: "salchipapas",
    name: "Salchi Triple Mix",
    description: "Papas, chorizo, salchicha, butifarra, salsa de la casa, papa ripio, queso mozzarella, queso costeño, tocinetas.",
    price: 26000,
    image: "https://images.unsplash.com/photo-1585238341710-4b51926b4ffd?w=500&q=80",
    popular: false,
  },
  {
    id: 11,
    category: "salchipapas",
    name: "Picada La Sencillita",
    description: "Papas, chorizo, butifarra, pollo, cerdo, queso costeño, queso mozzarella, papa ripio, salsas de la casa.",
    price: 28000,
    image: "https://images.unsplash.com/photo-1585238341710-4b51926b4ffd?w=500&q=80",
    popular: true,
  },
  {
    id: 12,
    category: "salchipapas",
    name: "Picada Real",
    description: "Papa, chorizo, salchicha, pollo, cerdo y res, salsa de la casa, papa ripio, queso costeño, queso mozzarella, tocineta.",
    price: 40000,
    image: "https://images.unsplash.com/photo-1585238341710-4b51926b4ffd?w=500&q=80",
    popular: true,
  },
  {
    id: 13,
    category: "salchipapas",
    name: "Picada Costeña",
    description: "Papa, chorizo, salchicha, butifarra, cerdo, carne desmechada, salsa de la casa, papa ripio, queso costeño, queso mozzarella, tocineta.",
    price: 60000,
    image: "https://images.unsplash.com/photo-1585238341710-4b51926b4ffd?w=500&q=80",
    popular: true,
  },

  // ADICIONALES
  {
    id: 14,
    category: "adicionales",
    name: "Cebolla Caramelizada",
    description: "Cebolla dulce y caramelizada con la mejor técnica.",
    price: 5000,
    image: "https://images.unsplash.com/photo-1585238341710-4b51926b4ffd?w=500&q=80",
    popular: false,
  },
  {
    id: 15,
    category: "adicionales",
    name: "Papas a la Francesa",
    description: "Papas fritas crujientes y doradas al punto perfecto.",
    price: 5000,
    image: "https://cdn.builder.io/api/v1/image/assets%2Fdfbc2a8aefcc49fc93040ca86156a811%2F304a26cc06d3414c84d0f341e68a2bf5?format=webp&width=800&height=1200",
    popular: false,
  },
  {
    id: 16,
    category: "adicionales",
    name: "Plátanos Maduros",
    description: "Plátanos maduros fritos suavemente hasta que quedan tiernos.",
    price: 5000,
    image: "https://images.unsplash.com/photo-1585238341710-4b51926b4ffd?w=500&q=80",
    popular: false,
  },
  {
    id: 17,
    category: "adicionales",
    name: "Queso Mozzarella",
    description: "Queso mozzarella fresco y de calidad.",
    price: 7000,
    image: "https://images.unsplash.com/photo-1585238341710-4b51926b4ffd?w=500&q=80",
    popular: false,
  },
  {
    id: 18,
    category: "adicionales",
    name: "Queso Costeño",
    description: "Queso costeño delicioso, perfecto complemento.",
    price: 7000,
    image: "https://images.unsplash.com/photo-1585238341710-4b51926b4ffd?w=500&q=80",
    popular: false,
  },

  // BEBIDAS
  {
    id: 19,
    category: "bebidas",
    name: "Coca-Cola 400ml",
    description: "Bebida refrescante clásica.",
    price: 4000,
    image: "https://cdn.builder.io/api/v1/image/assets%2Fdfbc2a8aefcc49fc93040ca86156a811%2Fe915a5d4b89e4983be3083cca7b5e438?format=webp&width=800&height=1200",
    popular: false,
  },
  {
    id: 20,
    category: "bebidas",
    name: "Soda Tropical",
    description: "Bebida tropical refrescante con sabores exóticos.",
    price: 13000,
    image: "https://cdn.builder.io/api/v1/image/assets%2Fdfbc2a8aefcc49fc93040ca86156a811%2F8dc9fd3d88664a88885f44951a9c969d?format=webp&width=800&height=1200",
    popular: false,
  },
  {
    id: 21,
    category: "bebidas",
    name: "Limonada de Coco",
    description: "Refrescante combinación de coco natural, limón y un toque de dulzura tropical.",
    price: 13000,
    image: "https://cdn.builder.io/api/v1/image/assets%2Fdfbc2a8aefcc49fc93040ca86156a811%2F66a8dd0365064fc3a3450d53bf376b8f?format=webp&width=800&height=1200",
    popular: true,
  },
  {
    id: 22,
    category: "bebidas",
    name: "Bebida Frutos Rojos",
    description: "Bebida refrescante con sabores de frutos rojos naturales.",
    price: 13000,
    image: "https://cdn.builder.io/api/v1/image/assets%2Fdfbc2a8aefcc49fc93040ca86156a811%2F709843a9a9394b04aa9a5cc9a8c5abd6?format=webp&width=800&height=1200",
    popular: false,
  },
];
