"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
import { useCart } from "@/components/cart/cart-provider";
import OrderForm from "@/components/cart/order-form";
import { formatProductPrice } from "@/lib/pricing";
import type { Product } from "@/types/product";

export default function CartView({ products }: { products: Product[] }) {
  const {
    items,
    storageStatus,
    incrementItem,
    decrementItem,
    removeItem,
    clearCart,
  } = useCart();

  const productsById = useMemo(
    () => new Map(products.map((product) => [product.id, product])),
    [products],
  );
  const cartLines = items.map((item) => ({
    ...item,
    product: productsById.get(item.productId),
  }));

  return (
    <section
      aria-labelledby="cart-heading"
      className="bg-beige px-6 py-14 sm:px-10 sm:py-16 md:px-14 lg:px-20"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-coffee">
              Tu selección
            </p>
            <h2
              className="font-display text-3xl text-chocolate sm:text-4xl"
              id="cart-heading"
            >
              Tu pedido
            </h2>
          </div>
          {items.length > 0 && (
            <button
              className="border-b border-coffee/50 pb-1 text-xs text-coffee transition-colors hover:border-chocolate hover:text-chocolate"
              onClick={clearCart}
              type="button"
            >
              Vaciar carrito
            </button>
          )}
        </div>

        <p className="mt-4 text-sm leading-6 text-coffee">
          Los postres y bebidas muestran precios confirmados. Los pasteles
          pendientes se confirman por WhatsApp.
        </p>

        {storageStatus === "loading" ? (
          <p
            aria-live="polite"
            className="mt-8 bg-ivory px-6 py-10 text-sm text-coffee"
            role="status"
          >
            Cargando tu carrito...
          </p>
        ) : items.length === 0 ? (
          <div className="mt-8 bg-ivory px-6 py-10 sm:px-10">
            <h3 className="font-display text-2xl text-chocolate">
              Tu carrito está vacío.
            </h3>
            <p className="mt-2 max-w-xl text-sm leading-6 text-coffee">
              Explora el menú y agrega los productos que quieras consultar.
            </p>
            <Link
              className="mt-6 inline-flex min-h-11 items-center justify-center bg-chocolate px-5 text-sm font-medium text-ivory transition-colors hover:bg-coffee focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-coffee"
              href="/menu"
            >
              Explorar el menú
            </Link>
          </div>
        ) : (
          <>
            <ul className="mt-8 divide-y divide-coffee/20 border-y border-coffee/20">
              {cartLines.map((item) => (
                <li
                  className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:gap-6"
                  key={item.productId}
                >
                  {item.product?.image ? (
                    <Image
                      alt=""
                      className="h-24 w-24 object-cover"
                      height={96}
                      src={item.product.image}
                      width={96}
                    />
                  ) : (
                    <div
                      aria-label={
                        item.product
                          ? `Fotografía pendiente para ${item.product.name}`
                          : "Producto ya no disponible"
                      }
                      className="flex h-24 w-24 shrink-0 items-end bg-ivory p-2"
                      role="img"
                    >
                      <span className="text-[8px] uppercase tracking-[0.12em] text-coffee">
                        {item.product ? "Foto pendiente" : "No disponible"}
                      </span>
                    </div>
                  )}

                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-2xl text-chocolate">
                      {item.product?.name ?? "Producto no disponible"}
                    </h3>
                    {item.product && (
                      <p className="mt-1 text-xs text-coffee">
                        {formatProductPrice(item.product)}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      aria-label={`Disminuir cantidad de ${item.product?.name ?? "producto"}`}
                      className="inline-flex h-9 w-9 items-center justify-center border border-coffee/40 text-lg text-chocolate transition-colors hover:bg-ivory"
                      onClick={() => decrementItem(item.productId)}
                      type="button"
                    >
                      −
                    </button>
                    <span
                      aria-label={`Cantidad: ${item.quantity}`}
                      className="min-w-6 text-center text-sm text-chocolate"
                      aria-live="polite"
                    >
                      {item.quantity}
                    </span>
                    <button
                      aria-label={`Incrementar cantidad de ${item.product?.name ?? "producto"}`}
                      className="inline-flex h-9 w-9 items-center justify-center border border-coffee/40 text-lg text-chocolate transition-colors hover:bg-ivory"
                      onClick={() => incrementItem(item.productId)}
                      type="button"
                    >
                      +
                    </button>
                  </div>

                  <button
                    className="w-fit border-b border-coffee/40 pb-1 text-xs text-coffee transition-colors hover:border-chocolate hover:text-chocolate sm:ml-2"
                    onClick={() => removeItem(item.productId)}
                    type="button"
                  >
                    Eliminar
                  </button>
                </li>
              ))}
            </ul>

            <OrderForm items={cartLines} />
          </>
        )}
      </div>
    </section>
  );
}
