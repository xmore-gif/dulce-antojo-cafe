import type { Product } from "@/types/product";

export function formatProductPrice(product: Product): string {
  if (product.price.status === "pending_confirmation") {
    return "Precio por confirmar";
  }

  return `$${(product.price.amount / 100).toFixed(2)}`;
}
