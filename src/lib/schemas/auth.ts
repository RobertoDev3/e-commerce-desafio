import z from 'zod';

export const signupSchema = z.object({
  name: z.string().min(2, 'Nome muito curto').nonempty('Informe o nome'),
  email: z.email('E-mail inválido'),
  password: z.string().min(4, 'A senha deve ter ao menos 4 caracteres'),
});

export const loginSchema = z.object({
  email: z.email('E-mail inválido'),
  password: z.string().min(1, 'Informe a senha'),
});
