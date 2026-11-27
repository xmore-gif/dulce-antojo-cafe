import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Conoce la esencia de Dulce Antojo Café & Desserts, una marca de postres artesanales y café en El Salvador.",
};

export default function AboutPage() {
  return (
    <main className="flex-1">
      <section className="mx-auto grid max-w-[1440px] gap-10 px-6 pb-16 pt-10 sm:px-10 md:grid-cols-[0.9fr_1.1fr] md:items-center md:gap-16 md:px-14 md:pb-24 md:pt-14 lg:px-20">
        <div className="max-w-xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-coffee">
            Nuestra esencia
          </p>
          <h1 className="font-display text-5xl leading-[0.98] text-chocolate sm:text-6xl lg:text-7xl">
            Postres, café y momentos para compartir.
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-coffee sm:text-lg">
            Dulce Antojo Café & Desserts es una marca de postres artesanales y
            café en El Salvador. Queremos acompañar las pausas cotidianas y
            esos momentos que se disfrutan mejor en compañía.
          </p>
        </div>
        <div
          aria-label="Espacio reservado para una fotografía propia de Dulce Antojo"
          className="flex aspect-[4/5] max-h-[620px] items-end bg-beige p-5 sm:p-8"
          role="img"
        >
          <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-coffee/80">
            Fotografía propia pendiente
          </span>
        </div>
      </section>

      <section
        aria-labelledby="story-heading"
        className="bg-beige px-6 py-16 sm:px-10 sm:py-20 md:px-14 lg:px-20 lg:py-24"
      >
        <div className="mx-auto grid max-w-[1200px] gap-6 md:grid-cols-[0.7fr_1.3fr] md:gap-16">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-coffee">
            La historia
          </p>
          <div className="max-w-2xl">
            <h2
              className="font-display text-4xl leading-tight text-chocolate sm:text-5xl"
              id="story-heading"
            >
              Una historia que se comparte alrededor de la mesa.
            </h2>
            <p className="mt-5 text-base leading-7 text-coffee">
              Dulce Antojo reúne el gusto por los postres artesanales y el café
              en una experiencia cálida y cercana. Su esencia está en ofrecer
              algo dulce para disfrutar sin prisa, ya sea en un día cualquiera
              o en una ocasión especial.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1440px] gap-10 px-6 py-16 sm:px-10 sm:py-20 md:grid-cols-[1fr_1fr] md:items-center md:gap-16 md:px-14 lg:px-20 lg:py-24">
        <div
          aria-label="Espacio reservado para una fotografía propia de productos"
          className="flex aspect-[5/4] items-end bg-beige p-5 sm:p-8"
          role="img"
        >
          <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-coffee/80">
            Fotografía de producto pendiente
          </span>
        </div>
        <div className="max-w-xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-coffee">
            Nuestra filosofía
          </p>
          <h2 className="font-display text-4xl leading-tight text-chocolate sm:text-5xl">
            Cuidar cada detalle también es parte del sabor.
          </h2>
          <div className="mt-7 space-y-5 text-base leading-7 text-coffee">
            <p>
              <span className="font-semibold text-chocolate">
                Calidad con intención.
              </span>{" "}
              Buscamos que cada preparación y su presentación reflejen el
              cuidado que merece algo hecho para disfrutarse.
            </p>
            <p>
              <span className="font-semibold text-chocolate">
                Atención cercana.
              </span>{" "}
              Queremos que elegir, consultar y compartir un antojo sea una
              experiencia amable y sencilla.
            </p>
          </div>
          <Link
            className="mt-8 inline-flex min-h-12 items-center justify-center bg-chocolate px-6 text-sm font-medium text-ivory transition-colors hover:bg-coffee focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-coffee"
            href="/menu"
          >
            Explorar el menú
          </Link>
        </div>
      </section>
    </main>
  );
}
