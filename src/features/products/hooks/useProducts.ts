import { useEffect, useState } from 'react';
import { fetchProducts } from '../services/productsApi';
import type { Product } from '../products.types';

type ProductsState =
  | { status: 'loading' }
  | { status: 'success'; products: Product[] }
  | { status: 'error'; message: string };

export function useProducts(category = '') {
  const [state, setState] = useState<ProductsState>({
    status: 'loading',
  });

  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    setState({ status: 'loading' });

    fetchProducts(controller.signal)
      .then((products) => {
        if (!controller.signal.aborted) {
          setState({ status: 'success', products });
        }
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) {
          return;
        }

        setState({
          status: 'error',
          message:
            error instanceof Error
              ? error.message
              : 'Ocurrió un error inesperado',
        });
      });

    return () => controller.abort();
  }, [attempt]);

  useEffect(() => {
    if (!category) {
      return;
    }

    fetchProducts(undefined, category).then((products) => {
      setState({ status: 'success', products });
    });
  }, [category]);

  function retry(): void {
    setState({ status: 'loading' });
    setAttempt((previous) => previous + 1);
  }

  return { state, retry };
}