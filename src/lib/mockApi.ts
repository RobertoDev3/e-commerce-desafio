export type PaymentParams = {
  method: 'pix' | 'card' | 'boleto';
  amount: number;
  force: 'approve' | 'fail' | 'expire';
};
export type SimResult = {
  intentId: string;
  simulatedMs: number;
  finalStatus: 'paid' | 'failed' | 'expired';
};

export async function simulatePayment(p: PaymentParams): Promise<SimResult> {
  // latência simulada de criação da intent
  await new Promise(r => setTimeout(r, 600));
  const intentId = `pi_${Math.random().toString(36).slice(2, 10)}`;
  const base = p.method === 'card' ? 1600 : p.method === 'pix' ? 2600 : 4000;
  let final: SimResult['finalStatus'];
  if (p.force === 'approve') final = 'paid';
  else if (p.force === 'fail') final = 'failed';
  else final = 'expired';
  return { intentId, simulatedMs: base, finalStatus: final };
}
