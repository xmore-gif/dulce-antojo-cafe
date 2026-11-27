"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useCart } from "@/components/cart/cart-provider";
import { getWhatsAppUrl } from "@/lib/business";
import type { Product } from "@/types/product";

type FulfillmentMethod = "delivery" | "pickup" | "";
type PaymentMethod = "cash" | "transfer" | "";

function getOrderMessage(
  items: { product: Product; quantity: number }[],
  fulfillment: Exclude<FulfillmentMethod, "">,
  payment: Exclude<PaymentMethod, "">,
  location: string,
): string {
  const fulfillmentLabel =
    fulfillment === "delivery" ? "A domicilio" : "Retiro";
  const paymentLabel = payment === "cash" ? "Efectivo" : "Transferencia bancaria";
  const locationLabel =
    fulfillment === "delivery" ? "Dirección de entrega" : "Punto de retiro";
  const productLines = items.map(
    ({ product, quantity }) => `- ${product.name} x${quantity}`,
  );

  return [
    "Hola, quisiera consultar disponibilidad y realizar un pedido.",
    "",
    "Productos:",
    ...productLines,
    "",
    `Modalidad: ${fulfillmentLabel}`,
    `Método de pago: ${paymentLabel}`,
    `${locationLabel}: ${location.trim()}`,
    "",
    "Por favor, confirmen disponibilidad y precio.",
  ].join("\n");
}

export default function CartView({ products }: { products: Product[] }) {
  const {
    items,
    storageStatus,
    incrementItem,
    decrementItem,
    removeItem,
    clearCart,
  } = useCart();
  const [fulfillment, setFulfillment] = useState<FulfillmentMethod>("");
  const [payment, setPayment] = useState<PaymentMethod>("");
  const [location, setLocation] = useState("");

  const productsById = useMemo(
    () => new Map(products.map((product) => [product.id, product])),
    [products],
  );
  const cartLines = items.map((item) => ({
    ...item,
    product: productsById.get(item.productId),
  }));
  const orderableItems = cartLines.flatMap((item) =>
    item.product ? [{ product: item.product, quantity: item.quantity }] : [],
  );
  const hasUnavailableProducts = orderableItems.length !== cartLines.length;
  const canPrepareOrder =
    storageStatus !== "loading" &&
    orderableItems.length > 0 &&
    !hasUnavailableProducts &&
    fulfillment !== "" &&
    payment !== "" &&
    location.trim().length > 0;
  const whatsappUrl = canPrepareOrder
    ? getWhatsAppUrl(
        getOrderMessage(
          orderableItems,
          fulfillment,
          payment,
          location,
        ),
      )
    : undefined;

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
          El precio de cada producto está pendiente de confirmación y se
          coordinará por WhatsApp. Aquí no se muestran subtotales ni totales.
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
                        Precio por confirmar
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

            {hasUnavailableProducts && (
              <p className="mt-4 text-sm text-chocolate" role="alert">
                Hay productos que ya no están en el catálogo. Elimínalos para
                preparar tu consulta.
              </p>
            )}

            <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:gap-16">
              <div className="space-y-8">
                <fieldset className="space-y-3">
                  <legend className="mb-3 text-sm font-medium text-chocolate">
                    Modalidad de entrega
                  </legend>
                  <label className="flex items-center gap-3 text-sm text-coffee">
                    <input
                      checked={fulfillment === "delivery"}
                      className="accent-coffee"
                      name="fulfillment"
                      onChange={() => setFulfillment("delivery")}
                      required
                      type="radio"
                      value="delivery"
                    />
                    A domicilio
                  </label>
                  <label className="flex items-center gap-3 text-sm text-coffee">
                    <input
                      checked={fulfillment === "pickup"}
                      className="accent-coffee"
                      name="fulfillment"
                      onChange={() => setFulfillment("pickup")}
                      required
                      type="radio"
                      value="pickup"
                    />
                    Para recoger
                  </label>
                </fieldset>

                <fieldset className="space-y-3">
                  <legend className="mb-3 text-sm font-medium text-chocolate">
                    Método de pago
                  </legend>
                  <label className="flex items-center gap-3 text-sm text-coffee">
                    <input
                      checked={payment === "cash"}
                      className="accent-coffee"
                      name="payment"
                      onChange={() => setPayment("cash")}
                      required
                      type="radio"
                      value="cash"
                    />
                    Efectivo
                  </label>
                  <label className="flex items-center gap-3 text-sm text-coffee">
                    <input
                      checked={payment === "transfer"}
                      className="accent-coffee"
                      name="payment"
                      onChange={() => setPayment("transfer")}
                      required
                      type="radio"
                      value="transfer"
                    />
                    Transferencia bancaria
                  </label>
                </fieldset>
              </div>

              <div>
                <label
                  className="text-sm font-medium text-chocolate"
                  htmlFor="order-location"
                >
                  {fulfillment === "pickup"
                    ? "Punto de retiro"
                    : "Dirección o punto de referencia"}
                </label>
                <textarea
                  className="mt-3 min-h-28 w-full resize-y border border-coffee/30 bg-ivory p-3 text-sm text-chocolate outline-none transition-colors placeholder:text-coffee/60 focus:border-coffee"
                  id="order-location"
                  onChange={(event) => setLocation(event.target.value)}
                  placeholder={
                    fulfillment === "pickup"
                      ? "Indica el punto que deseas coordinar"
                      : "Indica dónde deseas recibir tu pedido"
                  }
                  value={location}
                />
                <p className="mt-2 text-xs leading-5 text-coffee">
                  Este texto se incluirá en el mensaje que abrirá WhatsApp.
                </p>
                <a
                  aria-disabled={!whatsappUrl}
                  className={`mt-6 inline-flex min-h-12 items-center justify-center px-6 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-coffee ${
                    whatsappUrl
                      ? "bg-chocolate text-ivory hover:bg-coffee"
                      : "cursor-not-allowed bg-coffee/30 text-chocolate/60"
                  }`}
                  href={whatsappUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Continuar por WhatsApp
                </a>
                {!whatsappUrl && (
                  <p className="mt-3 text-xs text-coffee" role="status">
                    Selecciona entrega o retiro, un método de pago y completa
                    la dirección o punto de retiro.
                  </p>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
