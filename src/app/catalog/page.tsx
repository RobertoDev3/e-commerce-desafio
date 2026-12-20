import Link from 'next/link';
import type { Metadata } from 'next';
import {
  categories,
  categoryLabel,
  isCategory,
  products,
  type Product,
} from '@/lib/products';
import ProductCard from '@/components/product-card';
import CatalogSort from './catalog-sort';
import { isSortOption, type SortOption } from '@/lib/catalog';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Catálogo — blueStore',
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function sortProducts(list: Product[], sort: SortOption) {
  return [...list].sort((a, b) => {
    if (sort === 'menor-preco') return a.price - b.price;
    if (sort === 'maior-preco') return b.price - a.price;
    return Number(a.id.slice(1)) - Number(b.id.slice(1));
  });
}

function buildHref(category: string | null, sort: SortOption) {
  const params = new URLSearchParams();
  if (category) params.set('categoria', category);
  if (sort !== 'relevancia') params.set('ordem', sort);
  const query = params.toString();
  return query ? `/catalog?${query}` : '/catalog';
}

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const category = isCategory(params.categoria) ? params.categoria : null;
  const sort = isSortOption(params.ordem) ? params.ordem : 'relevancia';

  const filtered = category
    ? products.filter(product => product.category === category)
    : products;
  const list = sortProducts(filtered, sort);

  const filters = [
    { id: null, label: 'Todos', total: products.length },
    ...categories.map(item => ({
      id: item.id,
      label: item.label,
      total: products.filter(product => product.category === item.id).length,
    })),
  ];

  return (
    <section className='space-y-6'>
      <div className='flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between'>
        <div>
          <p className='text-sm font-semibold text-blue-700'>Catálogo</p>
          <h1 className='text-3xl font-bold tracking-tight'>
            {category ? categoryLabel[category] : 'Todos os produtos'}
          </h1>
          <p className='text-muted-foreground text-sm' aria-live='polite'>
            {list.length} {list.length === 1 ? 'produto' : 'produtos'}
          </p>
        </div>
        <CatalogSort value={sort} category={category} />
      </div>

      <nav aria-label='Filtrar por categoria' className='-mx-4 px-4'>
        <ul className='flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]'>
          {filters.map(filter => {
            const active = filter.id === category;
            return (
              <li key={filter.label} className='shrink-0'>
                <Link
                  href={buildHref(filter.id, sort)}
                  aria-current={active ? 'page' : undefined}
                  scroll={false}
                  className={cn(
                    'inline-flex h-9 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors',
                    active
                      ? 'border-blue-600 bg-blue-600 text-white'
                      : 'bg-background hover:border-blue-300 hover:bg-blue-50',
                  )}
                >
                  {filter.label}
                  <span
                    className={cn(
                      'text-xs',
                      active ? 'text-blue-100' : 'text-muted-foreground',
                    )}
                  >
                    {filter.total}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <ul className='grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4'>
        {list.map((product, index) => (
          <li key={product.id}>
            <ProductCard product={product} priority={index < 4} />
          </li>
        ))}
      </ul>
    </section>
  );
}
