import Image from 'next/image';
import Link from 'next/link';
import { products } from '@/lib/products';
import ProductCard from '@/components/product-card';
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { Headset, Shield, Truck } from 'lucide-react';

const features = [
  {
    title: 'Frete grátis',
    description: 'Em pedidos acima de R$ 199',
    icon: Truck,
  },
  {
    title: 'Pagamento seguro',
    description: 'Pix, Cartão ou Boleto',
    icon: Shield,
  },
  {
    title: 'Suporte ágil',
    description: 'Atendimento em horário comercial',
    icon: Headset,
  },
];

export default function Page() {
  const featured = products.slice(0, 3);
  return (
    <section className='space-y-8'>
      <div className='container mx-auto'>
        <div className='grid items-center gap-6 md:grid-cols-2'>
          <div className='space-y-3'>
            <Badge variant='secondary'>Lançamento</Badge>
            <h1 className='text-3xl font-bold leading-tight md:text-4xl'>
              Coleção dev 2025
              <br />
              estilo e performance
            </h1>
            <p className='text-muted-foreground'>
              Peças essenciais para quem vive código: conforto, minimalismo e
              qualidade.
            </p>
            <div className='flex gap-3 pt-1'>
              <Link
                href='/catalog'
                className={buttonVariants({ variant: 'confirm' })}
              >
                Comprar agora
              </Link>
              <Link
                href='/catalog'
                className={buttonVariants({ variant: 'default' })}
              >
                Ver novidades
              </Link>
            </div>
          </div>
          <div className='justify-self-end'>
            <Image
              src='/placeholder.svg'
              alt='Imagem destaque'
              width={520}
              height={360}
              className='rounded-2xl border border-white/10'
            />
          </div>
        </div>
      </div>

      <div className='grid gap-3 sm:grid-cols-3'>
        {features.map(feature => (
          <Card
            key={feature.title}
            className='select-none transition duration-300 hover:bg-blue-200'
          >
            <CardContent>
              <feature.icon />
              <div className='font-medium'>{feature.title}</div>
              <div className='text-muted-foreground'>{feature.description}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className='flex items-end justify-between'>
        <h2 className='text-xl font-semibold'>Destaques</h2>
        <Link
          href='/catalog'
          className={buttonVariants({ variant: 'default' })}
        >
          Ver tudo
        </Link>
      </div>
      <ul className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
        {featured.map(product => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
}
