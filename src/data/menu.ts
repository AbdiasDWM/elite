export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: "Plat" | "Entrée" | "Dessert" | "Boisson";
  image?: string;
  rating: number;
  popular?: boolean;
}

export const menuItems: MenuItem[] = [
  {
    id: "1",
    name: "Entrecôte à la Truffe",
    description:
      "Entrecôte de premier choix maturée, beurre à la truffe noire et légumes de saison rôtis.",
    price: 42,
    category: "Plat",
    image: "/image/b.jpeg",
    rating: 4.9,
    popular: true,
  },
  {
    id: "2",
    name: "Saumon de l'Atlantique",
    description:
      "Saumon poêlé avec sauce citron-aneth et pilaf de riz sauvage.",
    price: 34,
    category: "Plat",
    image: "/image/c.jpeg",
    rating: 4.8,
  },
  {
    id: "3",
    name: "Burrata à la Feuille d'Or",
    description:
      "Burrata fraîche avec tomates anciennes, glaçage balsamique et feuille d'or 24 carats comestible.",
    price: 24,
    category: "Entrée",
    rating: 4.7,
    popular: true,
    image: "/image/d.jpeg",
  },
  {
    id: "4",
    name: "Risotto au Safran",
    description:
      "Riz arborio crémeux infusé au safran de qualité supérieure et tuiles de parmesan.",
    price: 28,
    category: "Plat",
    image: "/image/e.jpeg",
    rating: 4.6,
  },
  {
    id: "5",
    name: "Cœur Coulant Matcha",
    description:
      "Gâteau au matcha cérémonial chaud avec un cœur fondant au chocolat blanc.",
    price: 16,
    category: "Dessert",
    image: "/image/f.jpeg",
    rating: 4.9,
    popular: true,
  },
  {
    id: "6",
    name: "Éclat de Yuzu",
    description:
      "Yuzu rafraîchissant avec eau pétillante et infusion botanique de menthe.",
    price: 12,
    category: "Dessert",
    rating: 4.5,
    image: "/image/i.jpeg",
  },
  {
    id: "7",
    name: "Yuzdu",
    description:
      "Yuzu rafraîchissant avec eau pétillante et infusion botanique de menthe.",
    price: 12,
    category: "Plat",
    rating: 4.5,
    image: "/image/k.jpeg",
  },
  {
    id: "9",
    name: "Pétillante",
    description:
      "Limonade rafraîchissante au yuzu et menthe poivrée.",
    price: 12,
    category: "Dessert",
    rating: 4.5,
    image: "/image/i.jpeg",
  },
  {
    id: "10",
    name: "voudr",
    description:
      "Thé vert glacé infusé aux agrumes.",
    price: 12,
    category: "Plat",
    rating: 4.5,
    image: "/image/l.jpeg",
  },
  {
    id: "8",
    name: "Éclat de Yuzu",
    description:
      "Yuzu rafraîchissant avec eau pétillante et infusion botanique de menthe.",
    price: 12,
    category: "Plat",
    rating: 4.5,
    image: "/image/m.jpeg",
  },
  {
    id: "8",
    name: "cocktail",
    description:
      "meilleur cocktail",
    price: 12,
    category: "Boisson",
    rating: 4.5,
    image: "/image/n.jpg",
  },
  {
    id: "9",
    name: "cocktail",
    description:
      "meilleur cocktail",
    price: 12,
    category: "Boisson",
    rating: 4.5,
    image: "/image/o.jpg",
  },
  {
    id: "11",
    name: "cocktail",
    description:
      "meilleur cocktail",
    price: 12,
    category: "Boisson",
    rating: 4.5,
    image: "/image/p.jpg",
  },
  {
    id: "12",
    name: "cocktail",
    description:
      "meilleur cocktail",
    price: 12,
    category: "Boisson",
    rating: 4.5,
    image: "/image/q.jpg",
  },
  {
    id: "13",
    name: "cocktail",
    description:
      "meilleur cocktail",
    price: 12,
    category: "Boisson",
    rating: 4.5,
    image: "/image/r.jpg",
  },
];
