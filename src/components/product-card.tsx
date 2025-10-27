import Image from 'next/image';
import { Product } from '@/lib/products';
import AddButton from '@/components/add-button';
import { Card, CardContent, CardFooter } from './ui/card';
import { formatPrice } from '@/lib/utils';

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Card className='gap-4 pt-0'>
      <Image
        src='/placeholder.svg'
        alt=''
        width={512}
        height={384}
        className='rounded-t-lg object-cover'
      />
      <CardContent className='truncate font-semibold'>
        {product.name}
      </CardContent>
      <CardFooter className='flex items-center justify-between'>
        <div>{formatPrice(product.price)}</div>
        <AddButton product={product} />
      </CardFooter>
    </Card>
  );
}
