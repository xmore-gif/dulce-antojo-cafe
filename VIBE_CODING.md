# Registro de Vibe Coding

## Iteración 1: base del catálogo y API de productos

### Prompts y requisitos

- Solicitud inicial: construir una tienda responsive para Dulce Antojo Café & Desserts con App Router, TypeScript, Tailwind, catálogo, carrito persistente, formulario de pedidos y preparación de pedidos para WhatsApp. Se indicó mantener los precios centralizados y no publicarlos como definitivos antes de confirmarlos.
- Solicitud de arquitectura: definir estructura, separación entre Server y Client Components, API de productos, persistencia del carrito y tratamiento de precios antes de modificar archivos.
- Aprobación y ajustes: incorporar `loading.tsx` y `error.tsx`, mantener `README.md`, `.env.example` y este registro desde el inicio; usar el WhatsApp +503 7528-1903; no afirmar que un pedido se guarda o confirma en el servidor; implementar por fases.
- Alcance aprobado para esta iteración: tipos, catálogo inicial con precios pendientes, `GET /api/products`, estados de carga/error y documentación. El carrito y las demás funcionalidades quedan para una fase posterior.

### Decisiones técnicas

- Mantener Next.js 16.4.6, React, TypeScript, Tailwind y la configuración existente sin cambios.
- Definir las categorías y el tipo discriminado de precios en `src/types/product.ts`; un precio pendiente tiene `amount: null`, mientras que un precio confirmado se expresa en centavos de USD.
- Centralizar los productos en `src/data/products.ts`; las imágenes quedan como `null` hasta que existan recursos aprobados.
- Implementar `GET /api/products` con filtros opcionales `category` y `search`, normalización de acentos y error `400` con formato JSON estable ante una categoría no válida.
- Mantener `loading.tsx` como Server Component y `error.tsx` como Client Component, requerido por la convención de límites de error de Next.js.
- Documentar el número de WhatsApp en `.env.example`; es un dato público de configuración, no un secreto.
- No generar ni enviar totales por WhatsApp mientras los precios no estén confirmados.

### Errores encontrados y soluciones

- La primera ruta asumida para la documentación de convenciones de archivos no existía en el paquete instalado. Se localizó la documentación en `node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/` y se verificó la firma actual de `error.tsx`, que usa la prop `retry`.

### Validaciones realizadas

- `npm run lint`: correcto.
- `npm run build`: correcto; Next.js compiló, completó TypeScript y generó `/api/products`.
- Prueba HTTP contra el servidor de producción: catálogo de seis productos y precios pendientes, filtro por categoría, búsqueda sin sensibilidad a acentos y error `400` ante categoría inválida; todo correcto.
- `git diff --check`: correcto.
