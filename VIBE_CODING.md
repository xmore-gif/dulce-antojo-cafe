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

## Iteración 2: dirección visual editorial

### Prompts y requisitos

- Solicitud: conservar una estética minimalista, gourmet, editorial y elegante; definir una propuesta de portada y tarjetas antes de implementar.
- Aprobación de la propietaria: aprobar la composición asimétrica de portada, navegación discreta, tarjetas sin sombras pesadas, paleta marfil/beige/café/chocolate, serif para titulares, sans-serif para textos y experiencia responsive.
- Requisito de activos: no había fotografías propias en el proyecto; se mantienen espacios reservados en lugar de introducir imágenes genéricas no aprobadas.

### Decisiones técnicas

- Mantener páginas y componentes de presentación como Server Components; no introducir estado cliente para este alcance visual.
- Usar Cormorant Garamond y DM Sans con `next/font/google`, que Next.js autoalberga para evitar solicitudes de fuentes desde el navegador.
- Centralizar enlaces de WhatsApp en `src/lib/business.ts`; las consultas de producto incluyen el nombre solicitado, sin precios ni totales.
- Crear tarjetas reutilizables para portada y catálogo, mostrando explícitamente los precios pendientes y los espacios de fotografía pendientes.
- No crear todavía el carrito ni un flujo que confirme pedidos en el servidor.

### Errores encontrados y soluciones

- La primera compilación detectó que `new Date()` en el pie de página es un valor inestable durante el prerenderizado con Cache Components. Se quitó el año dinámico porque no es necesario para la identidad del pie de página.

### Validaciones realizadas

- `npm run lint`: correcto.
- `npm run build`: correcto; Next.js compiló, completó TypeScript y prerenderizó `/` y `/menu`.
- Revisión en navegador de portada y menú: navegación, jerarquía, tarjetas, etiquetas de precio pendiente y enlaces a WhatsApp visibles; sin desbordamiento horizontal en viewport de 390 px.
- Endpoint de producción: los seis productos siguen con precios pendientes y sin importes definitivos.
- `git diff --check`: correcto.

## Iteración 3: páginas Nosotros y Pedido

### Prompts y requisitos

- Solicitud: crear `/nosotros` y `/pedido` con la identidad visual vigente, reutilizar la estructura compartida y mantener los precios pendientes.
- Historia de marca: presentar a Dulce Antojo como marca salvadoreña de postres artesanales y café, sin añadir fechas, fundadores, anécdotas ni otros datos históricos no proporcionados.
- Pedido: explicar el proceso, entrega a domicilio o retiro, efectivo y transferencia; dejar indicado el espacio futuro de carrito y enlazar WhatsApp +503 7528-1903.
- Límite de alcance: no implementar todavía estado, persistencia o lógica de carrito, ni afirmar que el pedido se guarda o confirma en servidor.

### Decisiones técnicas

- Implementar ambas rutas como Server Components, reutilizando el layout, header, footer, tokens de diseño y helper de WhatsApp existentes.
- En `/nosotros`, usar copy de esencia/filosofía en lugar de una cronología inventada y conservar espacios accesibles para fotografías propias.
- En `/pedido`, no duplicar el catálogo: guiar a `/menu`; comunicar que disponibilidad, costo de entrega y datos de transferencia se coordinan por WhatsApp.
- Mostrar el número de negocio desde la configuración compartida y mantener el enlace a WhatsApp sin totales.

### Errores encontrados y soluciones

- Una primera apertura automatizada de `/nosotros` falló transitoriamente; al reintentar, la ruta respondió correctamente y el contenido se verificó en el navegador.

### Validaciones realizadas

- `npm run lint`: correcto.
- `npm run build`: correcto; Next.js compiló, completó TypeScript y prerenderizó `/nosotros` y `/pedido`.
- Prueba HTTP de producción: ambas rutas responden `200`.
- Revisión móvil en viewport de 390 px: ambas páginas se muestran sin desbordamiento horizontal; se verificaron los dos espacios de fotografía propia de `/nosotros` y el enlace con el número correcto en `/pedido`.
- Endpoint de productos: seis productos y todos los precios siguen pendientes.
- `git diff --check`: correcto.

## Iteración 4: carrito persistente y pedido por WhatsApp

