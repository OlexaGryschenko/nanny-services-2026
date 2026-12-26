import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { fetchNannies } from '@/services/nanniesService';
import { filterAndSortNannies } from '@/utils/filterNannies';
import { Filters } from '@/components/Domain/Filters/Filters';
import { NannyCard } from '@/components/Domain/NannyCard/NannyCard';
import { AppointmentModal } from '@/components/Domain/AppointmentModal/AppointmentModal';
import css from './CatalogPage.module.css';

const PAGE_SIZE = 3;

export const FavoritesPage = () => {
  const { favoriteIds, toggleFavorite } = useAuth();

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
          setError('Failed to load favorites. Please try again later.');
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

  const favoriteNannies = useMemo(
    () => nannies.filter((nanny) => favoriteIds.includes(nanny.id)),
    [nannies, favoriteIds]
  );

  const filteredNannies = useMemo(
    () => filterAndSortNannies(favoriteNannies, filter),
    [favoriteNannies, filter]
  );

  const visibleNannies = filteredNannies.slice(0, visibleCount);
  const hasMore = visibleCount < filteredNannies.length;

  const handleFilterChange = (nextFilter) => {
    setFilter(nextFilter);
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <section className={css.page}>
      <div className={css.container}>
        <div className={css.filtersRow}>
          <Filters value={filter} onChange={handleFilterChange} />
        </div>

        {isLoading && <div className={css.stateBox}>Loading favorites...</div>}

        {!isLoading && error && <div className={css.stateBox}>{error}</div>}

        {!isLoading && !error && favoriteNannies.length === 0 && (
          <div className={css.stateBox}>
            <p>You don&apos;t have any favorite nannies yet.</p>
            <Link to="/nannies" className={css.resetBtn}>
              Browse nannies
            </Link>
          </div>
        )}

        {!isLoading &&
          !error &&
          favoriteNannies.length > 0 &&
          filteredNannies.length === 0 && (
            <div className={css.stateBox}>
              <p>No favorite nannies match the selected filter.</p>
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
                    isFavorite
                    onToggleFavorite={toggleFavorite}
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
                  onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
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