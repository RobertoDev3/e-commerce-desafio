'use client';

import { useCart } from '@/store/cart';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button, buttonVariants } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';

export default function CartPage() {
  const { items, inc, dec, remove, total } = useCart();
  return (
    <section className='space-y-4'>
      <h1 className='text-2xl font-semibold'>Carrinho</h1>
      {items.length === 0 ? (
        <div>
          Seu carrinho está vazio.{' '}
          <Link href='/catalog' className='underline'>
            Voltar ao catálogo
          </Link>
        </div>
      ) : (
        <>
          <ul>
            {items.map(item => (
              <li
                key={item.id}
                className='card flex items-center gap-4 border-b border-black py-2 first:pt-0 last:border-b-0 last:pb-0'
              >
                <Image
                  src='/placeholder.svg'
                  alt={`imagem do produto - ${item.name}`}
                  width={96}
                  height={60}
                  className='border-border hidden rounded-lg border sm:block'
                />
                <div className='flex-1'>
                  <p className='font-medium'>{item.name}</p>
                  <p className='text-muted-foreground text-sm'>
                    R$ {(item.price / 100).toFixed(2)}
                  </p>
                </div>
                <div className='flex items-center gap-2'>
                  <Button
                    onClick={() => {
                      if (item.qty <= 1) {
                        remove(item.id);
                      } else {
                        dec(item.id);
                      }
                    }}
                    size='icon'
                  >
                    -
                  </Button>
                  <span className='w-8 text-center'>{item.qty}</span>
                  <Button onClick={() => inc(item.id)} size='icon'>
                    +
                  </Button>
                  <Button
                    onClick={() => remove(item.id)}
                    variant='destructive'
                    size='icon'
                  >
                    <Trash2 />
                  </Button>
                </div>
              </li>
            ))}
          </ul>
          <Card>
            <CardContent className='flex flex-col items-center justify-between gap-5 sm:flex-row'>
              <p>
                Total: <strong>R$ {(total / 100).toFixed(2)}</strong>
              </p>
              <Link
                href='/checkout'
                className={buttonVariants({ variant: 'confirm' })}
              >
                Ir para checkout
              </Link>
            </CardContent>
          </Card>
        </>
      )}
    </section>
  );
}
