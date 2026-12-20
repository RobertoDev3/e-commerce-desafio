'use client';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Stepper({ step }: { step: 1 | 2 | 3 | 4 }) {
  const steps = ['Dados', 'Pagamento', 'Revisão', 'Status'];
  return (
    <ol className='grid grid-cols-4 gap-1 text-xs sm:flex sm:flex-wrap sm:items-center sm:gap-2 sm:text-sm'>
      {steps.map((label, item) => {
        const index = item + 1;
        const done = step > index;
        const current = step === index;
        return (
          <li
            key={label}
            aria-current={current ? 'step' : undefined}
            className='flex flex-col items-center gap-1.5 text-center sm:flex-row sm:gap-2'
          >
            <span
              className={cn(
                'grid size-6 place-items-center rounded-full border text-xs font-semibold transition-colors sm:size-7',
                done && 'border-blue-600 bg-blue-600 text-white',
                current && 'border-blue-600 text-blue-700 ring-4 ring-blue-100',
                !done && !current && 'text-muted-foreground',
              )}
            >
              {done ? <Check className='size-3.5' aria-hidden /> : index}
            </span>
            <span
              className={cn(
                'font-medium',
                !done && !current && 'text-muted-foreground',
              )}
            >
              {label}
            </span>
            {index < steps.length && (
              <span
                aria-hidden
                className='bg-border mx-1 hidden h-px w-10 sm:block'
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
