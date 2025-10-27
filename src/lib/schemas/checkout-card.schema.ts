import { z } from 'zod';

const onlyDigits = (s: string) => s.replace(/\D/g, '');

const isValidMonth = (mm: number) => mm >= 1 && mm <= 12;

const notExpired = (mm: number, yy: number) => {
  const fullYear = 2000 + yy;
  const now = new Date();
  const expEnd = new Date(fullYear, mm, 0, 23, 59, 59, 999);
  return expEnd >= now;
};

export const CardSchema = z.object({
  number: z
    .string()
    .min(12, 'Dígitos insuficientes')
    .max(23, 'Número muito longo'),
  name: z
    .string()
    .trim()
    .min(3, 'Nome muito curto')
    .max(60, 'Nome muito longo')
    .regex(/^[A-Za-zÀ-ÖØ-öø-ÿ' ]+$/, 'Use apenas letras e espaços'),
  expiry: z
    .string()
    .regex(/^\d{2}\/\d{2}$/, 'Use o formato MM/AA')
    .refine(v => {
      const [mmStr, yyStr] = v.split('/');
      const mm = Number(mmStr);
      const yy = Number(yyStr);
      if (!isValidMonth(mm)) return false;
      return notExpired(mm, yy);
    }, 'Cartão expirado ou mês inválido'),
  cvv: z.string().regex(/^\d{3,4}$/, 'CVV deve ter 3 ou 4 dígitos'),
});

export type CardData = z.infer<typeof CardSchema>;

// helpers de formatação (opcional)
export const formatCardNumber = (v: string) =>
  onlyDigits(v)
    .replace(/(\d{4})(?=\d)/g, '$1 ')
    .trim();

export const formatExpiry = (v: string) => {
  const d = onlyDigits(v).slice(0, 4);
  if (d.length <= 2) return d;
  return d.slice(0, 2) + '/' + d.slice(2);
};
