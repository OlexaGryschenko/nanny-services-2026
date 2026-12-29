import { useCallback } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from '@/hooks/useAuth';
import { NanniesCatalog } from '@/components/Domain/NanniesCatalog/NanniesCatalog';

export  const NanniesPage = () => {
  const { user, favoriteIds, toggleFavorite } = useAuth();

  const handleToggleFavorite = useCallback(
    (nannyId) => {
      if (!user) {
        toast.error('Please log in to save nannies to your favorites.', {
          id: 'auth-favorite-error',
        });
        return;
      }
      toggleFavorite(nannyId);
    },
    [user, toggleFavorite]
  );

  return (
    <NanniesCatalog
      favoriteIds={favoriteIds}
      onToggleFavorite={handleToggleFavorite}
      loadingMessage="Loading nannies..."
      errorMessage="Failed to load nannies. Please try again later."
      emptyFilterTitle="No nannies match the selected filter."
    />
  );
};

export default NanniesPage;