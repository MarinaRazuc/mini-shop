import { delay, http, HttpResponse } from 'msw';
import { products } from './products';

export const handlers = [
  http.get('*/api/products', async ({ request }) => {
    const url = new URL(request.url);
    const category = url.searchParams.get('category');

    await delay(category === 'Electrónica' ? 800 : 200);

    const result = category
      ? products.filter((product) => product.category === category)
      : products;

    return HttpResponse.json(result);
  }),
];