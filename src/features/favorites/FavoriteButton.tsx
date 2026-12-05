
interface FavoriteButtonProps {
  productName: string;
  isFavorite: boolean;
  onToggle: () => void;
}

export function FavoriteButton({
  productName,
  isFavorite,
  onToggle,
}: FavoriteButtonProps) {
  return (
    <button
      type="button"
      className="favorite-button"
      aria-label={`Favorito: ${productName}`}
      aria-pressed={isFavorite}
      onClick={onToggle}
    >
      <span aria-hidden="true">
        {isFavorite ? '♥' : '♡'}
      </span>
    </button>
  );
}
