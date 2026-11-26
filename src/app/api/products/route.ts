import { products } from "@/data/products";
import {
  PRODUCT_CATEGORIES,
  type ProductCategory,
} from "@/types/product";

function isProductCategory(value: string): value is ProductCategory {
  return PRODUCT_CATEGORIES.some((category) => category === value);
}

function normalizeSearchTerm(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("es-SV")
    .trim();
}

export function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const categoryParam = searchParams.get("category");
  const searchTerm = normalizeSearchTerm(searchParams.get("search") ?? "");

  if (categoryParam !== null && !isProductCategory(categoryParam)) {
    return Response.json(
      {
        error: {
          code: "INVALID_CATEGORY",
          message: "La categoría solicitada no es válida.",
        },
      },
      { status: 400 },
    );
  }

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      categoryParam === null || product.category === categoryParam;
    const searchableText = normalizeSearchTerm(
      `${product.name} ${product.description}`,
    );
    const matchesSearch = searchableText.includes(searchTerm);

    return matchesCategory && matchesSearch;
  });

  return Response.json({ products: filteredProducts });
}
