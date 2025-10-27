'use client';

import { useAuth } from '@/store/auth';
import { useCart } from '@/store/cart';
import { useCheckout } from '@/store/checkout';
import { simulatePayment } from '@/lib/mockApi';
import { use, useEffect, useState } from 'react';
import Link from 'next/link';
import { Stepper } from '@/components/ui/stepper';
import {
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useQRCode } from 'next-qrcode';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button, buttonVariants } from '@/components/ui/button';
import { Copy } from 'lucide-react';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/badge';
import {
  CardSchema,
  type CardData,
  formatCardNumber,
  formatExpiry,
} from '@/lib/schemas/checkout-card.schema';
import { NameEmailData, NameEmailSchema } from '@/lib/schemas/checkout-data';
import { useRouter } from 'next/navigation';

type Method = 'pix' | 'card' | 'boleto';

export default function CheckoutPage() {
  const { user } = useAuth();
  const { items, total, clear } = useCart();
  const { SVG } = useQRCode();
  const {
    intentId,
    status,
    setStatus,
    setIntent,
    forceOutcome,
    setForceOutcome,
  } = useCheckout();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [method, setMethod] = useState<Method>('pix');
  const [processing, setProcessing] = useState(false);
  const pixCode =
    '00020126760014BR.GOV.BCB.PIX0114+55119999999952040000530398654041.005802BR5909NOME FICTICIO6009BRASIL6304B7F2';
  const boletoCode = '23790.12345 60000.123456 70000.123456 1 12340000010000';

  const router = useRouter();

  const [card, setCard] = useState<CardData>({
    number: '',
    name: '',
    expiry: '',
    cvv: '',
  });
  const [cardErrors, setCardErrors] = useState<
    Partial<Record<keyof CardData, string>>
  >({});

  const [nameEmail, setNameEmail] = useState<NameEmailData>(() => ({
    fullName: user?.name ?? '',
    email: user?.email ?? '',
  }));
  const [nameEmailErrors, setNameEmailErrors] = useState<
    Partial<Record<keyof NameEmailData, string>>
  >({});

  useEffect(() => {
    if ((!nameEmail.fullName || !nameEmail.email) && user) {
      setNameEmail(prev => ({
        fullName: prev.fullName || user.name || '',
        email: prev.email || user.email || '',
      }));
    }
  }, [user]);

  const handleContinueFromStep2 = () => {
    if (!user) {
      toast.error('Você precisa estar logado para continuar.');
      router.replace('/login');
      return;
    }
    const result = NameEmailSchema.safeParse(nameEmail);
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof NameEmailData, string>> = {};
      for (const issue of result.error.issues) {
        const path = issue.path[0] as keyof NameEmailData;
        fieldErrors[path] ??= issue.message;
      }
      setNameEmailErrors(fieldErrors);
      toast.error('Revise os dados.');
      return;
    }
    setNameEmailErrors({});
    setStep(2);
  };

  const handleContinueFromStep3 = () => {
    if (!user) {
      toast.error('Você precisa estar logado para continuar.');
      router.replace('/login');
      return;
    }
    if (method !== 'card') {
      setStep(3);
      return;
    }
    const result = CardSchema.safeParse(card);
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof CardData, string>> = {};
      for (const issue of result.error.issues) {
        const path = issue.path[0] as keyof CardData;
        fieldErrors[path] ??= issue.message;
      }
      setCardErrors(fieldErrors);
      toast.error('Revise os dados do cartão.');
      return;
    }
    setCardErrors({});
    setStep(3);
  };

  const handleConfirm = async () => {
    if (!user) {
      toast.error('Você precisa estar logado para continuar.');
      router.replace('/login');
      return;
    }
    setProcessing(true);
    setStatus('processing');
    setIntent(null);
    setStep(4);
    const res = await simulatePayment({
      method,
      amount: total,
      force: forceOutcome,
    });
    setIntent(res.intentId);
    setTimeout(() => {
      setStatus(res.finalStatus);
      setProcessing(false);
      if (res.finalStatus === 'paid') {
        clear();
        setCard({ number: '', name: '', expiry: '', cvv: '' });
        setNameEmail({
          fullName: user?.name ?? '',
          email: user?.email ?? '',
        });
      }
    }, res.simulatedMs);
  };

  return (
    <section className='space-y-5'>
      <h1 className='text-2xl font-semibold'>Checkout</h1>
      <Stepper step={step} />

      {step === 1 && (
        <Card>
          <CardContent className='space-y-3'>
            <div>
              <Label>Nome</Label>
              <Input
                value={nameEmail.fullName}
                placeholder='Nome Completo'
                aria-label='Digite o nome completo'
                onChange={e =>
                  setNameEmail(c => ({ ...c, fullName: e.target.value }))
                }
                aria-invalid={!!nameEmailErrors.fullName}
                aria-describedby='name-error'
              />
              {nameEmailErrors.fullName && (
                <p id='card-expiry-error' className='mt-1 text-xs text-red-400'>
                  {nameEmailErrors.fullName}
                </p>
              )}
            </div>
            <div>
              <Label>E-mail</Label>
              <Input
                value={nameEmail.email}
                placeholder='Email'
                aria-label='Digite seu email'
                onChange={e =>
                  setNameEmail(c => ({ ...c, email: e.target.value }))
                }
                aria-invalid={!!nameEmailErrors.email}
                aria-describedby='email-error'
              />
              {nameEmailErrors.email && (
                <p id='card-expiry-error' className='mt-1 text-xs text-red-400'>
                  {nameEmailErrors.email}
                </p>
              )}
            </div>
          </CardContent>
          <CardFooter className='flex justify-end'>
            <Button onClick={handleContinueFromStep2} variant='default'>
              Continuar
            </Button>
          </CardFooter>
        </Card>
      )}

      {step === 2 && (
        <Card>
          <CardContent className='space-y-10'>
            <div>
              <Label>Método de pagamento</Label>
              <Select
                value={method}
                onValueChange={e => {
                  setMethod(e as Method);
                  setCardErrors({});
                }}
                aria-label='Selecionar método de pagamento'
              >
                <SelectTrigger className='w-[180px]'>
                  <SelectValue placeholder='Selecione um método' />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Método de pagamento</SelectLabel>
                    <SelectItem value='pix'>Pix</SelectItem>
                    <SelectItem value='card'>Cartão</SelectItem>
                    <SelectItem value='boleto'>Boleto</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            <div className='grid gap-4'>
              {method === 'pix' && (
                <div className='flex flex-col items-center gap-4 md:flex-row'>
                  <div className='rounded-xl border border-white/10 bg-white/10 p-4'>
                    <div className='border-border grid select-none place-items-center border text-2xl'>
                      <SVG
                        text={'https://github.com/bunlong/next-qrcode'}
                        options={{ width: 200 }}
                      />
                    </div>
                  </div>
                  <div className='min-w-40 text-center text-sm'>
                    <p>Escaneie o QR ou copie o código Pix.</p>
                    <p className='mt-1'>
                      Valor: <strong>R$ {(total / 100).toFixed(2)}</strong>
                    </p>
                  </div>

                  <Card>
                    <CardHeader>
                      <CardTitle>Código Pix:</CardTitle>
                      <CardAction>
                        <Button
                          variant='outline'
                          size='icon'
                          onClick={() => {
                            navigator.clipboard.writeText(pixCode);
                            toast.success('Código Pix copiado!');
                          }}
                          aria-label='Copiar código Pix'
                          type='button'
                        >
                          <Copy />
                        </Button>
                      </CardAction>
                    </CardHeader>
                    <CardContent className='break-all'>{pixCode}</CardContent>
                  </Card>
                </div>
              )}
              {method === 'card' && (
                <div className='grid gap-5 sm:grid-cols-2'>
                  <div>
                    <Label>Número do cartão</Label>
                    <Input
                      placeholder='4242 4242 4242 4242'
                      value={card.number}
                      onChange={e =>
                        setCard(c => ({
                          ...c,
                          number: formatCardNumber(e.target.value),
                        }))
                      }
                      maxLength={19}
                      inputMode='numeric'
                      autoComplete='cc-number'
                      aria-invalid={!!cardErrors.number}
                      aria-describedby='card-number-error'
                    />
                    {cardErrors.number && (
                      <p
                        id='card-number-error'
                        className='mt-1 text-xs text-red-400'
                      >
                        {cardErrors.number}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label>Nome impresso</Label>
                    <Input
                      placeholder='NOME COMPLETO'
                      value={card.name}
                      onChange={e =>
                        setCard(c => ({
                          ...c,
                          name: e.target.value.toUpperCase(),
                        }))
                      }
                      autoComplete='cc-name'
                      aria-invalid={!!cardErrors.name}
                      aria-describedby='card-name-error'
                    />
                    {cardErrors.name && (
                      <p
                        id='card-name-error'
                        className='mt-1 text-xs text-red-400'
                      >
                        {cardErrors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label>Validade</Label>
                    <Input
                      placeholder='MM/AA'
                      value={card.expiry}
                      onChange={e =>
                        setCard(c => ({
                          ...c,
                          expiry: formatExpiry(e.target.value),
                        }))
                      }
                      inputMode='numeric'
                      autoComplete='cc-exp'
                      aria-invalid={!!cardErrors.expiry}
                      aria-describedby='card-expiry-error'
                    />
                    {cardErrors.expiry && (
                      <p
                        id='card-expiry-error'
                        className='mt-1 text-xs text-red-400'
                      >
                        {cardErrors.expiry}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label>CVV</Label>
                    <Input
                      placeholder='123'
                      value={card.cvv}
                      onChange={e =>
                        setCard(c => ({
                          ...c,
                          cvv: e.target.value.replace(/\D/g, '').slice(0, 4),
                        }))
                      }
                      inputMode='numeric'
                      autoComplete='cc-csc'
                      aria-invalid={!!cardErrors.cvv}
                      aria-describedby='card-cvv-error'
                    />
                    {cardErrors.cvv && (
                      <p
                        id='card-cvv-error'
                        className='mt-1 text-xs text-red-400'
                      >
                        {cardErrors.cvv}
                      </p>
                    )}
                  </div>
                </div>
              )}
              {method === 'boleto' && (
                <Card>
                  <CardHeader>
                    <CardTitle>Linha digitável</CardTitle>
                    <CardAction>
                      <Button
                        variant='outline'
                        size='icon'
                        onClick={() => {
                          navigator.clipboard.writeText(boletoCode);
                          toast.success('Código Pix copiado!');
                        }}
                        aria-label='Copiar Boleto'
                        type='button'
                      >
                        <Copy />
                      </Button>
                    </CardAction>
                  </CardHeader>
                  <CardContent className='break-all'>{boletoCode}</CardContent>
                </Card>
              )}
            </div>

            <div className='grid items-center gap-3 sm:grid-cols-2'>
              <div>
                <Label>Forçar resultado (teste acessível)</Label>
                <Select
                  value={forceOutcome}
                  onValueChange={e => setForceOutcome(e as any)}
                  aria-label='Forçar resultado do pagamento'
                >
                  <SelectTrigger className='w-[180px]'>
                    <SelectValue placeholder='Select a fruit' />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Resultado forçado</SelectLabel>
                      <SelectItem value='approve'>Aprovar</SelectItem>
                      <SelectItem value='fail'>Falhar</SelectItem>
                      <SelectItem value='expire'>Expirar</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
                <p className='mt-1 text-xs text-neutral-400'>
                  Define o resultado final sem aleatoriedade.
                </p>
              </div>
              <div className='flex items-center justify-center gap-2 sm:justify-end'>
                <Button onClick={() => setStep(1)}>Voltar</Button>
                <Button onClick={handleContinueFromStep3} variant='default'>
                  Continuar
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {step === 3 && (
        <Card>
          <CardHeader>
            <CardTitle>Revisão do pedido</CardTitle>
          </CardHeader>
          <CardContent className='space-y-8'>
            <ul className='space-y-2 text-sm'>
              {items.map(i => (
                <li key={i.id} className='flex justify-between'>
                  <span>
                    {i.qty}× {i.name}
                  </span>
                  <span>R$ {((i.price * i.qty) / 100).toFixed(2)}</span>
                </li>
              ))}
            </ul>
            <div className='border-muted-foreground flex justify-between border-t pt-3'>
              <span>Total</span>
              <strong>R$ {(total / 100).toFixed(2)}</strong>
            </div>
          </CardContent>
          <CardFooter className='flex justify-end gap-2'>
            <Button
              onClick={() => setStep(2)}
              variant='destructive'
              className='min-w-25'
            >
              Voltar
            </Button>
            <Button
              disabled={processing}
              onClick={() => {
                handleConfirm();
              }}
              variant='confirm'
              className='min-w-25'
            >
              {processing ? 'Processando...' : 'Confirmar'}
            </Button>
          </CardFooter>
        </Card>
      )}

      {step === 4 && (
        <Card role='status' aria-live='polite'>
          <CardContent className='space-y-8'>
            <p className='text-muted-foreground text-sm'>
              Intent: {intentId && <Badge>{intentId}</Badge>}
            </p>
            {status === 'idle' && ''}
            {status === 'processing' && <p>Processando…</p>}
            <div className='flex items-center justify-center gap-2'>
              {status === 'paid' && (
                <section className='space-y-5 text-center'>
                  <div className='text-6xl'>🎉</div>
                  <h1 className='text-2xl font-semibold text-emerald-400'>
                    Pagamento aprovado
                  </h1>
                  <p className=''>Seu pedido foi confirmado com sucesso.</p>
                  <Link
                    href='/catalog'
                    className={buttonVariants({ variant: 'outline' })}
                  >
                    Voltar ao catálogo
                  </Link>
                </section>
              )}
              {status === 'failed' && (
                <section className='space-y-5 text-center'>
                  <div className='text-6xl'>❌</div>
                  <h1 className='text-2xl font-semibold text-red-400'>
                    Pagamento falhou
                  </h1>
                  <p className=''>Verifique os dados e tente novamente.</p>
                  <Button
                    onClick={() => {
                      setStep(2);
                    }}
                  >
                    Tentar novamente
                  </Button>
                </section>
              )}
              {status === 'expired' && (
                <section className='space-y-5 text-center'>
                  <div className='text-6xl'>⏰</div>
                  <h1 className='text-2xl font-semibold text-yellow-300'>
                    Pagamento expirou
                  </h1>
                  <p className=''>O tempo de pagamento foi excedido.</p>
                  <Button
                    onClick={() => {
                      setStep(2);
                    }}
                  >
                    Gerar novo pagamento
                  </Button>
                </section>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </section>
  );
}
