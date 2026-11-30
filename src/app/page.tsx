import Link from "next/link";
import Image from "next/image";
import ProductGrid from "@/components/menu/product-grid";
import { products } from "@/data/products";

export default function Home() {
  const featuredProducts = products.slice(0, 3);

  return (
    <main className="flex-1">
      <section className="mx-auto grid w-full max-w-[1440px] gap-10 px-6 pb-16 pt-10 sm:px-10 md:grid-cols-[0.82fr_1.18fr] md:items-center md:gap-12 md:px-14 md:pb-24 md:pt-14 lg:gap-20 lg:px-20">
        <div className="max-w-xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-coffee">
            Pastelería artesanal · El Salvador
          </p>
          <h1 className="max-w-[13ch] font-display text-5xl leading-[0.98] text-chocolate sm:text-6xl lg:text-7xl">
            Pequeños antojos, grandes momentos.
          </h1>
          <p className="mt-6 max-w-md text-base leading-7 text-coffee sm:text-lg">
            Postres, pasteles y bebidas preparados para disfrutar con calma y
            compartir algo especial.
          </p>
          <Link
            className="mt-8 inline-flex min-h-12 items-center justify-center bg-chocolate px-6 text-sm font-medium text-ivory transition-colors hover:bg-coffee focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-coffee"
            href="/menu"
          >
            Explorar el menú
          </Link>
        </div>

        <div className="relative aspect-[1.12] min-h-64 overflow-hidden bg-beige md:aspect-[1.08] lg:min-h-[530px]">
          <Image
            alt="Selección gourmet de Dulce Antojo con café y postres"
            className="object-cover object-[52%_50%]"
            fill
            priority
            sizes="(max-width: 767px) 100vw, (max-width: 1440px) 58vw, 720px"
            src="/images/hero-dulce-antojo.jpg"
          />
        </div>
      </section>

      <section
        aria-labelledby="featured-heading"
        className="bg-ivory py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 md:px-14 lg:px-20">
          <div className="mb-9 flex flex-col gap-5 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-coffee">
                Un primer antojo
              </p>
              <h2
                className="font-display text-4xl leading-none text-chocolate sm:text-5xl"
                id="featured-heading"
              >
                Selección de la casa
              </h2>
            </div>
            <Link
              className="w-fit border-b border-coffee/50 pb-1 text-sm text-coffee transition-colors hover:border-chocolate hover:text-chocolate"
              href="/menu"
            >
              Ver todo el menú
            </Link>
          </div>
          <ProductGrid products={featuredProducts} />
        </div>
      </section>

      <section
        aria-labelledby="story-heading"
        className="bg-beige px-6 py-16 sm:px-10 sm:py-20 md:px-14 lg:px-20 lg:py-28"
        id="nosotros"
      >
        <div className="mx-auto grid max-w-[1200px] gap-6 md:grid-cols-[0.7fr_1.3fr] md:gap-16">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-coffee">
            Dulce Antojo Café & Desserts
          </p>
          <div className="max-w-2xl">
            <h2
              className="font-display text-4xl leading-tight text-chocolate sm:text-5xl"
              id="story-heading"
            >
              Un espacio para saborear despacio.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-coffee">
              Una selección de postres, pasteles y bebidas para acompañar tus
              momentos cotidianos y tus celebraciones.
            </p>
            <Link
              className="mt-7 inline-flex border-b border-coffee/50 pb-1 text-sm font-medium text-chocolate transition-colors hover:border-chocolate"
              href="/menu"
            >
              Conoce el menú
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
