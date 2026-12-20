'use client';
import { Product } from '@/lib/products';
import { useCart } from '@/store/cart';
import { ShoppingBag } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from './ui/button';

type AddButtonProps = {
  product: Product;
  className?: string;
};

export default function AddButton({ product, className }: AddButtonProps) {
  const { add } = useCart();
  return (
    <Button
      onClick={() => {
        add(product);
        toast.success(`${product.name} foi adicionado ao carrinho.`);
      }}
      aria-label={`Adicionar ${product.name} ao carrinho`}
      className={className}
    >
      <ShoppingBag />
      Comprar
    </Button>
  );
}
