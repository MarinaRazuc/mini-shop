
# Mini Shop

Mini tienda online desarrollada con React 18 y TypeScript.
Proyecto de ejemplo orientado a buenas prácticas de desarrollo,
arquitectura frontend, accesibilidad y testing.

## Funcionalidades

- Catálogo de productos con API simulada.
- Búsqueda por nombre y filtrado por categoría.
- Gestión de productos favoritos.
- Carrito de compras con cantidades y cálculo del total.
- Estados de carga, error y reintento.

## Tecnologías

- React 18
- TypeScript
- Vite
- Redux Toolkit
- Mock Service Worker (MSW)
- Vitest
- React Testing Library
- CSS

## Requisitos

- Node.js 22 o superior.
- npm.

## Instalación

    npm ci

## Desarrollo

    npm run dev

Abrir la URL indicada por Vite en la terminal.

No es necesario configurar un backend ni variables de entorno.

## Tests

Ejecutar todos los tests:

    npm run test

Ejecutar tests en modo interactivo:

    npm run test:watch

Generar un informe de cobertura:

    npm run test:coverage

## Calidad de código

    npm run lint
    npm run build

## Arquitectura

El proyecto está organizado por funcionalidades:

- `app`: configuración de Redux y hooks tipados.
- `features/products`: catálogo, acceso a datos y filtros.
- `features/cart`: carrito y cálculo de totales.
- `features/favorites`: gestión de favoritos.
- `shared`: utilidades reutilizables.
- `mocks`: simulación de la API con MSW.
- `test`: configuración y utilidades de testing.

La lógica de negocio está separada de los componentes
de presentación. Los importes monetarios se almacenan
en céntimos para evitar errores de precisión decimal.

El carrito y los favoritos se mantienen en memoria.
No se incluyen autenticación, pagos ni persistencia.
