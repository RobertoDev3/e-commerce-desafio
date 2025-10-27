import z from 'zod';

export const NameEmailSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(3, 'Nome muito curto')
    .max(60, 'Nome muito longo')
    .regex(/^[A-Za-zÀ-ÖØ-öø-ÿ' ]+$/, 'Use apenas letras e espaços'),
  email: z.email('E-mail inválido').max(100, 'E-mail muito longo'),
});

export type NameEmailData = z.infer<typeof NameEmailSchema>;
