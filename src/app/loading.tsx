export default function Loading() {
  return (
    <main
      aria-busy="true"
      aria-live="polite"
      className="flex flex-1 items-center justify-center px-6 py-24"
    >
      <p className="text-sm text-[#76513D]">Cargando contenido...</p>
    </main>
  );
}
