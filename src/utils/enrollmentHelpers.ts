export function resolveSelectedKeyAfterFilter<T>(
  filteredItems: T[],
  getKey: (item: T) => string,
  currentKey: string
): string {
  if (filteredItems.length === 0) return '';
  if (currentKey && filteredItems.some((item) => getKey(item) === currentKey)) {
    return currentKey;
  }
  return getKey(filteredItems[0]);
}