### Prompts y requisitos

- Solicitud: habilitar la acción para agregar productos desde el menú y administrar un carrito compartido entre rutas.
- El carrito debía permitir aumentar y disminuir cantidades, eliminar productos y vaciar la selección; conservarla tras recargar; y mostrar el conteo en el acceso al pedido.
- En `/pedido`, incluir el estado vacío, controles de entrega y pago, dirección o punto de retiro, y preparar un mensaje para WhatsApp con productos y cantidades.
- Restricciones: mantener los precios pendientes; no calcular ni mostrar importes, subtotales o totales; no cambiar el estado de precio de los productos; no implementar pagos, inventario, almacenamiento de órdenes ni confirmación automática.

### Decisiones técnicas

- Guardar únicamente `productId` y `quantity` en `localStorage`, con clave/versionado `dulce-antojo-cart-v1`; resolver nombres e imágenes desde el catálogo existente para no duplicar datos.
- Compartir el estado con Context API conectado a un store externo y `useSyncExternalStore`. El snapshot del servidor y el inicial del cliente son iguales; la lectura de `localStorage` se realiza tras montar, evitando discrepancias de hidratación.
- Validar los datos recuperados, combinar entradas repetidas y reportar errores de almacenamiento en la interfaz y consola. El carrito sigue disponible durante la sesión si el navegador no permite persistirlo.
- Mantener menú y página de pedido como Server Components donde corresponde; los botones, el indicador y la vista interactiva del carrito son Client Components.
- Generar el enlace con el helper de WhatsApp existente y bloquearlo hasta completar modalidad, método de pago y ubicación. El mensaje solicita confirmar disponibilidad y precio, sin incluir importes.

### Errores encontrados y soluciones

- La primera versión de la integración no cumplía la regla de lint para actualizaciones de estado dentro de efectos y tenía tipos insuficientes para datos recuperados. Se sustituyó por un store validado, `useSyncExternalStore` y tipos explícitos; lint y build quedaron limpios.
- Durante la validación automatizada, dos selectores de prueba coincidían con varios botones/enlaces; se acotaron al producto o a la navegación principal. No requirió cambios de producto.

### Validaciones realizadas

- `npm run lint`: correcto.
- `npm run build`: correcto.
- `git diff --check`: correcto.
- Prueba en navegador: agregar el mismo producto dos veces incrementa su cantidad; el indicador refleja las unidades; incrementar, disminuir y eliminar funcionan; vaciar deja el carrito vacío.
- Persistencia: cantidad e ítems se mantienen tras recargar; el carrito vacío también permanece tras recargar.
- WhatsApp: el enlace usa el número `50375281903` y su mensaje contiene productos/cantidades, entrega a domicilio, transferencia, dirección y solicitud de confirmar precio/disponibilidad; no incluye importes.
- Precios: los productos mantienen `pending_confirmation`; la interfaz muestra “Precio por confirmar” y no presenta totales monetarios.
- Revisión móvil con viewport efectivo de 375 px en menú y pedido: sin desbordamiento horizontal y con la acción para agregar visible.

## Iteración 5: formulario y preparación detallada del pedido

### Prompts y requisitos

- Solicitud: completar `/pedido` con nombre, teléfono, modalidad, dirección condicional, referencia opcional, método de pago y observaciones opcionales.
- Validar los campos obligatorios y el formato telefónico; presentar errores junto a los controles y conservar los valores al cambiar la modalidad.
- Mostrar un resumen con productos/cantidades y datos ingresados antes de abrir WhatsApp.
- Preparar el mensaje con los datos del cliente, detalle, entrega, pago, observaciones y nota de precios pendientes.
- No borrar el carrito ni afirmar que el pedido se envió, guardó o confirmó automáticamente. Mantener el alcance sin pagos en línea, base de datos ni inventario.

### Decisiones técnicas

