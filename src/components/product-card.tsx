import Image from 'next/image';
import { categoryLabel, type Product } from '@/lib/products';
import AddButton from '@/components/add-button';
import { formatPrice } from '@/lib/utils';

type ProductCardProps = {
  product: Product;
  priority?: boolean;
};

export default function ProductCard({ product, priority }: ProductCardProps) {
  return (
    <article className='bg-card text-card-foreground group relative flex h-full flex-col overflow-hidden rounded-2xl border shadow-sm transition-shadow duration-300 hover:shadow-lg hover:shadow-blue-900/10'>
      <div className='bg-muted relative aspect-square overflow-hidden'>
        <Image
          src={product.image}
          alt={product.name}
          fill
          priority={priority}
          sizes='(min-width: 1024px) 280px, (min-width: 640px) 45vw, 50vw'
          className='object-cover transition-transform duration-500 ease-out group-hover:scale-105'
        />
        <span className='text-foreground absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide shadow-sm backdrop-blur'>
          {categoryLabel[product.category]}
        </span>
        <div className='pointer-fine:translate-y-2 pointer-fine:opacity-0 pointer-fine:group-focus-within:translate-y-0 pointer-fine:group-focus-within:opacity-100 pointer-fine:group-hover:translate-y-0 pointer-fine:group-hover:opacity-100 absolute inset-x-3 bottom-3 transition duration-300'>
          <AddButton product={product} className='w-full shadow-lg' />
        </div>
      </div>
      <div className='flex flex-1 flex-col gap-1 p-4'>
        <h3 className='truncate font-semibold'>{product.name}</h3>
        <p className='text-muted-foreground line-clamp-2 text-sm'>
          {product.description}
        </p>
        <p className='mt-auto pt-2 text-lg font-bold tracking-tight'>
          {formatPrice(product.price)}
        </p>
      </div>
    </article>
  );
}
