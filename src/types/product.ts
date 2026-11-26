export const PRODUCT_CATEGORIES = ["postres", "pasteles", "bebidas"] as const;

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];

export type ProductPrice =
  | {
      amount: null;
      currency: "USD";
      status: "pending_confirmation";
    }
  | {
      amount: number;
      currency: "USD";
      status: "confirmed";
    };

export type Product = {
  id: string;
  name: string;
  description: string;
  category: ProductCategory;
  image: string | null;
  price: ProductPrice;
};
