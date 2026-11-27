import Link from "next/link";
import CartIndicator from "@/components/cart/cart-indicator";
import { getWhatsAppUrl } from "@/lib/business";

const navigation = [
  { href: "/", label: "Inicio" },
  { href: "/menu", label: "Menú" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/pedido", label: "Pedido" },
];

export default function SiteHeader() {
  return (
    <header className="bg-ivory">
      <div className="mx-auto grid max-w-[1440px] grid-cols-2 items-center gap-y-4 px-6 py-5 sm:px-10 md:grid-cols-[1fr_auto_1fr] md:gap-8 md:px-14 md:py-6 lg:px-20">
        <Link
          aria-label="Dulce Antojo Café & Desserts, inicio"
          className="flex w-fit flex-col leading-none"
          href="/"
        >
          <span className="font-display text-[1.7rem] font-medium tracking-tight text-chocolate">
            Dulce Antojo
          </span>
          <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.2em] text-coffee">
            Café & Desserts
          </span>
        </Link>

        <nav
          aria-label="Navegación principal"
          className="col-span-2 row-start-2 flex items-center justify-center gap-7 border-t border-beige pt-4 text-sm text-chocolate md:col-span-1 md:row-start-auto md:border-0 md:pt-0"
        >
          {navigation.map((item) => (
            <Link
              className="transition-colors hover:text-coffee"
              href={item.href}
              key={item.label}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="col-start-2 row-start-1 flex items-center gap-2 justify-self-end md:col-start-3 md:gap-3">
          <CartIndicator />
          <Link
            className="border border-coffee/50 px-4 py-2.5 text-xs font-medium text-chocolate transition-colors hover:border-chocolate hover:bg-beige focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-coffee"
            href={getWhatsAppUrl("Hola, quisiera consultar sobre sus productos.")}
            rel="noopener noreferrer"
            target="_blank"
          >
            Escríbenos
          </Link>
        </div>
      </div>
    </header>
  );
}
