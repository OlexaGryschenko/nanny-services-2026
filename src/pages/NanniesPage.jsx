import { useState, useEffect, useMemo } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from '@/hooks/useAuth';
import { fetchNannies } from '@/services/nanniesService';
import { filterAndSortNannies } from '@/utils/filterNannies';
import { Filters } from '@/components/Domain/Filters/Filters';
import { NannyCard } from '@/components/Domain/NannyCard/NannyCard';
import { AppointmentModal } from '@/components/Domain/AppointmentModal/AppointmentModal';
import css from './CatalogPage.module.css';

const PAGE_SIZE = 3;

export const NanniesPage = () => {
  const { user, favoriteIds, toggleFavorite } = useAuth();

  const [nannies, setNannies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [selectedNanny, setSelectedNanny] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const loadNannies = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const data = await fetchNannies();
        if (isMounted) {
          setNannies(data);
        }
      } catch {
        if (isMounted) {
          setError('Failed to load nannies. Please try again later.');
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    loadNannies();
    return () => {
      isMounted = false;
    };
  }, []);

  const filteredNannies = useMemo(
    () => filterAndSortNannies(nannies, filter),
    [nannies, filter]
  );

  const visibleNannies = filteredNannies.slice(0, visibleCount);
  const hasMore = visibleCount < filteredNannies.length;

  const handleFilterChange = (nextFilter) => {
    setFilter(nextFilter);
    setVisibleCount(PAGE_SIZE);
  };

  const handleToggleFavorite = (nannyId) => {
    if (!user) {
      toast.error('Please log in to save nannies to your favorites.', 
        {
        id: 'auth-favorite-error',
      });
      return;
    }
    toggleFavorite(nannyId);
  };

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + PAGE_SIZE);
  };

  return (
    <section className={css.page}>
      <div className={css.container}>
        <div className={css.filtersRow}>
          <Filters value={filter} onChange={handleFilterChange} />
        </div>

        {isLoading && <div className={css.stateBox}>Loading nannies...</div>}

        {!isLoading && error && <div className={css.stateBox}>{error}</div>}

        {!isLoading && !error && filteredNannies.length === 0 && (
          <div className={css.stateBox}>
            <p>No nannies match the selected filter.</p>
            <button
              type="button"
              className={css.resetBtn}
              onClick={() => handleFilterChange('all')}
            >
              Show all
            </button>
          </div>
        )}

        {!isLoading && !error && visibleNannies.length > 0 && (
          <>
            <ul className={css.list}>
              {visibleNannies.map((nanny) => (
                <li key={nanny.id}>
                  <NannyCard
                    nanny={nanny}
                    isFavorite={favoriteIds.includes(nanny.id)}
                    onToggleFavorite={handleToggleFavorite}
                    onMakeAppointment={setSelectedNanny}
                  />
                </li>
              ))}
            </ul>

            {hasMore && (
              <div className={css.loadMoreWrapper}>
                <button
                  type="button"
                  className={css.loadMoreBtn}
                  onClick={handleLoadMore}
                >
                  Load more
                </button>
              </div>
            )}
          </>
        )}
      </div>

      <AppointmentModal
        isOpen={Boolean(selectedNanny)}
        onClose={() => setSelectedNanny(null)}
        nanny={selectedNanny}
      />
    </section>
  );
};