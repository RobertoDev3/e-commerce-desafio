'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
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

export default function LoginPage({
  unauthorized = false,
}: {
  unauthorized?: boolean;
}) {
  const router = useRouter();
  const login = useAuth(s => s.login);
  const register = useAuth(s => s.register);
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [signup, setSignup] = useState({ name: '', email: '', password: '' });
  const [signin, setSignin] = useState({ email: '', password: '' });
  const [passwordVisible, setPasswordVisible] = useState(false);

  const shownRef = useRef(false);
  useEffect(() => {
    const isUnauthorized =
      typeof window !== 'undefined' &&
      new URLSearchParams(window.location.search).get('error') ===
        'unauthorized';

    if (isUnauthorized && !shownRef.current) {
      shownRef.current = true;
      toast.error('Você precisa estar logado para acessar essa página.');
    }
  }, []);

  const onSignup = async () => {
    const parsed = signupSchema.safeParse(signup);
    if (!parsed.success) return toast.error(parsed.error.issues[0].message);
    const res = await register(signup);
    if (!res.ok) {
      toast.error(res.error ?? 'Erro ao cadastrar');
      return;
    }
    toast.success('Conta criada com sucesso!');
    router.replace('/');
  };

  const onLogin = async () => {
    const parsed = loginSchema.safeParse(signin);
    if (!parsed.success) return toast.error(parsed.error.issues[0].message);

    const res = await login(signin.email, signin.password);
    if (!res.ok) {
      toast.error(res.error ?? 'Falha no login');
      return;
    }
    toast.success('Logado com sucesso!');
    router.replace('/');
  };

  return (
    <section className='mx-auto max-w-md space-y-4'>
      <div className='flex gap-2'>
        <Button
          onClick={() => setMode('signup')}
          variant={mode === 'signup' ? 'default' : 'outline'}
        >
          Criar conta
        </Button>
        <Button
          onClick={() => setMode('login')}
          variant={mode === 'login' ? 'default' : 'outline'}
        >
          Entrar
        </Button>
      </div>

      {mode === 'signup' ? (
        <Card>
          <CardHeader>
            <h1 className='text-2xl font-semibold'>Criar conta</h1>
            <p className='text-muted-foreground text-sm'>
              Sessão com cookie HttpOnly no servidor.
            </p>
          </CardHeader>
          <CardContent className='space-y-4'>
            <div>
              <Label>Nome</Label>
              <Input
                placeholder='Nome Completo'
                value={signup.name}
                onChange={e => setSignup({ ...signup, name: e.target.value })}
              />
            </div>
            <div>
              <Label>E-mail</Label>
              <Input
                type='email'
                placeholder='exemplo@gmail.com'
                value={signup.email}
                onChange={e => setSignup({ ...signup, email: e.target.value })}
              />
            </div>
            <div>
              <Label>Senha</Label>
              <div className='relative flex items-center'>
                <Input
                  type={passwordVisible ? 'text' : 'password'}
                  placeholder='123456'
                  value={signup.password}
                  onChange={e =>
                    setSignup({ ...signup, password: e.target.value })
                  }
                />
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      onClick={() => setPasswordVisible(v => !v)}
                      className='absolute right-0 m-1 rounded-full'
                      size='icon-sm'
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
            </div>
          </CardContent>
          <CardFooter>
            <Button
              onClick={onSignup}
              variant='confirm'
              size='lg'
              className='w-full'
            >
              Criar conta
            </Button>
          </CardFooter>
        </Card>
      ) : (
        <Card>
          <CardHeader className='space-y-1'>
            <h1 className='text-2xl font-semibold'>Entrar</h1>
            <p className='text-sm text-neutral-400'>
              Use seu e-mail e senha cadastrados.
            </p>
          </CardHeader>
          <CardContent className='space-y-4'>
            <div>
              <Label>E-mail</Label>
              <Input
                type='email'
                value={signin.email}
                onChange={e => setSignin({ ...signin, email: e.target.value })}
              />
            </div>
            <div>
              <Label>Senha</Label>
              <div className='relative flex items-center'>
                <Input
                  type={passwordVisible ? 'text' : 'password'}
                  value={signin.password}
                  onChange={e =>
                    setSignin({ ...signin, password: e.target.value })
                  }
                />
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      onClick={() => setPasswordVisible(v => !v)}
                      className='absolute right-1 rounded-full p-2'
                      size='icon-sm'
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
            </div>
          </CardContent>
          <CardFooter>
            <Button
              onClick={onLogin}
              variant='confirm'
              size='lg'
              className='w-full'
            >
              Entrar
            </Button>
          </CardFooter>
        </Card>
      )}
    </section>
  );
}
