export const sortOptions = [
  { value: 'relevancia', label: 'Relevância' },
  { value: 'menor-preco', label: 'Preço: menor → maior' },
  { value: 'maior-preco', label: 'Preço: maior → menor' },
] as const;

export type SortOption = (typeof sortOptions)[number]['value'];

export function isSortOption(value: unknown): value is SortOption {
  return sortOptions.some(option => option.value === value);
}
