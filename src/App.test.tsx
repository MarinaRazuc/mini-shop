
import { describe, expect, it } from 'vitest';
import { screen, within } from '@testing-library/react';
import { renderWithProviders } from './test/renderWithProviders';
import App from './App';

describe('Mini Shop', () => {
  it('adds a catalog product to the shopping cart', async () => {
    const { user } = renderWithProviders(<App />);

    const addButton = await screen.findByRole('button', {
      name: 'Agregar Teclado mecánico al carrito',
    });

    await user.click(addButton);

    const cart = screen.getByRole('region', {
      name: 'Mi carrito',
    });

    expect(
      within(cart).getByRole('heading', {
        name: 'Teclado mecánico',
      }),
    ).toBeInTheDocument();

    expect(
      within(cart).getByText('Total: 49,99 €'),
    ).toBeInTheDocument();

    expect(
      screen.getByText('Carrito: 1'),
    ).toBeInTheDocument();
  });

  it('updates the header when a favorite is toggled', async () => {
    const { user } = renderWithProviders(<App />);

    const favorite = await screen.findByRole('button', {
      name: 'Favorito: Mochila urbana',
    });

    await user.click(favorite);

    expect(
      screen.getByText('Favoritos: 1'),
    ).toBeInTheDocument();

    await user.click(favorite);

    expect(
      screen.getByText('Favoritos: 0'),
    ).toBeInTheDocument();
  });

  it('combines products and quantities in the cart total', async () => {
    const { user } = renderWithProviders(<App />);

    const keyboard = await screen.findByRole('button', {
      name: 'Agregar Teclado mecánico al carrito',
    });

    const mug = screen.getByRole('button', {
      name: 'Agregar Taza de cerámica al carrito',
    });

    await user.click(keyboard);
    await user.click(keyboard);
    await user.click(mug);

    const cart = screen.getByRole('region', {
      name: 'Mi carrito',
    });

    expect(
      within(cart).getByText('Total: 109,97 €'),
    ).toBeInTheDocument();

    expect(
      screen.getByText('Carrito: 3'),
    ).toBeInTheDocument();
  });
});
