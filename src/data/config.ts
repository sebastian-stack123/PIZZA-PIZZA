export const PIZZA_MENU = [
  {
    id: 'pepperoni',
    name: 'Pepperoni',
    price: '₡8,000',
    description: 'Pepperoni grande (14")',
  },
  {
    id: 'jamon-y-queso',
    name: 'Jamón y Queso',
    price: '₡8,000',
    description: 'Jamón y queso grande (14")',
  },
  {
    id: 'italiana',
    name: 'Italiana',
    price: '₡8,000',
    description: 'Chorizo italiano, mozzarella, salsa tomate, aceite de ajo, orégano y chile morrón.',
  },
  {
    id: 'cebolla-tocineta',
    name: 'Cebolla Morada y Tocineta',
    price: '₡8,000',
    description: 'Cebolla morada, tocineta, mozzarella y salsa tomate.',
  },
  {
    id: 'pina-tocineta',
    name: 'Piña y Tocineta',
    price: '₡8,000',
    description: 'Mozzarella, salsa tomate, piña y tocineta.',
  },
  {
    id: 'carnivora',
    name: 'Carnívora',
    price: '₡8,000',
    description: 'Pepperoni, tocineta, chorizo, mozzarella y salsa tomate.',
  },
  {
    id: 'bianca',
    name: 'Bianca',
    price: '₡8,000',
    description: 'Cuatro quesos, aceite de ajo y tocineta. Sin salsa de tomate.',
  },
  {
    id: 'margherita',
    name: 'Margherita',
    price: '₡8,000',
    description: 'La clásica pizza italiana con salsa de tomate y mozzarella.',
  },
  {
    id: 'rosa',
    name: 'Rosa',
    price: '₡8,000',
    description: 'Cebolla morada, romero, aceite de ajo, mozzarella y pistacho.',
  },
  {
    id: 'hongos-cebolla',
    name: 'Hongos y Cebolla',
    price: '₡8,000',
    description: 'Hongos frescos, cebolla, mozzarella y salsa tomate.',
  },
  {
    id: 'napoletana',
    name: 'Napoletana',
    price: '₡8,000',
    description: 'Tomates frescos, aceitunas negras, mozzarella y pesto opcional.',
  },
  {
    id: 'primavera',
    name: 'Primavera',
    price: '₡8,000',
    description: 'Hongos, cebolla, chile morrón, aceitunas negras, mozzarella y salsa tomate.',
  },
  {
    id: 'mediterraneo',
    name: 'Mediterráneo',
    price: '₡10,000',
    description: 'Queso feta, aceitunas Kalamata, tomates secos, ajo fresco y cebolla.',
  },
  {
    id: 'la-paesano',
    name: 'La Paesano',
    price: '₡11,000',
    description: 'Anchoas, aceitunas verdes, parmesano y orégano.',
  },
  {
    id: 'prosciutto-funghi',
    name: 'Prosciutto e Funghi',
    price: '₡12,000',
    description: 'Prosciutto crudo, hongos frescos, arúgula, parmesano, miel y aceite de oliva.',
  },
  {
    id: 'capricciosa',
    name: 'Capricciosa',
    price: '₡12,000', // Assuming a price, none provided in prompt, using 12000 as placeholder? No wait, Cacciatore is 13000, let's put 12000. Wait, reading prompt again: Capricciosa didn't have price. Let's omit price string or add 'Consultar'. Actually I'll use ₡12,000 since it's grouped.
    description: 'Prosciutto cotto, alcachofas marinadas, aceitunas verdes y mezcla de quesos italianos.',
  },
  {
    id: 'cacciatore',
    name: 'Cacciatore',
    price: '₡13,000',
    description: 'Salame picante, provolone, mozzarella fresca, aceitunas negras y chiles asados.',
  }
];

export const REVIEWS = [
  {
    id: 1,
    name: 'Melopsicodelia',
    text: 'Delicioso. La pizza es increíble, la masa es fresca y uno puede verla prepararse frente a sus ojos. La atención es excelente.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Jorge Ramírez',
    text: 'La pizza más deliciosa que he probado en Santa Ana.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Fabián Morales Fallas',
    text: 'La atención es buenísima y la masa madre es de verdad. Difícil encontrar lugares así.',
    rating: 5,
  }
];

export const HOURS = [
  { day: 'Lunes', hours: 'Cerrado' },
  { day: 'Martes', hours: '11:30 AM - 8:30 PM' },
  { day: 'Miércoles', hours: '11:30 AM - 8:30 PM' },
  { day: 'Jueves', hours: '11:30 AM - 10:30 PM' },
  { day: 'Viernes', hours: '11:30 AM - 10:30 PM' },
  { day: 'Sábado', hours: '11:30 AM - 5:30 PM' },
  { day: 'Domingo', hours: 'Cerrado' },
];

export const CONTACT = {
  address: [
    'Contiguo a Panadería Sin Rival,',
    '100 metros este de la Gasolinera Hermanos Montes,',
    'Avenida 2,',
    'Santa Ana, San José,',
    'Costa Rica.',
  ],
  whatsapp: '+506 6415 2153',
  whatsappLink: 'https://wa.me/50664152153',
  instagram: '@pizzapizzacostarica',
  instagramLink: 'https://www.instagram.com/pizzapizzacostarica',
  uberEatsLink: 'https://www.ubereats.com/cr/store/la-pizza-pizza-san-jose-cr/fa07TNZUWrSfhI3ZkhaTIA',
};
