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

## Rutas

- `/`: portada y productos destacados.
- `/menu`: catálogo.
- `/nosotros`: esencia, filosofía y presentación de la marca.
- `/pedido`: carrito local, formulario de datos, resumen y preparación del mensaje para WhatsApp.

## Identidad visual

La interfaz usa marfil (`#F8F5F0`), beige (`#E9DED1`), café (`#76513D`) y chocolate (`#382E28`), con Cormorant Garamond para títulos y DM Sans para textos. Las imágenes de producto y la fotografía de portada están reservadas para fotografías propias aprobadas; no se usan imágenes genéricas como sustituto.

## Carrito y formulario de pedidos por WhatsApp

El carrito se comparte entre rutas y se persiste en el navegador mediante `localStorage`; solo guarda identificadores y cantidades, y obtiene los datos visibles del catálogo central. La aplicación no envía pedidos a un servidor ni confirma que hayan sido almacenados o aceptados.

En `/pedido`, el formulario solicita nombre, teléfono, modalidad de entrega o retiro y método de pago. La dirección solo se solicita para entrega a domicilio; la referencia y las observaciones son opcionales. Se muestran errores junto a los campos que requieren corrección y un resumen del pedido antes de continuar.

Los datos personales del formulario permanecen en el estado de la página y no se guardan en `localStorage`. El envío abre WhatsApp con el mensaje preparado solo después de validar los campos y pulsar el botón; la persona debe revisar y enviar el mensaje. El negocio confirmará los detalles por ese medio.

Los precios continúan pendientes de confirmación: no se muestran importes, subtotales ni totales. El resumen y el mensaje indican que el precio final se confirmará por WhatsApp.

El número se documenta como `NEXT_PUBLIC_WHATSAPP_NUMBER` en `.env.example`; las variables `NEXT_PUBLIC_` son visibles en el navegador y no deben contener secretos.

## Estado del desarrollo

La implementación se realiza por fases. Están disponibles el catálogo y su API, las páginas de inicio, menú y nosotros, y el carrito persistente con preparación de pedidos para WhatsApp. No se implementan pagos en línea, inventario, almacenamiento de órdenes ni confirmación automática.

El registro de prompts, iteraciones, decisiones y validaciones está en `VIBE_CODING.md`.