- Añadir `OrderForm` como Client Component dentro de la vista del carrito existente; `/pedido` y su catálogo continúan como Server Components, sin duplicar productos.
- Usar estado React para los datos personales del formulario y no persistirlos en `localStorage`; el carrito mantiene su persistencia independiente.
- Exigir entre 7 y 15 dígitos en el teléfono, admitiendo prefijo `+`, espacios, paréntesis, puntos y guiones. Esto admite números locales salvadoreños de ocho dígitos y formatos internacionales comunes.
- Mostrar dirección y referencia solo para entrega a domicilio. Cambiar a retiro oculta esos campos sin borrar sus valores; el resumen y el mensaje indican que no aplican al retiro.
- Validar de forma explícita antes de llamar a `window.open`. Si la pestaña es bloqueada, el formulario muestra un enlace de respaldo; el mensaje queda editable y el carrito no se vacía.
- El mensaje codifica los datos en el helper de WhatsApp existente. No contiene precios y solicita revisar/enviar manualmente; la aplicación no registra pedidos.

### Errores encontrados y soluciones

- El navegador automatizado no creó una pestaña externa al probar la apertura de WhatsApp. Se comprobó que el formulario inválido no llama a `window.open`, que el formulario válido sí lo invoca con el enlace empresarial y que queda disponible el enlace de respaldo. No se envió ningún mensaje.

### Validaciones realizadas

- `npm run lint`: correcto.
- `npm run build`: correcto; Next.js compiló, completó TypeScript y prerenderizó las rutas estáticas.
- `git diff --check`: correcto.
- Envío incompleto: muestra errores para nombre, teléfono, modalidad y pago; al elegir entrega sin dirección, muestra el error específico. El carrito permanece intacto.
- Teléfono: `123abc` se rechaza; `75281903` y `+503 7528-1903` se aceptan.
- Entrega: muestra dirección y referencia; la dirección es obligatoria y la referencia opcional. Al cambiar a retiro, los campos se ocultan y los valores vuelven a aparecer al regresar a entrega.
- Retiro y pagos: se probó retiro con efectivo y entrega a domicilio con transferencia; el resumen y cada mensaje reflejan la selección.
- Resumen/mensaje: se verificaron los productos y cantidades, datos de contacto, dirección/referencia, pago, observaciones y nota de precios pendientes. El enlace apunta a `50375281903`.
- Precios y carrito: siguen pendientes de confirmación, no aparecen importes/subtotales/totales y el carrito conserva sus tres unidades después de preparar el mensaje.
- Móvil: con viewport efectivo de 375 px, el formulario y resumen son visibles sin desbordamiento horizontal.

## Iteración 6: integración provisional de imágenes

### Prompts y requisitos

- Solicitud: integrar las seis imágenes JPG provisionales colocadas en `public/images/` sin inventar productos ni modificar nombres, categorías, descripciones o precios del catálogo.
- Asignar una imagen solo cuando represente adecuadamente el producto existente; conservar placeholders donde no exista correspondencia exacta.
- Usar `next/image`, mantener la dirección visual editorial responsive y dejar visible que las imágenes son provisionales.
- Documentar que las imágenes generadas con IA deben reemplazarse por fotografías reales.
- No modificar el carrito ni el formulario de pedido.

### Decisiones técnicas

- Conservar `pending_confirmation` sin importar ni calcular importes.
- Asignar las ilustraciones provisionales a Brownie clásico, Cheesecake de fresa, Pastel tres leches y Chocolate caliente.
- Mantener como placeholders sin asignar Pastel de chocolate y Café de la casa.
- Dejar sin asignar al catálogo las imágenes provisionales de torrejas y quesadilla, porque no corresponden a productos existentes.
- Mantener las tarjetas con `next/image`, `fill`, tamaños responsive y una etiqueta visible de “Imagen provisional”.

### Validaciones realizadas

- `npm run lint`: correcto.
- `npm run build`: correcto; Next.js compiló, completó TypeScript y prerenderizó `/menu`.
- `git diff --check`: correcto.
- Prueba de `/menu` en navegador: las cuatro imágenes asignadas se muestran con la etiqueta “Imagen provisional”; los dos productos sin correspondencia exacta muestran el placeholder aprobado.
- Revisión móvil con viewport efectivo de 375 px: una sola columna, sin desbordamiento horizontal y con acciones visibles.

## Iteración 7: actualización de precios confirmados

### Precios actualizados

- Postres: Brownie clásico y Cheesecake de fresa pasan a USD 4.99.
- Bebidas: Café de la casa y Chocolate caliente pasan a USD 2.99.
- Pasteles: Pastel tres leches y Pastel de chocolate continúan con precio pendiente de confirmación.

