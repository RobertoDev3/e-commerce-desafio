# 🛍️ **blueStore — Mock Checkout**

**E-commerce fictício** desenvolvido com **Next.js 16**, **Tailwind CSS v4**, **Zustand** e **Zod**, simulando um fluxo completo de compra — do login ao pagamento — com dados mockados e controle de sessão totalmente server-side.  
O projeto foi criado para demonstrar **boas práticas modernas de front-end**, **autenticação segura**, **validação de dados**, **estado global bem estruturado** e **experiência fluida de checkout**.

---

## 🎬 **Prévia do Projeto**

<div align="center">
  <h3>🎥 Demonstração do Projeto</h3>
  <p>
    <em>Veja o fluxo completo de login → catálogo → checkout → pagamento em ação.</em>
  </p>

  <div style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; max-width: 100%; border-radius: 12px;">
    <iframe 
      src="https://www.youtube.com/embed/rbQiTLtaFlU" 
      title="E-commerce Desafio"
      frameborder="0" 
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
      allowfullscreen
      style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;">
    </iframe>
  </div>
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
 │   ├─ page.tsx              → Página inicial
 │   ├─ login/                → Página de login
 │   ├─ checkout/             → Rota protegida (verificação server-side)
 │   └─ ...
 │
 ├─ components/
 │   ├─ ui/                   → Botões, Inputs, Cards, Stepper etc. (Shadcn)
 │   ├─ nav.tsx               → Navbar com login/logout
 │   └─ auth-initializer.tsx  → Sincroniza sessão do servidor com Zustand
 │
 ├─ lib/
 │   ├─ session.ts            → Autenticação e sessão server-side (cookies HTTP)
 │   ├─ mockApi.ts            → Simulação de pagamentos e produtos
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
     └─ images/               → Logos e imagens
```

---

## 🔐 **Autenticação Server-Side**

O sistema de autenticação foi totalmente movido para o **lado do servidor**, garantindo segurança e persistência:

- As sessões são controladas por cookies **HTTP-only** gerados no servidor;
- A função `getSession()` é usada em **layouts protegidos**, validando a sessão antes da renderização;
- O cliente sincroniza o estado com o **Zustand** via `AuthInitializer`;
- Usuários não logados são redirecionados automaticamente para `/login`.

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

---

## 👨‍💻 **Autor**

**Roberto Teixeira**  
Front-end Developer | React • Next.js • Tailwind  
💼 [GitHub](https://github.com/RobertoDev3) • 🎨 [Portfólio](https://github.com/RobertoDev3) • 💬 [LinkedIn](https://linkedin.com/in/robertotda)

---

## 🧾 **Licença**

Este projeto é open-source sob a licença **MIT**.  
Sinta-se livre para usar, estudar e adaptar — mantendo os créditos ao autor.
