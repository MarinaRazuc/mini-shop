
import { formatCurrency } from '../../../shared/utils/formatCurrency';

interface CartSummaryProps {
  totalInCents: number;
  itemCount: number;
}

export function CartSummary({
  totalInCents,
  itemCount,
}: CartSummaryProps) {
  return (
    <div className="cart-summary" aria-live="polite">
      <p>Unidades: {itemCount}</p>

      <p className="cart-total">
        Total: {formatCurrency(totalInCents)}
      </p>
    </div>
  );
}
