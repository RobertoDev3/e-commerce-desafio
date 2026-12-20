'use client';

import { useRouter } from 'next/navigation';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { sortOptions, type SortOption } from '@/lib/catalog';

type CatalogSortProps = {
  value: SortOption;
  category: string | null;
};

export default function CatalogSort({ value, category }: CatalogSortProps) {
  const router = useRouter();

  const handleChange = (next: string) => {
    const params = new URLSearchParams();
    if (category) params.set('categoria', category);
    if (next !== 'relevancia') params.set('ordem', next);
    const query = params.toString();
    router.replace(query ? `/catalog?${query}` : '/catalog', {
      scroll: false,
    });
  };

  return (
    <div className='flex items-center gap-2'>
      <Label htmlFor='catalog-sort' className='text-muted-foreground shrink-0'>
        Ordenar por
      </Label>
      <Select value={value} onValueChange={handleChange}>
        <SelectTrigger id='catalog-sort' className='bg-background min-w-52'>
          <SelectValue placeholder='Selecione uma opção' />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Ordenar por</SelectLabel>
            {sortOptions.map(option => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}
