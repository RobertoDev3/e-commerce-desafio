'use client';
import { Product } from '@/lib/products';
import { useCart } from '@/store/cart';
import { Button } from './ui/button';

export default function AddButton({ product }: { product: Product }) {
  const { add } = useCart();
  return (
    <Button
      onClick={() => add(product)}
      aria-label={`Adicionar ${product.name} ao carrinho`}
    >
      Comprar
    </Button>
  );
}
