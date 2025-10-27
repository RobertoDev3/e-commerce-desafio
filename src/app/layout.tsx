import type { Metadata } from 'next';
import '@/styles/globals.css';
import AppHeader from '@/components/nav';
import Link from 'next/link';
import { Toaster } from '@/components/ui/sonner';
import { AuthInitializer } from '@/components/auth-initializer';

export const metadata: Metadata = {
  title: 'blueStore — Mock Checkout',
  description: 'E-commerce mockado com Next 16, Tailwind v4, Zustand e Zod.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='pt-BR'>
      <body>
        <AuthInitializer />
        <Toaster />
        <AppHeader />

        <main className='mx-auto max-w-6xl space-y-8 px-4 py-6'>
          {children}
        </main>
        <footer className='border-border mt-12 flex gap-6 border border-t text-sm'>
          <div className='mx-auto max-w-6xl space-y-6 px-4 py-10'>
            <div className='grid gap-6 sm:grid-cols-3'>
              <div>
                <div className='mb-2 font-semibold'>
                  blue<strong>store</strong>
                </div>
                <p className='text-muted-foreground text-sm'>
                  Mock de e-commerce para desafio de Front-end.
                </p>
              </div>
              <div>
                <div className='mb-2 font-semibold'>Institucional</div>
                <ul className='space-y-1 underline'>
                  <li>
                    <Link href='/catalog'>Catálogo</Link>
                  </li>
                  <li>
                    <Link href='/cart'>Carrinho</Link>
                  </li>
                  <li>
                    <Link href='/checkout'>Checkout</Link>
                  </li>
                </ul>
              </div>
              <div>
                <div className='mb-2 font-semibold'>Ajuda</div>
                <ul className='space-y-1 underline'>
                  <li>
                    <Link href='/'>Pagamentos</Link>
                  </li>
                  <li>
                    <Link href='/'>Entregas</Link>
                  </li>
                  <li>
                    <Link href='/'>Devoluções</Link>
                  </li>
                </ul>
              </div>
            </div>
            <p className='text-center text-xs text-neutral-500'>
              Feito para avaliação — Next 16, Tailwind v4, Zustand v5, Zod v4
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
