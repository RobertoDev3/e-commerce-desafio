# 🛍️ **blueStore — Mock Checkout**

**E-commerce fictício** desenvolvido com **Next.js 16**, **Tailwind CSS v4**, **Zustand** e **Zod**, simulando um fluxo completo de compra — do login ao pagamento — com dados mockados e controle de sessão totalmente server-side.  
O projeto foi criado para demonstrar **boas práticas modernas de front-end**, **autenticação segura**, **validação de dados**, **estado global bem estruturado** e **experiência fluida de checkout**.

---

## 🎬 **Prévia do Projeto**

  <p>
    <em>Veja o fluxo completo de login → catálogo → checkout → pagamento em ação.</em>
  </p>

<p align="center">
  <img src="docs/capa.png" alt="Página inicial da blueStore com banner, benefícios e categorias" width="900" />
</p>

<div align="center">
  <h3>
  💻 Para acessar a demo hospedada na vercel, clique no link abaixo:
  </h3>

➡️ **[Acesse a Demo ao Vivo](https://e-commerce-desafio.vercel.app/)**

</div>

<div align="center">
  <h3>🎥 Demonstração do Projeto por video</h3>

➡️ **[Assista ao vídeo no YouTube](https://youtu.be/rbQiTLtaFlU)**

</div>

---

## 🚀 **Tecnologias Utilizadas**

| Categoria              | Tecnologias                                                                       |
| ---------------------- | --------------------------------------------------------------------------------- |
| **Framework**          | [Next.js 16](https://nextjs.org/)                                                 |
| **Estilização**        | [Tailwind CSS v4](https://tailwindcss.com/) + [Shadcn/UI](https://ui.shadcn.com/) |
| **Estado Global**      | [Zustand](https://zustand-demo.pmnd.rs/)                                          |
| **Validação**          | [Zod](https://zod.dev/)                                                           |
| **Feedbacks / Toasts** | [Sonner](https://sonner.emilkowal.ski/)                                           |
| **Navegação**          | Next.js App Router                                                                |
| **QR Code**            | [next-qrcode](https://www.npmjs.com/package/next-qrcode)                          |
| **Simulação de API**   | Funções mockadas no lado do servidor                                              |

---

## 🧱 **Arquitetura do Projeto**

```
src/
 ├─ app/
 │   ├─ layout.tsx            → Layout raiz (AuthInitializer, Nav, Toaster)
 │   ├─ page.tsx              → Página inicial (banner, categorias e destaques)
 │   ├─ catalog/              → Catálogo com filtro por categoria e ordenação
 │   ├─ cart/                 → Carrinho com miniaturas e resumo do pedido
 │   ├─ login/                → Página de login
 │   ├─ checkout/             → Rota protegida (verificação server-side)
 │   └─ ...
 │
 ├─ components/
 │   ├─ ui/                   → Botões, Inputs, Cards, Stepper etc. (Shadcn)
 │   ├─ nav.tsx               → Navbar com login/logout
 │   ├─ product-card.tsx      → Card de produto com foto, categoria e compra
 │   └─ auth-initializer.tsx  → Sincroniza sessão do servidor com Zustand
 │
 ├─ lib/
 │   ├─ session.ts            → Autenticação e sessão server-side (cookies HTTP)
 │   ├─ mockApi.ts            → Simulação de pagamentos
 │   ├─ products.ts           → Produtos, categorias, fotos e descrições
 │   └─ schemas/              → Schemas de validação (Zod)
 │
 ├─ store/
 │   ├─ auth.ts               → Estado global de autenticação
 │   ├─ cart.ts               → Estado global do carrinho
 │   └─ checkout.ts           → Controle de fluxo do checkout
 │
 ├─ styles/
 │   └─ globals.css           → Tailwind + variáveis de tema
 │
 └─ public/
     └─ products/             → Fotos dos produtos em WebP (Pixabay)
```

---

## **Vitrine e Catálogo**

- Página inicial com banner, faixa de benefícios, atalhos por categoria e produtos em destaque;
- Catálogo com **filtro por categoria** (vestuário, acessórios, periféricos e papelaria) e **ordenação por preço**, ambos guardados na URL (`/catalog?categoria=perifericos&ordem=menor-preco`), então dá para compartilhar o link já filtrado;
- Cards com foto, categoria e descrição; no desktop a foto ganha um zoom leve e o botão de compra aparece no hover (em telas touch o botão fica sempre visível);
- Miniaturas dos produtos no carrinho, no resumo e na revisão do checkout;
- Imagens servidas com `next/image` a partir de arquivos WebP otimizados.

### Fotos

As fotos dos produtos e do banner são do banco de imagens gratuito [Pixabay](https://pixabay.com), usadas sob a Pixabay Content License (uso comercial permitido, sem atribuição obrigatória). Autor e link de cada foto estão em [`CREDITOS.md`](CREDITOS.md).

---

## 🔐 **Autenticação Server-Side**

O sistema de autenticação foi totalmente movido para o **lado do servidor**, garantindo segurança e persistência:

- As sessões são controladas por cookies **HTTP-only** gerados no servidor;
- A função `getSession()` é usada em **layouts protegidos**, validando a sessão antes da renderização;
- O cliente sincroniza o estado com o **Zustand** via `AuthInitializer`;
- Usuários não logados são redirecionados automaticamente para `/login`.

### ⚠️ Limitações (importante para avaliadores)

Este projeto é **100% mock**, sem banco de dados real. Em ambientes **serverless** (como a Vercel), cada instância do servidor possui sua **própria memória isolada**.

- **Cold starts**, **redeploys** ou **requisições feitas em diferentes regiões** podem “resetar” o `Map` em memória.
- Como resultado, o cookie de sessão (`session`) pode continuar existindo, mas o **cadastro do usuário** pode ter sido perdido.
- Nesses casos, o login pode falhar exibindo **"Usuário não encontrado"**, mesmo que o usuário já tenha se registrado antes.

> 💡 Em ambiente **local (dev)** isso **não acontece**, pois há apenas um processo ativo — os cadastros permanecem na memória enquanto o servidor estiver rodando. Ao reiniciar o servidor, os dados são apagados, o que é **comportamento esperado** para um ambiente mock.

---

## 💳 **Checkout Simulado**

O fluxo de checkout é totalmente funcional e simula uma compra real:

- 🧾 Escolha de método de pagamento (`pix`, `cartão`, `boleto`);
- 💬 Validação de formulário com **Zod**;
- 📱 Geração de **QR Code PIX**;
- 🔁 Passos controlados com **Stepper dinâmico**;
- 💸 Simulação de pagamento com feedback visual via **Sonner toast**.

---

## 🧠 **Gerenciamento de Estado**

Cada contexto do app possui seu próprio estado em **Zustand**, de forma isolada e performática:

- `useAuth`: controla a autenticação e sincroniza sessão com o servidor;
- `useCart`: gerencia produtos adicionados e subtotal;
- `useCheckout`: controla o fluxo de pagamento e status de compra.

O design modular permite escalar o projeto facilmente — por exemplo, adicionando novos métodos de pagamento ou integração com API real.

---

## 🧩 **Principais Recursos**

✅ Autenticação 100% server-side  
✅ Proteção de rotas segura (`getSession`)  
✅ Checkout completo e dinâmico  
✅ Mock de pagamentos com feedback em tempo real  
✅ Estado global com persistência e separação por contexto  
✅ UI moderna e responsiva (Tailwind + Shadcn)  
✅ Simulação de QR Code PIX  
✅ Validação de dados com Zod  
✅ Navegação otimizada (Next.js App Router)  
✅ 100% responsivo e acessível

---

## 🧪 **Como Rodar o Projeto**

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/e-commerce-desafio.git

# Acesse o diretório
cd e-commerce-desafio

# Instale as dependências
npm install

# Rode o servidor de desenvolvimento
npm run dev

# Acesse: http://localhost:3000
```

> Não há conta de teste fixa: os usuários ficam em memória. Use **Criar conta** na tela de login antes de ir para o checkout. Defina `AUTH_SECRET` no arquivo `.env` (qualquer texto longo e aleatório).

---

## 👨‍💻 **Autor**

**Roberto Teixeira**  
Front-end Developer | React • Next.js • Tailwind  
💼 [GitHub](https://github.com/RobertoDev3) • 🎨 [Portfólio](https://github.com/RobertoDev3) • 💬 [LinkedIn](https://linkedin.com/in/robertotda)

---

## 🧾 **Licença**

Este projeto é open-source sob a licença **MIT**.  
Sinta-se livre para usar, estudar e adaptar — mantendo os créditos ao autor.
