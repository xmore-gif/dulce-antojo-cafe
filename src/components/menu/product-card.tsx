import Image from "next/image";
import AddToCartButton from "@/components/cart/add-to-cart-button";
import { getWhatsAppUrl } from "@/lib/business";
import { formatProductPrice } from "@/lib/pricing";
import type { Product, ProductCategory } from "@/types/product";

const categoryLabels: Record<ProductCategory, string> = {
  postres: "Postres",
  pasteles: "Pasteles",
  bebidas: "Bebidas",
};

export default function ProductCard({
  product,
  eager = false,
}: {
  product: Product;
  eager?: boolean;
}) {
  const message = `Hola, quisiera consultar disponibilidad de: ${product.name}.`;

  return (
    <article className="group">
      <div className="relative aspect-[4/5] overflow-hidden bg-beige">
        {product.image ? (
          <>
            <Image
              alt={`Ilustración provisional de ${product.name}`}
              className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              fill
              loading={eager ? "eager" : "lazy"}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              src={product.image}
            />
            <span className="absolute bottom-3 left-3 rounded-full bg-ivory/90 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-chocolate backdrop-blur-sm">
              Imagen provisional
            </span>
          </>
        ) : (
          <div
            aria-label={`Fotografía pendiente para ${product.name}`}
            className="flex h-full items-end p-4 sm:p-5"
            role="img"
          >
            <span className="text-[9px] font-medium uppercase tracking-[0.18em] text-coffee/75">
              Fotografía pendiente
            </span>
          </div>
        )}
      </div>

      <div className="pt-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-coffee">
          {categoryLabels[product.category]}
        </p>
        <div className="mt-2 flex items-start justify-between gap-3">
          <h3 className="font-display text-2xl leading-tight text-chocolate">
            {product.name}
          </h3>
          <span className="shrink-0 pt-1 text-xs text-coffee">
            {formatProductPrice(product)}
          </span>
        </div>
        <p className="mt-2 min-h-12 max-w-sm text-sm leading-6 text-coffee/90">
          {product.description}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
          <AddToCartButton
            productId={product.id}
            productName={product.name}
          />
          <a
            className="border-b border-coffee/40 pb-1 text-xs font-medium text-chocolate transition-colors hover:border-chocolate"
            href={getWhatsAppUrl(message)}
            rel="noopener noreferrer"
            target="_blank"
          >
            Consultar producto
          </a>
        </div>
      </div>
    </article>
  );
}
