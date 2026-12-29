import { useState, useEffect, useMemo, useCallback } from 'react';
import { fetchNannies } from '@/services/nanniesService';
import { filterAndSortNannies } from '@/utils/filterNannies';

const PAGE_SIZE = 3;

export const useNanniesCatalog = ({
  favoritesOnly = false,
  favoriteIds = [],
  errorMessage = 'Failed to load nannies. Please try again later.',
} = {}) => {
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
          setError(errorMessage);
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
  }, [errorMessage]);

  const sourceNannies = useMemo(
    () =>
      favoritesOnly
        ? nannies.filter((nanny) => favoriteIds.includes(nanny.id))
        : nannies,
    [nannies, favoritesOnly, favoriteIds]
  );

  const filteredNannies = useMemo(
    () => filterAndSortNannies(sourceNannies, filter),
    [sourceNannies, filter]
  );

  const visibleNannies = useMemo(
    () => filteredNannies.slice(0, visibleCount),
    [filteredNannies, visibleCount]
  );

  const hasMore = visibleCount < filteredNannies.length;

  const handleFilterChange = useCallback((nextFilter) => {
    setFilter(nextFilter);
    setVisibleCount(PAGE_SIZE);
  }, []);

  const handleResetFilter = useCallback(() => {
    handleFilterChange('all');
  }, [handleFilterChange]);

  const handleLoadMore = useCallback(() => {
    setVisibleCount((prev) => prev + PAGE_SIZE);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedNanny(null);
  }, []);

  return {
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
  };
};
