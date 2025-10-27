'use client';
import Link from 'next/link';
import { useCart } from '@/store/cart';
import { useAuth } from '@/store/auth';
import { Button, buttonVariants } from './ui/button';
import { Badge } from './ui/badge';
import { Tooltip, TooltipContent, TooltipTrigger } from './ui/tooltip';
import { ShoppingCart } from 'lucide-react';
import { toast } from 'sonner';

export default function Nav() {
  const { items } = useCart();

  const user = useAuth(state => state.user);
  const logout = useAuth(state => state.logout);

  const count = items.reduce((total, item) => total + item.qty, 0);
  const displayCount = count > 99 ? '99+' : count;

  const handleExit = () => {
    logout();
    toast.success('Logout realizado com sucesso!');
  };

  return (
    <div className='supports-backdrop-filter:bg-background/60 bg-background/60 sticky top-0 z-50 w-full border-b backdrop-blur'>
      <div className='mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4'>
        <Link href='/' className='text-lg font-semibold tracking-tight'>
          blue<strong className='text-[--color-brand]'>store</strong>
        </Link>

        <nav className='flex items-center gap-5 text-sm'>
          <Link
            className={buttonVariants({ variant: 'default' })}
            href='/catalog'
          >
            Catálogo
          </Link>
          <div className='relative'>
            <Tooltip>
              <TooltipTrigger asChild>
                <Link
                  className={buttonVariants({
                    variant: 'outline',
                    size: 'icon',
                  })}
                  href='/cart'
                  aria-label={`Abrir carrinho com ${count} itens`}
                >
                  <ShoppingCart />{' '}
                  {count > 0 && (
                    <Badge className='absolute -right-1 -top-1 h-5 min-w-5 rounded-full px-1 font-mono'>
                      {displayCount}
                    </Badge>
                  )}
                </Link>
              </TooltipTrigger>
              <TooltipContent side='bottom'>Carrinho de compras</TooltipContent>
            </Tooltip>
          </div>
          {user ? (
            <Button variant='outline' onClick={handleExit} aria-label='Sair'>
              Sair
            </Button>
          ) : (
            <Link
              className={buttonVariants({ variant: 'outline' })}
              href='/login'
            >
              Entrar
            </Link>
          )}
        </nav>
      </div>
    </div>
  );
}
