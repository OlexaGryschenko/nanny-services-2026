import { Link } from 'react-router-dom';
import { useNanniesCatalog } from '@/hooks/useNanniesCatalog';
import { EmptyState } from '@/components/Core/EmptyState/EmptyState';
import { Filters } from '@/components/Domain/Filters/Filters';
import { NannyCard } from '@/components/Domain/NannyCard/NannyCard';
import { AppointmentModal } from '@/components/Domain/AppointmentModal/AppointmentModal';
import css from './NanniesCatalog.module.css';

export const NanniesCatalog = ({
  favoriteIds,
  onToggleFavorite,
  favoritesOnly = false,
  loadingMessage = 'Loading nannies...',
  errorMessage = 'Failed to load nannies. Please try again later.',
  emptySourceTitle,
  emptySourceDescription,
  emptySourceActionTo,
  emptySourceActionLabel,
  emptyFilterTitle = 'No nannies match the selected filter.',
  emptyFilterDescription,
}) => {
  const {
    isLoading,
    error,
    filter,
    sourceNannies,
    filteredNannies,
    visibleNannies,
    hasMore,
    selectedNanny,
    setSelectedNanny,
    handleCloseModal,
    handleFilterChange,
    handleResetFilter,
    handleLoadMore,
  } = useNanniesCatalog({ favoritesOnly, favoriteIds, errorMessage });

  const hasEmptySource =
    !isLoading && !error && favoritesOnly && sourceNannies.length === 0;
  const hasEmptyFilter =
    !isLoading &&
    !error &&
    (!favoritesOnly || sourceNannies.length > 0) &&
    filteredNannies.length === 0;

  return (
    <section className={css.page}>
      <div className={css.container}>
        <div className={css.filtersRow}>
          <Filters value={filter} onChange={handleFilterChange} />
        </div>

        {isLoading && (
          <div className={css.statusBox} role="status">
            {loadingMessage}
          </div>
        )}

        {!isLoading && error && (
          <div className={css.statusBox} role="alert">
            {error}
          </div>
        )}

        {hasEmptySource && (
          <EmptyState
            title={emptySourceTitle}
            description={emptySourceDescription}
            action={
              emptySourceActionTo && emptySourceActionLabel ? (
                <Link to={emptySourceActionTo} className={css.actionBtn}>
                  {emptySourceActionLabel}
                </Link>
              ) : null
            }
          />
        )}

        {hasEmptyFilter && (
          <EmptyState
            title={emptyFilterTitle}
            description={emptyFilterDescription}
            action={
              <button
                type="button"
                className={css.actionBtn}
                onClick={handleResetFilter}
              >
                Show all
              </button>
            }
          />
        )}

        {!isLoading && !error && visibleNannies.length > 0 && (
          <>
            <ul className={css.list}>
              {visibleNannies.map((nanny) => (
                <li key={nanny.id}>
                  <NannyCard
                    nanny={nanny}
                    isFavorite={favoriteIds.includes(nanny.id)}
                    onToggleFavorite={onToggleFavorite}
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
        onClose={handleCloseModal}
        nanny={selectedNanny}
      />
    </section>
  );
};
