import Image from 'next/image';
import { getProduct } from '@/lib/products';
import { cn } from '@/lib/utils';

type ProductThumbProps = {
  id: string;
  name: string;
  className?: string;
};

export default function ProductThumb({
  id,
  name,
  className,
}: ProductThumbProps) {
  const src = getProduct(id)?.image ?? '/placeholder.svg';
  return (
    <div
      className={cn(
        'bg-muted relative size-20 shrink-0 overflow-hidden rounded-xl border',
        className,
      )}
    >
      <Image src={src} alt={name} fill sizes='176px' className='object-cover' />
    </div>
  );
}
