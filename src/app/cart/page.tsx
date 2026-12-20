'use client';

import { useCart } from '@/store/cart';
import Link from 'next/link';
import { Button, buttonVariants } from '@/components/ui/button';
import ProductThumb from '@/components/product-thumb';
import { categoryLabel, getProduct } from '@/lib/products';
import { formatPrice } from '@/lib/utils';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';

export default function CartPage() {
  const { items, inc, dec, remove, total } = useCart();
  const count = items.reduce((sum, item) => sum + item.qty, 0);

  return (
    <section className='space-y-6'>
      <div>
        <h1 className='text-3xl font-bold tracking-tight'>Carrinho</h1>
        {items.length > 0 && (
          <p className='text-muted-foreground text-sm'>
            {count} {count === 1 ? 'item' : 'itens'} no carrinho
          </p>
        )}
      </div>
      {items.length === 0 ? (
        <div className='bg-card flex flex-col items-center gap-4 rounded-2xl border border-dashed px-6 py-16 text-center'>
          <span className='bg-brand-soft grid size-14 place-items-center rounded-full text-blue-600'>
            <ShoppingBag className='size-7' aria-hidden />
          </span>
          <div className='space-y-1'>
            <p className='text-lg font-semibold'>Seu carrinho está vazio.</p>
            <p className='text-muted-foreground text-sm'>
              Que tal dar uma olhada nos destaques do catálogo?
            </p>
          </div>
          <Link
            href='/catalog'
            className={buttonVariants({ variant: 'confirm' })}
          >
            Voltar ao catálogo
          </Link>
        </div>
      ) : (
        <div className='grid items-start gap-6 lg:grid-cols-[1fr_340px]'>
          <ul className='bg-card divide-y rounded-2xl border shadow-sm'>
            {items.map(item => {
              const category = getProduct(item.id)?.category;
              return (
                <li
                  key={item.id}
                  className='flex flex-wrap items-center gap-4 p-4 sm:flex-nowrap'
                >
                  <ProductThumb
                    id={item.id}
                    name={item.name}
                    className='size-18 sm:size-22'
                  />
                  <div className='min-w-0 flex-1'>
                    {category && (
                      <p className='text-muted-foreground text-xs font-medium uppercase tracking-wide'>
                        {categoryLabel[category]}
                      </p>
                    )}
                    <p className='truncate font-semibold'>{item.name}</p>
                    <p className='text-muted-foreground text-sm'>
                      {formatPrice(item.price)} cada
                    </p>
                  </div>
                  <div className='flex w-full items-center justify-between gap-4 sm:w-auto'>
                    <div className='flex items-center rounded-lg border'>
                      <Button
                        onClick={() => {
                          if (item.qty <= 1) {
                            remove(item.id);
                          } else {
                            dec(item.id);
                          }
                        }}
                        variant='ghost'
                        size='icon'
                        aria-label={`Diminuir quantidade de ${item.name}`}
                      >
                        <Minus />
                      </Button>
                      <span
                        className='w-8 text-center text-sm font-semibold'
                        aria-live='polite'
                      >
                        {item.qty}
                      </span>
                      <Button
                        onClick={() => inc(item.id)}
                        variant='ghost'
                        size='icon'
                        aria-label={`Aumentar quantidade de ${item.name}`}
                      >
                        <Plus />
                      </Button>
                    </div>
                    <p className='w-24 text-right font-semibold'>
                      {formatPrice(item.price * item.qty)}
                    </p>
                    <Button
                      onClick={() => remove(item.id)}
                      variant='ghost'
                      size='icon'
                      className='text-muted-foreground hover:text-destructive'
                      aria-label={`Remover ${item.name} do carrinho`}
                    >
                      <Trash2 />
                    </Button>
                  </div>
                </li>
              );
            })}
          </ul>
          <aside className='bg-card space-y-4 rounded-2xl border p-5 shadow-sm lg:sticky lg:top-24'>
            <h2 className='text-lg font-semibold'>Resumo do pedido</h2>
            <dl className='space-y-2 text-sm'>
              <div className='flex justify-between'>
                <dt className='text-muted-foreground'>Subtotal</dt>
                <dd>{formatPrice(total)}</dd>
              </div>
              <div className='flex justify-between border-t pt-3 text-base'>
                <dt className='font-semibold'>Total</dt>
                <dd className='font-bold'>{formatPrice(total)}</dd>
              </div>
            </dl>
            <Link
              href='/checkout'
              className={buttonVariants({
                variant: 'confirm',
                size: 'lg',
                className: 'w-full',
              })}
            >
              Ir para checkout
              <ArrowRight />
            </Link>
            <Link
              href='/catalog'
              className='text-muted-foreground hover:text-foreground block text-center text-sm underline-offset-2 hover:underline'
            >
              Continuar comprando
            </Link>
          </aside>
        </div>
      )}
    </section>
  );
}
