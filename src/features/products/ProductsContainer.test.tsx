
import { describe, expect, it } from 'vitest';
import { screen, within } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { server } from '../../mocks/server';
import { products } from '../../mocks/products';
import { renderWithProviders } from '../../test/renderWithProviders';
import { ProductsContainer } from './ProductsContainer';

describe('ProductsContainer', () => {
  it('shows a loading state before rendering products', async () => {
    renderWithProviders(<ProductsContainer />);

    expect(screen.getByRole('status'))
      .toHaveTextContent('Cargando productos');

    expect(
      await screen.findByRole('heading', {
        name: 'Auriculares inalámbricos',
      }),
    ).toBeInTheDocument();

    expect(
      screen.queryByRole('status'),
    ).not.toBeInTheDocument();
  });

  it('renders all available products', async () => {
    renderWithProviders(<ProductsContainer />);

    const cards = await screen.findAllByRole('article');

    expect(cards).toHaveLength(products.length);

    expect(
      screen.getByRole('heading', {
        name: 'Teclado mecánico',
      }),
    ).toBeInTheDocument();
  });

  it('filters products through the search input', async () => {
    const { user } = renderWithProviders(
      <ProductsContainer />,
    );

    const search = await screen.findByRole('searchbox', {
      name: 'Buscar productos',
    });

    await user.type(search, 'mochila');

    expect(screen.getAllByRole('article')).toHaveLength(1);

    expect(
      screen.getByRole('heading', {
        name: 'Mochila urbana',
      }),
    ).toBeInTheDocument();
  });

  it('filters products by selected category', async () => {
    const { user } = renderWithProviders(
      <ProductsContainer />,
    );

    const category = await screen.findByRole('combobox', {
      name: 'Categoría',
    });

    await user.selectOptions(category, 'Hogar');

    expect(screen.getAllByRole('article')).toHaveLength(2);

    expect(
      screen.getByRole('heading', {
        name: 'Taza de cerámica',
      }),
    ).toBeInTheDocument();

    expect(
      screen.queryByRole('heading', {
        name: 'Teclado mecánico',
      }),
    ).not.toBeInTheDocument();
  });

  it('combines text search and category filters', async () => {
    const { user } = renderWithProviders(
      <ProductsContainer />,
    );

    const search = await screen.findByRole('searchbox', {
      name: 'Buscar productos',
    });

    await user.type(search, 'taza');

    await user.selectOptions(
      screen.getByRole('combobox', {
        name: 'Categoría',
      }),
      'Accesorios',
    );

    expect(
      screen.getByText('No se encontraron productos.'),
    ).toBeInTheDocument();
  });

  it('toggles a product favorite', async () => {
    const { user } = renderWithProviders(
      <ProductsContainer />,
    );

    const favorite = await screen.findByRole('button', {
      name: 'Favorito: Teclado mecánico',
    });

    expect(favorite).toHaveAttribute('aria-pressed', 'false');

    await user.click(favorite);

    expect(favorite).toHaveAttribute('aria-pressed', 'true');

    await user.click(favorite);

    expect(favorite).toHaveAttribute('aria-pressed', 'false');
  });

  it('shows an empty state when the API returns no products', async () => {
    server.use(
      http.get('*/api/products', () => {
        return HttpResponse.json([]);
      }),
    );

    renderWithProviders(<ProductsContainer />);

    expect(
      await screen.findByText('No se encontraron productos.'),
    ).toBeInTheDocument();
  });

  it('shows an accessible error when the API fails', async () => {
    server.use(
      http.get('*/api/products', () => {
        return HttpResponse.json(
          { message: 'Internal server error' },
          { status: 500 },
        );
      }),
    );

    renderWithProviders(<ProductsContainer />);

    expect(await screen.findByRole('alert'))
      .toHaveTextContent('Error al obtener los productos (500)');

    expect(
      screen.getByRole('button', { name: 'Reintentar' }),
    ).toBeInTheDocument();

    expect(
      screen.queryByRole('article'),
    ).not.toBeInTheDocument();
  });

  it('recovers after retrying a failed request', async () => {
    server.use(
      http.get(
        '*/api/products',
        () => {
          return HttpResponse.json(
            { message: 'Service unavailable' },
            { status: 503 },
          );
        },
        { once: true },
      ),
    );

    const { user } = renderWithProviders(
      <ProductsContainer />,
    );

    expect(
      await screen.findByRole('alert'),
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole('button', { name: 'Reintentar' }),
    );

    const catalog = screen.getByRole('region', {
      name: 'Productos',
    });

    expect(
      await within(catalog).findByRole('heading', {
        name: 'Teclado mecánico',
      }),
    ).toBeInTheDocument();

    expect(
      screen.queryByRole('alert'),
    ).not.toBeInTheDocument();
  });
});

it('shows only favorite products when the filter is enabled', async () => {
  const { user } = renderWithProviders(
    <ProductsContainer />,
  );

  const favorite = await screen.findByRole('button', {
    name: 'Favorito: Teclado mecánico',
  });

  await user.click(favorite);

  await user.click(
    screen.getByRole('checkbox', {
      name: 'Solo favoritos',
    }),
  );

  expect(screen.getAllByRole('article')).toHaveLength(1);

  expect(
    screen.getByRole('heading', {
      name: 'Teclado mecánico',
    }),
  ).toBeInTheDocument();

  expect(
    screen.queryByRole('heading', {
      name: 'Mochila urbana',
    }),
  ).not.toBeInTheDocument();
});

it('shows an empty state when filtering without favorites', async () => {
  const { user } = renderWithProviders(
    <ProductsContainer />,
  );

  const checkbox = await screen.findByRole('checkbox', {
    name: 'Solo favoritos',
  });

  await user.click(checkbox);

  expect(
    screen.getByText('No se encontraron productos.'),
  ).toBeInTheDocument();

  expect(
    screen.queryByRole('article'),
  ).not.toBeInTheDocument();
});

it('removes a product from the filtered list when unfavorited', async () => {
  const { user } = renderWithProviders(
    <ProductsContainer />,
  );

  const favorite = await screen.findByRole('button', {
    name: 'Favorito: Teclado mecánico',
  });

  await user.click(favorite);

  await user.click(
    screen.getByRole('checkbox', {
      name: 'Solo favoritos',
    }),
  );

  await user.click(
    screen.getByRole('button', {
      name: 'Favorito: Teclado mecánico',
    }),
  );

  expect(
    screen.queryByRole('article'),
  ).not.toBeInTheDocument();

  expect(
    screen.getByText('No se encontraron productos.'),
  ).toBeInTheDocument();
});

it('restores the catalog when the favorites filter is disabled', async () => {
  const { user } = renderWithProviders(
    <ProductsContainer />,
  );

  const checkbox = await screen.findByRole('checkbox', {
    name: 'Solo favoritos',
  });

  await user.click(checkbox);

  expect(checkbox).toBeChecked();

  expect(
    screen.queryByRole('article'),
  ).not.toBeInTheDocument();

  await user.click(checkbox);

  expect(checkbox).not.toBeChecked();

  expect(screen.getAllByRole('article'))
    .toHaveLength(products.length);
});
