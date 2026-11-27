import type { Metadata } from "next";
import ProductGrid from "@/components/menu/product-grid";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Menú",
  description:
    "Explora la selección de postres, pasteles y bebidas de Dulce Antojo Café & Desserts.",
};

export default function MenuPage() {
  return (
    <main className="flex-1">
      <section className="mx-auto max-w-[1440px] px-6 pb-12 pt-14 sm:px-10 sm:pb-16 sm:pt-20 md:px-14 lg:px-20">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-coffee">
          Hecho para disfrutar
        </p>
        <h1 className="font-display text-5xl leading-none text-chocolate sm:text-6xl">
          Nuestro menú
        </h1>
        <p className="mt-5 max-w-xl text-base leading-7 text-coffee">
          Descubre postres, pasteles y bebidas para acompañar tu próximo
          momento especial.
        </p>
      </section>
      <section
        aria-label="Productos disponibles"
        className="bg-ivory py-12 sm:py-16"
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 md:px-14 lg:px-20">
          <ProductGrid products={products} />
        </div>
      </section>
    </main>
  );
}
