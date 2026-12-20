import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '@/styles/globals.css';
import AppHeader from '@/components/nav';
import Link from 'next/link';
import { Toaster } from '@/components/ui/sonner';
import { AuthInitializer } from '@/components/auth-initializer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'blueStore — Mock Checkout',
  description: 'E-commerce mockado com Next 16, Tailwind v4, Zustand e Zod.',
};

const footerLinks = [
  {
    title: 'Loja',
    items: [
      { href: '/catalog', label: 'Catálogo' },
      { href: '/cart', label: 'Carrinho' },
      { href: '/checkout', label: 'Checkout' },
    ],
  },
  {
    title: 'Categorias',
    items: [
      { href: '/catalog?categoria=vestuario', label: 'Vestuário' },
      { href: '/catalog?categoria=acessorios', label: 'Acessórios' },
      { href: '/catalog?categoria=perifericos', label: 'Periféricos' },
      { href: '/catalog?categoria=papelaria', label: 'Papelaria' },
    ],
  },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='pt-BR' className={inter.variable}>
      <body className='flex min-h-dvh flex-col font-sans'>
        <AuthInitializer />
        <Toaster />
        <AppHeader />

        <main className='mx-auto w-full max-w-6xl flex-1 space-y-8 px-4 py-6 sm:py-8'>
          {children}
        </main>
        <footer className='bg-muted/40 mt-16 border-t text-sm'>
          <div className='mx-auto max-w-6xl space-y-8 px-4 py-12'>
            <div className='grid gap-8 sm:grid-cols-2 lg:grid-cols-4'>
              <div className='space-y-2 lg:col-span-2'>
                <div className='text-base font-semibold'>
                  blue<strong className='text-blue-600'>Store</strong>
                </div>
                <p className='text-muted-foreground max-w-sm'>
                  Mock de e-commerce para desafio de Front-end: catálogo,
                  carrinho e checkout com pagamento simulado.
                </p>
              </div>
              {footerLinks.map(group => (
                <div key={group.title}>
                  <div className='mb-3 font-semibold'>{group.title}</div>
                  <ul className='text-muted-foreground space-y-2'>
                    {group.items.map(item => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className='hover:text-foreground transition-colors'
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className='text-muted-foreground flex flex-col gap-2 border-t pt-6 text-xs sm:flex-row sm:justify-between'>
              <p>
                Feito para avaliação — Next 16, Tailwind v4, Zustand v5, Zod v4
              </p>
              <p>
                Fotos de produtos:{' '}
                <a
                  href='https://pixabay.com'
                  target='_blank'
                  rel='noreferrer'
                  className='hover:text-foreground underline underline-offset-2'
                >
                  Pixabay
                </a>
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
