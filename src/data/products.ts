import type { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: "brownie-clasico",
    name: "Brownie clásico",
    description: "Brownie de chocolate para disfrutar en cualquier momento.",
    category: "postres",
    image: "/images/brownie-provisional.jpg",
    price: {
      amount: 499,
      currency: "USD",
      status: "confirmed",
    },
  },
  {
    id: "cheesecake-de-fresa",
    name: "Cheesecake de fresa",
    description: "Cheesecake cremoso con un toque de fresa.",
    category: "postres",
    image: "/images/cheesecake-provisional.jpg",
    price: {
      amount: 499,
      currency: "USD",
      status: "confirmed",
    },
  },
  {
    id: "tres-leches",
    name: "Pastel tres leches",
    description: "Pastel suave y húmedo, ideal para compartir.",
    category: "pasteles",
    image: "/images/tres-leches-provisional.jpg",
    price: {
      amount: null,
      currency: "USD",
      status: "pending_confirmation",
    },
  },
  {
    id: "pastel-de-chocolate",
    name: "Pastel de chocolate",
    description: "Pastel de chocolate para celebraciones y antojos.",
    category: "pasteles",
    image: "/images/pastel-de-chocolate.png",
    price: {
      amount: null,
      currency: "USD",
      status: "pending_confirmation",
    },
  },
  {
    id: "cafe-de-la-casa",
    name: "Café de la casa",
    description: "Una taza de café para acompañar tu postre favorito.",
    category: "bebidas",
    image: "/images/cafe-de-la-casa.png",
    price: {
      amount: 299,
      currency: "USD",
      status: "confirmed",
    },
  },
  {
    id: "chocolate-caliente",
    name: "Chocolate caliente",
    description: "Bebida de chocolate para disfrutar caliente.",
    category: "bebidas",
    image: "/images/bebidas-provisional.jpg",
    price: {
      amount: 299,
      currency: "USD",
      status: "confirmed",
    },
  },
];
