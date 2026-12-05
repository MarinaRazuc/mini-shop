
const currencyFormatter = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'EUR',
});

export function formatCurrency(amountInCents: number): string {
  return currencyFormatter.format(amountInCents / 100);
}
