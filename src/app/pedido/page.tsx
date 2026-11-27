import type { Metadata } from "next";
import Link from "next/link";
import { getWhatsAppUrl, BUSINESS_WHATSAPP_DISPLAY } from "@/lib/business";

export const metadata: Metadata = {
  title: "Pedido",
  description:
    "Conoce cómo consultar y coordinar tu pedido con Dulce Antojo Café & Desserts por WhatsApp.",
};

const orderSteps = [
  {
    number: "01",
    title: "Explora el menú",
    description:
      "Elige los productos que te interesan y consulta su disponibilidad.",
  },
  {
    number: "02",
    title: "Conversemos por WhatsApp",
    description:
      "Comparte los productos, cantidades y cualquier detalle de tu pedido.",
  },
  {
    number: "03",
    title: "Coordina los detalles",
    description:
      "Confirma directamente con el negocio la entrega o retiro y el método de pago.",
  },
];

export default function OrderPage() {
  const orderMessage =
    "Hola, quisiera consultar disponibilidad, precios y opciones para realizar un pedido.";

  return (
    <main className="flex-1">
      <section className="mx-auto max-w-[1440px] px-6 pb-12 pt-14 sm:px-10 sm:pb-16 sm:pt-20 md:px-14 lg:px-20">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-coffee">
          Pedidos por WhatsApp
        </p>
        <h1 className="max-w-3xl font-display text-5xl leading-[0.98] text-chocolate sm:text-6xl lg:text-7xl">
          Un pedido pensado a tu manera.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-coffee sm:text-lg">
          Explora el menú y coordina cada detalle directamente con Dulce
          Antojo. La disponibilidad y los precios se confirman por WhatsApp.
        </p>
      </section>

      <section
        aria-labelledby="steps-heading"
        className="bg-beige px-6 py-14 sm:px-10 sm:py-16 md:px-14 lg:px-20"
      >
        <div className="mx-auto max-w-[1200px]">
          <h2
            className="font-display text-3xl text-chocolate sm:text-4xl"
            id="steps-heading"
          >
            ¿Cómo hacer tu pedido?
          </h2>
          <ol className="mt-8 grid gap-8 md:grid-cols-3 md:gap-10">
            {orderSteps.map((step) => (
              <li className="max-w-sm" key={step.number}>
                <span className="text-xs font-medium tracking-[0.18em] text-coffee">
                  {step.number}
                </span>
                <h3 className="mt-3 font-display text-2xl text-chocolate">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-coffee">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        aria-label="Opciones de entrega y pago"
        className="mx-auto grid max-w-[1200px] gap-12 px-6 py-16 sm:px-10 sm:py-20 md:grid-cols-2 md:gap-16 md:px-14 lg:px-0 lg:py-24"
      >
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-coffee">
            Recibe tu pedido
          </p>
          <h2 className="font-display text-3xl text-chocolate sm:text-4xl">
            Entrega o retiro
          </h2>
          <div className="mt-7 space-y-6">
            <div>
              <h3 className="font-medium text-chocolate">A domicilio</h3>
              <p className="mt-1 text-sm leading-6 text-coffee">
                Consulta por WhatsApp la cobertura, el costo y los horarios
                disponibles para tu zona.
              </p>
            </div>
            <div>
              <h3 className="font-medium text-chocolate">Para recoger</h3>
              <p className="mt-1 text-sm leading-6 text-coffee">
                Coordina directamente con el negocio el lugar y la hora para
                retirar tu pedido.
              </p>
            </div>
          </div>
        </div>

        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-coffee">
            Al pagar
          </p>
          <h2 className="font-display text-3xl text-chocolate sm:text-4xl">
            Métodos de pago
          </h2>
          <div className="mt-7 space-y-6">
            <div>
              <h3 className="font-medium text-chocolate">Efectivo</h3>
              <p className="mt-1 text-sm leading-6 text-coffee">
                Confirma por WhatsApp los detalles de pago al coordinar tu
                pedido.
              </p>
            </div>
            <div>
              <h3 className="font-medium text-chocolate">
                Transferencia bancaria
              </h3>
              <p className="mt-1 text-sm leading-6 text-coffee">
                Los datos bancarios se compartirán directamente al coordinar;
                no se muestran cuentas sin información confirmada.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="cart-placeholder-heading"
        className="bg-beige px-6 py-14 sm:px-10 sm:py-16 md:px-14 lg:px-20"
      >
        <div className="mx-auto grid max-w-[1200px] gap-7 md:grid-cols-[1fr_auto] md:items-center md:gap-12">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-coffee">
              Próximamente
            </p>
            <h2
              className="font-display text-3xl text-chocolate sm:text-4xl"
              id="cart-placeholder-heading"
            >
              Tu carrito tendrá su espacio aquí.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-coffee">
              La función de carrito se incorporará en una siguiente fase. Por
              ahora, consulta productos, disponibilidad y precios por WhatsApp.
              Esta página no calcula totales ni almacena o confirma pedidos.
            </p>
          </div>
          <div className="flex flex-col items-start gap-3 md:items-end">
            <Link
              className="inline-flex min-h-12 items-center justify-center bg-chocolate px-6 text-sm font-medium text-ivory transition-colors hover:bg-coffee focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-coffee"
              href="/menu"
            >
              Ver el menú
            </Link>
            <a
              className="border-b border-coffee/50 pb-1 text-sm text-chocolate transition-colors hover:border-chocolate"
              href={getWhatsAppUrl(orderMessage)}
              rel="noopener noreferrer"
              target="_blank"
            >
              Continuar por WhatsApp · {BUSINESS_WHATSAPP_DISPLAY}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
