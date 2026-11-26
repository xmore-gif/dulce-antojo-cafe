# Dulce Antojo Café & Desserts

Tienda digital para consultar postres, pasteles y bebidas de Dulce Antojo Café & Desserts en El Salvador.

## Requisitos

- Node.js compatible con Next.js 16
- npm

## Desarrollo local

```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Scripts disponibles

- `npm run dev`: inicia el servidor local.
- `npm run lint`: ejecuta ESLint.
- `npm run build`: valida y compila la aplicación.
- `npm run start`: sirve la compilación de producción.

## Catálogo y precios

El catálogo inicial se define en `src/data/products.ts`. Los precios están pendientes de confirmación y no deben tratarse como importes definitivos. No se deben calcular ni enviar totales por WhatsApp mientras falte confirmar algún precio.

El catálogo se expone mediante `GET /api/products`. Acepta los parámetros opcionales `category` y `search`.

## Pedidos y WhatsApp

Los pedidos se prepararán para que la persona compradora los envíe al WhatsApp del negocio: **+503 7528-1903**. La aplicación no confirmará que un pedido haya sido almacenado o aceptado por un servidor.

El número se documenta como `NEXT_PUBLIC_WHATSAPP_NUMBER` en `.env.example`; las variables `NEXT_PUBLIC_` son visibles en el navegador y no deben contener secretos.

## Estado del desarrollo

La implementación se está realizando por fases. La primera fase establece los tipos, el catálogo inicial, el endpoint de productos y la documentación; carrito, formulario y flujo de WhatsApp vendrán después de validar esta base.

El registro de prompts, iteraciones, decisiones y validaciones está en `VIBE_CODING.md`.
