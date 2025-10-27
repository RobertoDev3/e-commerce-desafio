'use client';
import { Badge } from './badge';

export function Stepper({ step }: { step: 1 | 2 | 3 | 4 }) {
  const steps = ['Dados', 'Pagamento', 'Revisão', 'Status'];
  return (
    <ol className='flex flex-wrap gap-2 text-sm'>
      {steps.map((label, item) => {
        const active = step >= item + 1;
        return (
          <Badge key={label} className={!active ? 'opacity-50' : ''}>
            {item + 1}. {label}
          </Badge>
        );
      })}
    </ol>
  );
}
