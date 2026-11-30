import ProductCard from "@/components/menu/product-card";
import type { Product } from "@/types/product";

export default function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12 lg:grid-cols-3 lg:gap-x-10">
      {products.map((product, index) => (
        <ProductCard eager={index === 0} key={product.id} product={product} />
      ))}
    </div>
  );
}
