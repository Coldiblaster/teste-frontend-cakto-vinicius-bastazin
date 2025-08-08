# Teste Front-End Cakto - Vinicius Bastazin

## 📚 Índice

- [Teste Front-End Cakto - Vinicius Bastazin](#teste-front-end-cakto---vinicius-bastazin)
  - [📚 Índice](#-índice)
  - [📌 Introdução](#-introdução)
  - [💡 Decisões Técnicas](#-decisões-técnicas)
  - [🛠️ Funcionalidades](#️-funcionalidades)
  - [🌍 Deploy online](#-deploy-online)
  - [⚠️ Pré-requisitos](#️-pré-requisitos)
    - [▶️ Como rodar](#️-como-rodar)
    - [📦 Análise de bundle](#-análise-de-bundle)
  - [🚀 Resposta Bônus: Como aumentar a conversão do checkout?](#-resposta-bônus-como-aumentar-a-conversão-do-checkout)
  - [:open_file_folder: Languages and dependencies](#open_file_folder-languages-and-dependencies)

---

## 📌 Introdução

Mini-checkout desenvolvido para o desafio técnico da Cakto, simulando o fluxo real de compra de um curso digital.
Foco total em UX mobile-first, validações robustas, cálculo dinâmico de taxas, parcelamento inteligente e destaque para o PIX (maior conversão).
Código pronto para manutenção, extensão e altamente acessível.

---

## 💡 Decisões Técnicas

- Estrutura com **React + Next.js** e **TypeScript** (tipagem forte e escalabilidade), facilitando SSR/SSG e performance.
- Formulário com **React Hook Form** + **Zod**: validação declarativa, feedback imediato, regras centralizadas.
- UI 100% em **TailwindCSS** (com shadcn/ui), garantindo design consistente, responsivo e fácil de customizar.
- Lógica de cálculo de taxas/parcelas separada em utils, com tipos explícitos para manutenção e testes.
- Aplicação de **Acessibilidade (A11Y)**, micro-interações, animações e otimização de bundle (incluindo sugestões para uso de bundle analyzer).
- Componentização clara e reutilizável: tudo pronto para expansão de features, novos métodos de pagamento e integrações futuras.

---

## 🛠️ Funcionalidades

- Checkout validado (e-mail, CPF, método de pagamento, parcelas)
- Cálculo automático de taxas por método (PIX/cartão, parcelado ou à vista)
- Seleção de 1x até 12x no cartão (com taxas extras progressivas)
- Resumo do pedido com valores dinâmicos (total, taxa, valor líquido)
- Destaque visual e de economia para o PIX
- UX responsiva/mobile-first, loading state no submit e feedback visual instantâneo
- Acessibilidade garantida com labels, feedback e navegação por teclado

---

## 🌍 Deploy online

Acesse a versão publicada e pronta pra testar:
[https://teste-frontend-cakto-vinicius-bastazin.vercel.app](https://teste-frontend-cakto-bastazin.vercel.app/checkout)

---

## ⚠️ Pré-requisitos

- [Git](https://git-scm.com)
- [Node.js + pnpm](https://nodejs.org/en/download) (ou npm/yarn)

### ▶️ Como rodar

```bash
# Clone o repositório
$ git@github.com:Coldiblaster/teste-frontend-cakto-vinicius-bastazin.git
# Entre na pasta
$ cd teste-frontend-cakto-vinicius-bastazin
# Instale as dependências
$ pnpm i
# Inicie a aplicação
$ pnpm dev
# Para acessar a aplicação acesse
$ http://localhost:3000/
```

---

### 📦 Análise de bundle

```bash
# Após seguir os passos anteriores pra rodar o projeto rode o seguinte comado:
$ pnpm run analyze
```

---

## 🚀 Resposta Bônus: Como aumentar a conversão do checkout?

Se eu tivesse mais tempo para evoluir este checkout e aumentar a conversão, investiria nas seguintes estratégias:

1. **Mobile-first real**
   Microinterações otimizadas pra mobile: foco automático, teclado numérico no CPF, validação instantânea sem travar digitação e botões maiores para toque. Menos atrito, mais compra no celular.

2. **Teste A/B e analytics**
   Variantes de layout, ordem dos campos e diferentes CTAs (“Finalizar Compra”), acompanhando via analytics qual formato gera mais finalizações.

3. **Sugestão inteligente de pagamento (Pix destacado)**
   Pix como opção default quando for mais vantajoso, badge animado e economia real sendo exibida com destaque (“Economize com Pix”).

4. **Barra de progresso ou etapas (“Falta só mais 1 passo!”)**
   Mostrar visualmente o quanto falta para concluir a compra, criando senso de avanço e diminuindo desistência.

5. **Redução de fricção**
   Autofill, login social (Google/Apple), feedback visual de erros sem reload, suporte pra navegação por teclado e validação instantânea.

6. **Envio de e-mail com link de recuperação caso abandone o checkout**
   Se o usuário abandonar, mandar um e-mail automático com link direto pro checkout salvo — recuperando possíveis vendas perdidas.

7. **Gatilhos de urgência e confiança**
   Badges de “últimas vagas”, “promoção por tempo limitado” e selos de segurança/SSL para reforçar confiança.

8. **Chat de dúvidas rápido/FAQ ao lado do checkout**
   Disponibilizar um chat instantâneo ou um FAQ acessível pra tirar dúvidas em tempo real e não perder vendas por insegurança.

9. **Testes de usabilidade e análise de funil**
   Analytics de abandono, mapas de calor e pesquisas rápidas para identificar gargalos e ajustar o fluxo em ciclos curtos.

Essas melhorias aumentam confiança, reduzem atrito e aceleram o fluxo de compra — tudo voltado pra conversão de verdade!

---

## :open_file_folder: Languages and dependencies

> ![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?style=for-the-badge&logo=typescript&logoColor=white)
> ![React](https://img.shields.io/badge/React-20232a?style=for-the-badge&logo=react&logoColor=61DAFB)
> ![Next.js](https://img.shields.io/badge/Next.js-000?style=for-the-badge&logo=nextdotjs&logoColor=white)
> ![TailwindCSS](https://img.shields.io/badge/TailwindCSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
> ![Zod](https://img.shields.io/badge/Zod-3178c6?style=for-the-badge&labelColor=white&logo=Zod&logoColor=black)
> ![React Hook Form](https://img.shields.io/badge/React%20Hook%20Form-EC5990?style=for-the-badge&logo=reacthookform&logoColor=white)
> ![shadcn/ui](https://img.shields.io/badge/shadcn--ui-black?style=for-the-badge)
> ![Lucide](https://img.shields.io/badge/Lucide-18181b?style=for-the-badge&logo=lucide&logoColor=white)
> ![Sonner](https://img.shields.io/badge/Sonner-8b5cf6?style=for-the-badge&logoColor=white)
> ![Radix UI](https://img.shields.io/badge/Radix--UI-0c0a09?style=for-the-badge&logoColor=white)
> ![pnpm](https://img.shields.io/badge/pnpm-F69220?style=for-the-badge&logo=pnpm&logoColor=white)

- **React 19** & **Next.js 15**
- **TypeScript** (tipagem estática)
- **TailwindCSS 4**
- **React Hook Form** & **Zod** (formulários/validação)
- **shadcn/ui** (componentes baseados em Radix)
- **Lucide-react** (ícones SVG)
- **Sonner** (toasts)
- **pnpm** (gerenciador de pacotes)
