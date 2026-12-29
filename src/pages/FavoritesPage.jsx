import { useAuth } from '@/hooks/useAuth';
import { NanniesCatalog } from '@/components/Domain/NanniesCatalog/NanniesCatalog';

export const FavoritesPage = () => {
  const { favoriteIds, toggleFavorite } = useAuth();

  return (
    <NanniesCatalog
      favoritesOnly
      favoriteIds={favoriteIds}
      onToggleFavorite={toggleFavorite}
      loadingMessage="Loading favorites..."
      errorMessage="Failed to load favorites. Please try again later."
      emptySourceTitle="You don't have any favorite nannies yet."
      emptySourceActionTo="/nannies"
      emptySourceActionLabel="Browse nannies"
      emptyFilterTitle="No favorite nannies match the selected filter."
    />
  );
};

export default FavoritesPage;