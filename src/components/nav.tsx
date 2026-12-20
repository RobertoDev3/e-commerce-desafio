'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from '@/store/cart';
import { useAuth } from '@/store/auth';
import { Button, buttonVariants } from './ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from './ui/tooltip';
import { LogIn, LogOut, ShoppingCart } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

const links = [
  { href: '/', label: 'Início' },
  { href: '/catalog', label: 'Catálogo' },
];

export default function Nav() {
  const { items } = useCart();
  const pathname = usePathname();

  const user = useAuth(state => state.user);
  const logout = useAuth(state => state.logout);

  const count = items.reduce((total, item) => total + item.qty, 0);
  const displayCount = count > 99 ? '99+' : count;

  const handleExit = () => {
    logout();
    toast.success('Logout realizado com sucesso!');
  };

  return (
    <header className='bg-background/80 sticky top-0 z-50 w-full border-b backdrop-blur-md'>
      <div className='mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4'>
        <Link
          href='/'
          className='flex items-center gap-2 text-lg font-semibold tracking-tight'
          aria-label='blueStore, página inicial'
        >
          <span
            aria-hidden
            className='grid size-8 place-items-center rounded-lg bg-blue-600 text-sm font-bold text-white'
          >
            b
          </span>
          <span>
            blue<strong className='text-blue-600'>Store</strong>
          </span>
        </Link>

        <nav
          aria-label='Principal'
          className='flex items-center gap-1 text-sm sm:gap-2'
        >
          {links.map(link => {
            const active =
              link.href === '/'
                ? pathname === '/'
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'rounded-md px-2.5 py-2 font-medium transition-colors sm:px-3',
                  active
                    ? 'text-blue-700'
                    : 'text-muted-foreground hover:text-foreground',
                  link.href === '/' && 'hidden sm:inline-flex',
                )}
              >
                {link.label}
              </Link>
            );
          })}
          <Tooltip>
            <TooltipTrigger asChild>
              <Link
                className={cn(
                  buttonVariants({ variant: 'ghost', size: 'icon' }),
                  'relative',
                )}
                href='/cart'
                aria-label={`Abrir carrinho com ${count} itens`}
              >
                <ShoppingCart className='size-5' />
                {count > 0 && (
                  <span className='absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-blue-600 px-1 font-mono text-[11px] font-semibold text-white'>
                    {displayCount}
                  </span>
                )}
              </Link>
            </TooltipTrigger>
            <TooltipContent side='bottom'>Carrinho de compras</TooltipContent>
          </Tooltip>
          {user ? (
            <Button variant='outline' onClick={handleExit} aria-label='Sair'>
              <LogOut />
              <span className='hidden sm:inline'>Sair</span>
            </Button>
          ) : (
            <Link
              className={buttonVariants({ variant: 'outline' })}
              href='/login'
            >
              <LogIn />
              Entrar
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
