'use client';
import { products } from '@/lib/products';
import ProductCard from '@/components/product-card';
import { useState } from 'react';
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

export default function CatalogPage() {
  const [sort, setSort] = useState<'popular' | 'asc' | 'desc'>('popular');
  const sorted = [...products].sort((a, b) => {
    if (sort === 'asc') return a.price - b.price;
    if (sort === 'desc') return b.price - a.price;
    return a.id.localeCompare(b.id);
  });

  return (
    <section className='space-y-6'>
      <div className='flex items-end justify-between'>
        <div>
          <h1 className='text-2xl font-semibold'>Catálogo</h1>
          <p className='text-muted-foreground text-sm'>Explore nosso acervo.</p>
        </div>
        <div className='flex items-center gap-2'>
          <Label className='label'>Ordenar</Label>
          <Select
            value={sort}
            onValueChange={value =>
              setSort(value as 'popular' | 'asc' | 'desc')
            }
          >
            <SelectTrigger>
              <SelectValue placeholder='Selecione uma opção' />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Ordernar por</SelectLabel>
                <SelectItem value='popular'>Populares</SelectItem>
                <SelectItem value='asc'>Preço: menor → maior</SelectItem>
                <SelectItem value='desc'>Preço: maior → menor</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </div>
      <ul className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
        {sorted.map(product => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
}
