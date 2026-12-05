
# Mini Shop

Mini tienda online desarrollada con React 18 y TypeScript,
orientada a buenas prácticas de arquitectura frontend,
accesibilidad, gestión de estado y testing.

## Funcionalidades

- Catálogo de productos con API simulada.
- Búsqueda por nombre y filtrado por categoría.
- Gestión de productos favoritos.
- Carrito con cantidades y cálculo del total.
- Estados de carga, error y reintento.
- Diseño responsive.

## Stack tecnológico

- React 18
- TypeScript (strict mode)
- Vite
- Redux Toolkit
- Mock Service Worker (MSW)
- Vitest
- React Testing Library
- ESLint
- CSS

## Instalación

Requiere Node.js 22 o superior.

    npm ci

## Desarrollo

    npm run dev

No requiere backend ni variables de entorno.

## Testing

    npm run test
    npm run test:watch
    npm run test:coverage

### Resultados

- 47 tests exitosos.
- 7 suites de tests exitosas.
- 97.91% de cobertura de líneas.
- 95.77% de cobertura de ramas.
- 100% de cobertura de funciones.

La cobertura se calcula sobre src/features.

## Calidad de código y compilación

    npm run lint
    npm run build
    npm run preview

## Arquitectura

El proyecto utiliza una arquitectura organizada por
funcionalidades, con separación entre componentes de
presentación, contenedores, estado global y lógica de negocio.

Los importes monetarios se almacenan en céntimos para
evitar errores de precisión decimal.

El carrito y los favoritos se mantienen en memoria.
No se incluyen autenticación, pagos ni persistencia.
