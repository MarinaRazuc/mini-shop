
import { delay, http, HttpResponse } from 'msw';
import { products } from './products';

export const handlers = [
  http.get('*/api/products', async () => {
    await delay(300);

    return HttpResponse.json(products);
  }),
];
