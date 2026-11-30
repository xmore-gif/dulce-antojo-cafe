# Dulce Antojo Café & Desserts

Dulce Antojo es una tienda digital responsive para consultar postres, pasteles y bebidas en El Salvador.

## Objetivo

Presentar el catálogo, permitir elegir productos, conservar una selección mediante un carrito local y preparar un pedido mediante WhatsApp sin implementar pagos en línea, inventario o almacenamiento de órdenes en una base de datos.

## Funcionalidades implementadas

- Catálogo centralizado por productos y categorías.
- API interna `GET /api/products` con filtros opcionales.
- Páginas de inicio, menú, nosotros y pedido.
- Carrito persistente en `localStorage`.
- Incremento, disminución, eliminación y vaciado de productos.
- Formulario validado de datos de entrega o retiro y método de pago.
- Resumen del pedido y enlace de WhatsApp.
- Precios unitarios confirmados para postres y bebidas.
- Etiquetas pendientes para los pasteles sin precio confirmado.

## Tecnologías

- Next.js `16.4.6`
- React `19.3.0`
- React DOM `19.3.0`
- TypeScript `5.x`
- Tailwind CSS `4.3.3`
- ESLint `9.x`
- Next.js Font para Cormorant Garamond y DM Sans

## Requisitos previos

- Node.js `20.9` o superior
- npm
- Git

## Clonar el repositorio

```powershell
git clone https://github.com/xmore-gif/dulce-antojo-cafe.git
cd dulce-antojo-cafe
```

Repositorio: [github.com/xmore-gif/dulce-antojo-cafe](https://github.com/xmore-gif/dulce-antojo-cafe)

Producción: [dulce-antojo-cafe.vercel.app](https://dulce-antojo-cafe.vercel.app)

## Instalación

```powershell
npm install
```

## Configuración de variables de entorno

El proyecto utiliza una sola variable opcional:

```dotenv
NEXT_PUBLIC_WHATSAPP_NUMBER=50300000000
```

La variable debe contener de 8 a 15 dígitos, sin `+` ni espacios. Es pública y se usa para construir enlaces `wa.me`; no almacene secretos. El proyecto incluye el número público actual como fallback en `src/lib/business.ts`, por lo que no es obligatorio crear `.env.local` para ejecutar localmente.

```powershell
Copy-Item .env.example .env.local
```

Si se crea `.env.local`, cambie el valor placeholder por el número público autorizado del negocio.

## Desarrollo local

```powershell
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Scripts disponibles

- `npm run dev`: inicia el servidor local.
- `npm run lint`: ejecuta ESLint.
- `npm run build`: valida y compila la aplicación.
- `npm run start`: sirve la compilación de producción.

## Catálogo y precios

El catálogo inicial se define en `src/data/products.ts`. Los postres están confirmados en USD 4.99 y las bebidas en USD 2.99; los pasteles continúan pendientes de confirmación. No se deben calcular ni enviar totales por WhatsApp mientras falte confirmar algún precio.

El catálogo se expone mediante `GET /api/products`. Acepta los parámetros opcionales `category` y `search`.

## Compilación de producción

```powershell
npm run lint
npm run build
npm run start
```

La aplicación se compiló y verificó con Next.js 16.

## Rutas

- `/`: portada y productos destacados.
- `/menu`: catálogo.
- `/nosotros`: esencia, filosofía y presentación de la marca.
- `/pedido`: carrito local, formulario de datos, resumen y preparación del mensaje para WhatsApp.

## Identidad visual

La interfaz usa marfil (`#F8F5F0`), beige (`#E9DED1`), café (`#76513D`) y chocolate (`#382E28`), con Cormorant Garamond para títulos y DM Sans para textos. La fotografía principal y las imágenes del catálogo deben conservar una presentación editorial cálida y gourmet.

## Imágenes provisionales

Las imágenes actuales de `public/images/` incluyen recursos provisionales generados con IA y fotografía de portada. Deben reemplazarse por fotografías reales propias antes de considerar el catálogo listo para publicación. La sustitución no cambia nombres, categorías, descripciones ni precios.

## Estructura principal

```text
src/
  app/                   Páginas App Router y API
  components/
    cart/                Carrito, formulario y resumen
    layout/              Encabezado y pie
    menu/                Tarjetas y cuadrícula del catálogo
  data/                  Fuente central de productos
  lib/                   Carrito, WhatsApp y formato de precios
  types/                 Tipos de productos y carrito
public/
  images/                Fotografías e imágenes provisionales
```

## Carrito y formulario de pedidos por WhatsApp

El carrito se comparte entre rutas y se persiste en el navegador mediante `localStorage`; solo guarda identificadores y cantidades, y obtiene los datos visibles del catálogo central. La aplicación no envía pedidos a un servidor ni confirma que hayan sido almacenados o aceptados.

En `/pedido`, el formulario solicita nombre, teléfono, modalidad de entrega o retiro y método de pago. La dirección solo se solicita para entrega a domicilio; la referencia y las observaciones son opcionales. Se muestran errores junto a los campos que requieren corrección y un resumen del pedido antes de continuar.

Los datos personales del formulario permanecen en el estado de la página y no se guardan en `localStorage`. El envío abre WhatsApp con el mensaje preparado solo después de validar los campos y pulsar el botón; la persona debe revisar y enviar el mensaje. El negocio confirmará los detalles por ese medio.

Los precios confirmados son `USD 4.99` para todos los postres y `USD 2.99` para todas las bebidas. Los pasteles continúan pendientes de confirmación. Las tarjetas, el carrito, el resumen y el mensaje de WhatsApp muestran el precio unitario confirmado cuando corresponde y mantienen la indicación de confirmación para los pasteles. No se muestran subtotales ni totales mientras exista cualquier precio pendiente.

El número se documenta como `NEXT_PUBLIC_WHATSAPP_NUMBER` en `.env.example`; las variables `NEXT_PUBLIC_` son visibles en el navegador y no deben contener secretos.

## Estado del desarrollo

La implementación se realiza por fases. Están disponibles el catálogo y su API, las páginas de inicio, menú y nosotros, y el carrito persistente con preparación de pedidos para WhatsApp. No se implementan pagos en línea, inventario, almacenamiento de órdenes ni confirmación automática.

El registro de prompts, iteraciones, decisiones y validaciones está en `VIBE_CODING.md`.
