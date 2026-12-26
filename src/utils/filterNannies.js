export const FILTER_OPTIONS = [
  { value: 'a-z', label: 'A to Z' },
  { value: 'z-a', label: 'Z to A' },
  { value: 'less-10', label: 'Less than 10$' },
  { value: 'greater-10', label: 'Greater than 10$' },
  { value: 'popular', label: 'Popular' },
  { value: 'not-popular', label: 'Not popular' },
  { value: 'all', label: 'Show all' },
];

export const filterAndSortNannies = (nannies, filter) => {
  const list = [...nannies];

  switch (filter) {
    case 'a-z':
      return list.sort((a, b) => a.name.localeCompare(b.name));
    case 'z-a':
      return list.sort((a, b) => b.name.localeCompare(a.name));
    case 'less-10':
      return list.filter((n) => n.price_per_hour < 10);
    case 'greater-10':
      return list.filter((n) => n.price_per_hour >= 10);
    case 'popular':
      return list.sort(
        (a, b) => b.rating - a.rating || a.name.localeCompare(b.name)
      );
    case 'not-popular':
      return list.sort(
        (a, b) => a.rating - b.rating || a.name.localeCompare(b.name)
      );
    case 'all':
    default:
      return list;
  }
};
