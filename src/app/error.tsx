"use client";

import { useEffect } from "react";

type RouteErrorProps = {
  error: unknown;
  retry: () => void;
};

export default function RouteError({ error, retry }: RouteErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main
      role="alert"
      className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-24 text-center"
    >
      <h1 className="text-2xl font-semibold text-[#38302B]">
        No pudimos cargar esta página
      </h1>
      <p className="max-w-md text-[#76513D]">
        Ocurrió un problema inesperado. Intenta nuevamente.
      </p>
      <button
        className="rounded-full bg-[#76513D] px-5 py-3 font-medium text-white transition-colors hover:bg-[#38302B]"
        onClick={retry}
        type="button"
      >
        Intentar de nuevo
      </button>
    </main>
  );
}