### Decisiones técnicas

- Actualizar los precios y estados únicamente en `src/data/products.ts`, expresados en centavos de USD.
- Mantener el discriminado de precios confirmados y pendientes del tipo `Product`.
- Compartir el formato visual unitario mediante `src/lib/pricing.ts`.
- Mostrar precios unitarios confirmados en tarjetas, carrito y resumen; conservar la indicación pendiente para pasteles.
- Incluir el precio unitario confirmado o la indicación pendiente en el mensaje preparado para WhatsApp.

### Validaciones realizadas

- `npm run lint`: correcto.
- `npm run build`: correcto.
- `git diff --check`: correcto.
- API: los cuatro productos de postres y bebidas están confirmados con 499 o 299 centavos; los dos pasteles siguen pendientes.
- Menú: los dos postres muestran `$4.99` y las dos bebidas muestran `$2.99`; los pasteles muestran “Precio por confirmar”.

## Iteración 8: auditoría final antes de publicación

### Alcance revisado

- Inicio, Menú, Nosotros y Pedido responden correctamente en escritorio y móvil.
- Las imágenes asignadas al catálogo cargaron mediante `next/image`.
- Los postres muestran USD 4.99, las bebidas USD 2.99 y los pasteles permanecen pendientes.
- Se probaron agregar, incrementar, disminuir, eliminar, vaciar y recargar el carrito.
- Se probó la validación incompleta y el mensaje completo preparado para WhatsApp.
- No se agregó almacenamiento de pedidos, pagos en línea ni cambios comerciales.

### Correcciones técnicas

- Marcar el atributo `data-scroll-behavior="smooth"` en el elemento raíz para satisfacer la detección de Next.js.
- Cargar de forma temprana la primera imagen de cada cuadrícula para evitar que sea tratada como lazy cuando es contenido principal.

### Validaciones realizadas

- Las cuatro rutas respondieron `200`.
- No hubo desbordamiento horizontal en las cuatro rutas con viewport de 375 px.
- La API devolvió los precios confirmados y los pasteles pendientes.
- El carrito persistió sus artículos y cantidades al recargar.
- El formulario mostró los errores requeridos ante datos incompletos.
- El mensaje válido incluyó cantidades, precios unitarios confirmados, entrega, pago y observaciones.

## Fase 9: preparación académica y despliegue

### Evidencia del repositorio y despliegue

- El repositorio público está disponible en `https://github.com/xmore-gif/dulce-antojo-cafe`.
- GitHub indica el historial de ocho commits en la rama `main`, con mensajes específicos para catálogo, páginas, carrito, formulario, precios e imágenes.
- El proyecto está publicado en `https://dulce-antojo-cafe.vercel.app`; la dirección también figura como página principal del repositorio en GitHub.
- Los cambios funcionales documentados se han integrado mediante commits y sincronizados desde GitHub hacia Vercel, según el flujo habitual de la plataforma.
- El despliegue produce una página accesible con la fotografía principal, el catálogo y las rutas principales.

### Auditoría académica

- Se verificó que no existen archivos reales `.env` entre los archivos rastreados; solo `.env.example` está versionado.
- `.gitignore` excluye `.env*`, permitiendo explícitamente `.env.example`.
- La única variable usada por el código es `NEXT_PUBLIC_WHATSAPP_NUMBER`; tiene fallback público en `src/lib/business.ts` y no contiene credenciales ni claves privadas.
- El README se amplió para describir objetivo, tecnologías reales, requisitos, instalación, variables, estructura, enlaces público y de producción, validación y flujo de pedido.
- Se añadió una fase cronológica de desarrollo basada en los archivos, commits y resultados registrados; no se presentaron decisiones o fechas que no tengan evidencia en el repositorio.

### Validaciones de preparación

- Las rutas principales `/`, `/menu`, `/nosotros` y `/pedido` se han compilado como rutas de Next.js.
- El catálogo contiene seis productos y mantiene los precios confirmados y pendientes según la fuente central.
- Las imágenes de catálogo y el HERO se verificaron mediante `next/image` en escritorio y móvil.
- La preparación final académica no modifica funcionalidades, productos, categorías, descripciones, precios ni flujo de pedidos.
