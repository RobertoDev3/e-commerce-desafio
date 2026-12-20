import Image from 'next/image';
import Link from 'next/link';
import { categories, getProduct, products } from '@/lib/products';
import ProductCard from '@/components/product-card';
import { buttonVariants } from '@/components/ui/button';
import { ArrowRight, Headset, ShieldCheck, Truck } from 'lucide-react';
import { cn } from '@/lib/utils';

const features = [
  {
    title: 'Frete grátis',
    description: 'Em pedidos acima de R$ 199',
    icon: Truck,
  },
  {
    title: 'Pagamento seguro',
    description: 'Pix, Cartão ou Boleto',
    icon: ShieldCheck,
  },
  {
    title: 'Suporte ágil',
    description: 'Atendimento em horário comercial',
    icon: Headset,
  },
];

const categoryCover: Record<string, string> = {
  vestuario: 'p4',
  acessorios: 'p2',
  perifericos: 'p10',
  papelaria: 'p18',
};

const featuredIds = ['p10', 'p17', 'p1', 'p5'];

export default function Page() {
  const featured = featuredIds
    .map(id => getProduct(id))
    .filter(product => product !== undefined);

  return (
    <div className='space-y-12 sm:space-y-16'>
      <section
        aria-labelledby='hero-title'
        className='relative isolate overflow-hidden rounded-3xl bg-slate-950 text-white'
      >
        <Image
          src='/products/hero.webp'
          alt=''
          fill
          priority
          sizes='(min-width: 1152px) 1120px, 100vw'
          className='-z-10 object-cover object-center opacity-90'
        />
        <div
          aria-hidden
          className='absolute inset-0 -z-10 bg-gradient-to-t from-slate-950/95 via-slate-950/70 to-blue-950/30 md:bg-gradient-to-r md:from-slate-950/95 md:via-slate-950/75 md:to-transparent'
        />
        <div className='flex min-h-[460px] flex-col justify-end gap-5 p-6 sm:p-10 md:min-h-[480px] md:max-w-xl md:justify-center md:p-14'>
          <span className='w-fit rounded-full bg-blue-500/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-200 ring-1 ring-blue-400/40'>
            Nova coleção dev
          </span>
          <h1
            id='hero-title'
            className='text-balance text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl'
          >
            Seu setup, do teclado à caneca.
          </h1>
          <p className='max-w-md text-pretty text-base text-slate-300 sm:text-lg'>
            Periféricos, vestuário e acessórios para quem vive código: conforto,
            minimalismo e qualidade em cada detalhe.
          </p>
          <div className='flex flex-wrap gap-3 pt-1'>
            <Link
              href='/catalog'
              className={cn(
                buttonVariants({ variant: 'confirm', size: 'lg' }),
                'bg-blue-500 hover:bg-blue-600',
              )}
            >
              Comprar agora
              <ArrowRight />
            </Link>
            <Link
              href='/catalog?categoria=perifericos'
              className={cn(
                buttonVariants({ variant: 'outline', size: 'lg' }),
                'border-white/30 bg-white/10 text-white backdrop-blur hover:bg-white/20 hover:text-white',
              )}
            >
              Ver periféricos
            </Link>
          </div>
        </div>
      </section>

      <section aria-label='Benefícios'>
        <ul className='bg-card grid divide-y rounded-2xl border shadow-sm sm:grid-cols-3 sm:divide-x sm:divide-y-0'>
          {features.map(feature => (
            <li key={feature.title} className='flex items-center gap-4 p-5'>
              <span className='bg-brand-soft grid size-12 shrink-0 place-items-center rounded-xl text-blue-600'>
                <feature.icon className='size-6' aria-hidden />
              </span>
              <div>
                <div className='font-semibold'>{feature.title}</div>
                <div className='text-muted-foreground text-sm'>
                  {feature.description}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby='categorias-title' className='space-y-6'>
        <div className='flex items-end justify-between gap-4'>
          <div>
            <h2
              id='categorias-title'
              className='text-2xl font-bold tracking-tight'
            >
              Compre por categoria
            </h2>
            <p className='text-muted-foreground text-sm'>
              Encontre rápido o que falta no seu dia a dia.
            </p>
          </div>
        </div>
        <ul className='grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4'>
          {categories.map(category => {
            const cover = getProduct(categoryCover[category.id]);
            const total = products.filter(
              product => product.category === category.id,
            ).length;
            return (
              <li key={category.id}>
                <Link
                  href={`/catalog?categoria=${category.id}`}
                  className='group relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-2xl bg-slate-900 p-4 text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/50 sm:aspect-[4/3] sm:p-5'
                >
                  {cover && (
                    <Image
                      src={cover.image}
                      alt=''
                      fill
                      sizes='(min-width: 1024px) 270px, 50vw'
                      className='-z-10 object-cover transition-transform duration-500 group-hover:scale-105'
                    />
                  )}
                  <div
                    aria-hidden
                    className='absolute inset-0 -z-10 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent'
                  />
                  <span className='text-lg font-semibold'>
                    {category.label}
                  </span>
                  <span className='flex items-center gap-1 text-sm text-slate-200'>
                    {total} produtos
                    <ArrowRight
                      aria-hidden
                      className='size-4 transition-transform group-hover:translate-x-1'
                    />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby='destaques-title' className='space-y-6'>
        <div className='flex items-end justify-between gap-4'>
          <div>
            <h2
              id='destaques-title'
              className='text-2xl font-bold tracking-tight'
            >
              Destaques da semana
            </h2>
            <p className='text-muted-foreground text-sm'>
              Os mais pedidos pela comunidade.
            </p>
          </div>
          <Link
            href='/catalog'
            className='flex shrink-0 items-center gap-1 text-sm font-semibold text-blue-700 hover:underline'
          >
            Ver tudo
            <ArrowRight className='size-4' aria-hidden />
          </Link>
        </div>
        <ul className='grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4'>
          {featured.map(product => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby='promo-title'
        className='flex flex-col items-start justify-between gap-6 rounded-3xl bg-blue-600 p-8 text-white sm:flex-row sm:items-center sm:p-10'
      >
        <div className='space-y-2'>
          <h2 id='promo-title' className='text-2xl font-bold tracking-tight'>
            Frete grátis acima de R$ 199
          </h2>
          <p className='max-w-lg text-blue-100'>
            Monte seu kit com periféricos e acessórios e pague com Pix, cartão
            ou boleto no checkout.
          </p>
        </div>
        <Link
          href='/catalog'
          className={cn(
            buttonVariants({ size: 'lg' }),
            'bg-white text-blue-700 hover:bg-blue-50',
          )}
        >
          Explorar catálogo
        </Link>
      </section>
    </div>
  );
}
