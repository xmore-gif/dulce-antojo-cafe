import Link from "next/link";
import { getWhatsAppUrl } from "@/lib/business";

export default function SiteFooter() {
  return (
    <footer className="bg-chocolate text-ivory">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-6 py-12 sm:px-10 md:grid-cols-[1fr_auto] md:items-end md:px-14 lg:px-20">
        <div>
          <p className="font-display text-3xl">Dulce Antojo</p>
          <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-ivory/70">
            Café & Desserts
          </p>
          <p className="mt-5 max-w-sm text-sm leading-6 text-ivory/75">
            Postres, pasteles y bebidas para disfrutar con calma.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-ivory/80">
          <Link className="transition-colors hover:text-white" href="/menu">
            Menú
          </Link>
          <Link
            className="transition-colors hover:text-white"
            href="/nosotros"
          >
            Nosotros
          </Link>
          <Link className="transition-colors hover:text-white" href="/pedido">
            Pedido
          </Link>
          <Link
            className="transition-colors hover:text-white"
            href={getWhatsAppUrl("Hola, quisiera consultar sobre sus productos.")}
            rel="noopener noreferrer"
            target="_blank"
          >
            WhatsApp
          </Link>
        </div>
        <p className="border-t border-ivory/20 pt-5 text-xs text-ivory/60 md:col-span-2">
          © Dulce Antojo Café & Desserts
        </p>
      </div>
    </footer>
  );
}
