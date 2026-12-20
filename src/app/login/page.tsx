'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState, useCallback } from 'react';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { Eye, EyeClosed } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { useAuth } from '@/store/auth';
import { loginSchema, signupSchema } from '@/lib/schemas/auth';

type FormMode = 'login' | 'signup';
type FormState = { name: string; email: string; password: string };
type FieldErrorMap = Partial<Record<keyof FormState, string>>;

export default function LoginPage() {
  const router = useRouter();

  const authenticate = useAuth(store => store.login);
  const registerUser = useAuth(store => store.register);

  const [mode, setMode] = useState<FormMode>('login');
  const [formValues, setFormValues] = useState<FormState>({
    name: '',
    email: '',
    password: '',
  });
  const [fieldErrors, setFieldErrors] = useState<FieldErrorMap>({});
  const [formErrorMessage, setFormErrorMessage] = useState<string | null>(null);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const unauthorizedToastShownRef = useRef(false);
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const params = new URLSearchParams(window.location.search);
    const isUnauthorized = params.get('error') === 'unauthorized';

    if (isUnauthorized && !unauthorizedToastShownRef.current) {
      unauthorizedToastShownRef.current = true;
      toast.error('Você precisa estar logado para acessar essa página.');
    }
  }, []);

  const activeSchema = useMemo(
    () => (mode === 'signup' ? signupSchema : loginSchema),
    [mode],
  );

  const clearErrors = useCallback(() => {
    setFieldErrors({});
    setFormErrorMessage(null);
  }, []);

  const handleModeChange = useCallback(
    (nextMode: FormMode) => {
      setMode(nextMode);
      clearErrors();
    },
    [clearErrors],
  );

  const handleFieldChange = useCallback(
    (field: keyof FormState, value: string) => {
      setFormValues(prev => ({ ...prev, [field]: value }));
      setFieldErrors(prev => ({ ...prev, [field]: undefined }));
      setFormErrorMessage(null);
    },
    [],
  );

  const validate = useCallback(() => {
    const payload =
      mode === 'signup'
        ? {
            name: formValues.name,
            email: formValues.email,
            password: formValues.password,
          }
        : { email: formValues.email, password: formValues.password };

    const parsed = activeSchema.safeParse(payload);
    if (parsed.success) return { ok: true as const };

    const nextErrors: FieldErrorMap = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? 'form') as keyof FormState;
      nextErrors[key] = issue.message;
    }
    setFieldErrors(nextErrors);
    return { ok: false as const };
  }, [activeSchema, formValues, mode]);

  const handleSubmit = useCallback(
    async (event: React.FormEvent) => {
      event.preventDefault();
      clearErrors();

      const isValid = validate();
      if (!isValid.ok) return;

      setIsSubmitting(true);
      try {
        if (mode === 'signup') {
          const response = await registerUser({
            name: formValues.name,
            email: formValues.email,
            password: formValues.password,
          });

          if (!response.ok) {
            setFormErrorMessage(response.error ?? 'Erro ao cadastrar');
            return;
          }
        } else {
          const response = await authenticate(
            formValues.email,
            formValues.password,
          );
          if (!response.ok) {
            setFormErrorMessage(response.error ?? 'Falha no login');
            return;
          }
        }

        router.replace('/');
      } finally {
        setIsSubmitting(false);
      }
    },
    [
      authenticate,
      clearErrors,
      formValues,
      mode,
      registerUser,
      router,
      validate,
    ],
  );

  return (
    <section className='mx-auto max-w-md space-y-4 py-4 sm:py-8'>
      <div className='bg-muted grid grid-cols-2 gap-1 rounded-xl p-1'>
        <Button
          onClick={() => handleModeChange('signup')}
          variant={mode === 'signup' ? 'default' : 'ghost'}
          aria-pressed={mode === 'signup'}
        >
          Criar conta
        </Button>
        <Button
          onClick={() => handleModeChange('login')}
          variant={mode === 'login' ? 'default' : 'ghost'}
          aria-pressed={mode === 'login'}
        >
          Entrar
        </Button>
      </div>

      <Card className='rounded-2xl'>
        <form onSubmit={handleSubmit} noValidate>
          <CardHeader>
            <h1 className='text-2xl font-bold tracking-tight'>
              {mode === 'signup' ? 'Criar conta' : 'Entrar'}
            </h1>
            {mode === 'signup' ? (
              <p className='text-muted-foreground text-sm'>
                Sessão com cookie HttpOnly no servidor.
              </p>
            ) : (
              <p className='text-muted-foreground text-sm'>
                Use seu e-mail e senha cadastrados.
              </p>
            )}
          </CardHeader>

          <CardContent className='my-4 space-y-4'>
            {mode === 'signup' && (
              <div>
                <Label htmlFor='name'>Nome</Label>
                <Input
                  id='name'
                  placeholder='Nome Completo'
                  autoComplete='name'
                  value={formValues.name}
                  onChange={e => handleFieldChange('name', e.target.value)}
                />
                {fieldErrors.name && (
                  <p className='mt-1 text-sm text-red-500'>
                    {fieldErrors.name}
                  </p>
                )}
              </div>
            )}

            <div>
              <Label htmlFor='email'>E-mail</Label>
              <Input
                id='email'
                type='email'
                autoComplete='email'
                placeholder='exemplo@gmail.com'
                value={formValues.email}
                onChange={e => handleFieldChange('email', e.target.value)}
              />
              {fieldErrors.email && (
                <p className='mt-1 text-sm text-red-500'>{fieldErrors.email}</p>
              )}
            </div>

            <div>
              <Label htmlFor='password'>Senha</Label>
              <div className='relative flex items-center'>
                <Input
                  id='password'
                  type={passwordVisible ? 'text' : 'password'}
                  autoComplete={
                    mode === 'signup' ? 'new-password' : 'current-password'
                  }
                  placeholder='••••••'
                  value={formValues.password}
                  onChange={e => handleFieldChange('password', e.target.value)}
                />
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      type='button'
                      onClick={() => setPasswordVisible(visible => !visible)}
                      className='absolute right-0 m-1 rounded-full'
                      size='icon-sm'
                      aria-label={
                        passwordVisible ? 'Ocultar senha' : 'Mostrar senha'
                      }
                    >
                      {passwordVisible ? (
                        <EyeClosed className='size-4.5' />
                      ) : (
                        <Eye className='size-4.5' />
                      )}
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    {passwordVisible ? 'Ocultar senha' : 'Mostrar senha'}
                  </TooltipContent>
                </Tooltip>
              </div>
              {fieldErrors.password && (
                <p className='mt-1 text-sm text-red-500'>
                  {fieldErrors.password}
                </p>
              )}
            </div>

            {formErrorMessage && (
              <p className='text-sm text-red-500'>{formErrorMessage}</p>
            )}
          </CardContent>

          <CardFooter>
            <Button
              type='submit'
              variant='confirm'
              size='lg'
              className='w-full'
              disabled={isSubmitting}
            >
              {isSubmitting
                ? mode === 'signup'
                  ? 'Criando...'
                  : 'Entrando...'
                : mode === 'signup'
                  ? 'Criar conta'
                  : 'Entrar'}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </section>
  );
}
