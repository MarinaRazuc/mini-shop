
import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';
import { createAppStore } from '../../app/store';
import { renderWithProviders } from '../../test/renderWithProviders';
import type { Product } from '../products/products.types';
import { addItem } from './cartSlice';
import { CartContainer } from './CartContainer';

const product: Product = {
  id: '1',
  name: 'Teclado mecánico',
  priceInCents: 4999,
  category: 'Electrónica',
};

function renderCartWithProduct() {
  const store = createAppStore();

  store.dispatch(addItem(product));

  return renderWithProviders(<CartContainer />, store);
}

describe('CartContainer', () => {
  it('shows an empty cart when there are no products', () => {
    renderWithProviders(<CartContainer />);

    expect(
      screen.getByText('El carrito está vacío.'),
    ).toBeInTheDocument();

    expect(
      screen.getByText('Total: 0,00 €'),
    ).toBeInTheDocument();
  });

  it('renders the product and its total', () => {
    renderCartWithProduct();

    expect(
      screen.getByRole('heading', {
        name: product.name,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByText('Unidades: 1'),
    ).toBeInTheDocument();

    expect(
      screen.getByText('Total: 49,99 €'),
    ).toBeInTheDocument();
  });

  it('updates the total when increasing the quantity', async () => {
    const { user } = renderCartWithProduct();

    await user.click(
      screen.getByRole('button', {
        name: `Aumentar cantidad de ${product.name}`,
      }),
    );

    expect(
      screen.getByText('Unidades: 2'),
    ).toBeInTheDocument();

    expect(
      screen.getByText('Total: 99,98 €'),
    ).toBeInTheDocument();
  });

  it('updates the total when decreasing the quantity', async () => {
    const { user } = renderCartWithProduct();

    await user.click(
      screen.getByRole('button', {
        name: `Aumentar cantidad de ${product.name}`,
      }),
    );

    await user.click(
      screen.getByRole('button', {
        name: `Reducir cantidad de ${product.name}`,
      }),
    );

    expect(
      screen.getByText('Unidades: 1'),
    ).toBeInTheDocument();

    expect(
      screen.getByText('Total: 49,99 €'),
    ).toBeInTheDocument();
  });

  it('prevents reducing the quantity below one', () => {
    renderCartWithProduct();

    expect(
      screen.getByRole('button', {
        name: `Reducir cantidad de ${product.name}`,
      }),
    ).toBeDisabled();
  });

  it('removes a product and displays an empty cart', async () => {
    const { user } = renderCartWithProduct();

    await user.click(
      screen.getByRole('button', {
        name: `Eliminar ${product.name} del carrito`,
      }),
    );

    expect(
      screen.getByText('El carrito está vacío.'),
    ).toBeInTheDocument();

    expect(
      screen.getByText('Total: 0,00 €'),
    ).toBeInTheDocument();
  });
});
