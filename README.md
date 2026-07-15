# Pintare Acabamentos

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16.2.10-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/Tailwind-4.x-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Framer%20Motion-12.x-ff0088?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion" />
</p>

Uma landing page moderna e premium para a Pintare Acabamentos, construída com Next.js, TypeScript e Tailwind CSS. O projeto tem como objetivo apresentar a marca com uma experiência visual sofisticada, navegação fluida, animações suaves e uma identidade visual forte voltada para pintura residencial e comercial de alto padrão.

---

## 🎯 Objetivo

Apresentar a Pintare Acabamentos como uma empresa de referência em acabamento e pintura, destacando:

- profissionalismo e atenção aos detalhes;
- soluções para projetos residenciais e comerciais;
- uma experiência de navegação elegante e responsiva;
- um fluxo claro para contato e solicitação de orçamento.

---

## ✨ O que a aplicação oferece

A interface é composta por uma landing page com as seguintes seções principais:

- hero com posicionamento de marca e chamada principal;
- seção “Sobre a Pintare” com mensagem institucional;
- listagem de serviços oferecidos;
- diferenciais da empresa;
- galeria de projetos com cards interativos;
- depoimentos de clientes;
- CTA final para solicitação de orçamento;
- footer com informações de contato e redes sociais.

---

## 🖼️ Demonstração

Em breve serão adicionadas capturas e/ou vídeos de demonstração. A aplicação já está preparada para exibir uma experiência visual consistente em desktop e mobile.

---

## 🛠️ Tecnologias utilizadas

| Categoria            | Tecnologia                                       |
| -------------------- | ------------------------------------------------ |
| Framework            | Next.js 16.2.10                                  |
| Linguagem            | TypeScript                                       |
| Estilização          | Tailwind CSS 4                                   |
| Animações            | Framer Motion                                    |
| Componentes UI       | shadcn/ui-inspired patterns + componentes locais |
| Ícones               | lucide-react, react-icons                        |
| Utilitários          | clsx, tailwind-merge, class-variance-authority   |
| Formatação/qualidade | Biome                                            |

---

## 🧱 Arquitetura do projeto

O projeto segue a estrutura de uma aplicação Next.js com App Router, organizada em componentes reutilizáveis e um CSS global centralizado.

### Arquitetura geral

- App Router do Next.js para definir a página inicial e o layout raiz.
- Componentização de interface em módulos independentes por seção.
- Estilos base definidos em [src/app/globals.css](src/app/globals.css).
- Fontes otimizadas carregadas via `next/font/google` em [src/app/layout.tsx](src/app/layout.tsx).
- Utilitários de classe para composição de variantes de botões em [src/lib/utils.ts](src/lib/utils.ts).

---

## 📁 Estrutura de diretórios

```text
src/
  app/
    globals.css
    layout.tsx
    page.tsx
  components/
    about.tsx
    cta-final.tsx
    differentials.tsx
    footer.tsx
    gallery.tsx
    header.tsx
    hero.tsx
    mobile-menu.tsx
    nav-link.tsx
    paint-divider.tsx
    services.tsx
    testimonials.tsx
    ui/
      button.tsx
  lib/
    utils.ts
```

---

## ✅ Funcionalidades principais

- Landing page institucional completa e navegável.
- Header fixo com menu desktop e menu mobile animado.
- Animações de entrada e hover com transições suaves.
- Seção visual com destaque para identidade da marca.
- Botões reutilizáveis com variantes e estilos consistentes.
- Layout responsivo para diferentes tamanhos de tela.
- Uso de paleta customizada com tons de vinho, magenta, verde e creme.

---

## ⚙️ Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- Node.js 20+ (ou versão compatível com Next.js 16)
- npm, pnpm, yarn ou bun

---

## 🚀 Instalação

Clone o repositório:

```bash
git clone https://github.com/FelipeFernandes7/pintare.git
cd pintare
```

Instale as dependências:

```bash
npm install
```

---

## 🔧 Configuração do ambiente

Atualmente, o projeto não depende de variáveis de ambiente para execução local. Caso futuras integrações sejam adicionadas, recomenda-se criar um arquivo `.env.local` com as variáveis necessárias.

Exemplo:

```env
# .env.local
NEXT_PUBLIC_APP_NAME=Pintare
```

---

## ▶️ Como executar em desenvolvimento

```bash
npm run dev
```

A aplicação estará disponível em:

```text
http://localhost:3000
```

---

## 🏗️ Como gerar a versão de produção

```bash
npm run build
```

Para iniciar a versão compilada:

```bash
npm run start
```

---

## 📜 Scripts disponíveis

```json
"scripts": {
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "lint": "biome check",
  "format": "biome format --write"
}
```

---

## 🎨 Estilo e experiência de interface

O projeto foi pensado para oferecer uma identidade visual premium e sofisticada. Entre os pontos mais importantes:

- paleta personalizada inspirada em acabamentos e materiais;
- uso de tipografia elegante para headlines e textos;
- animações sutis para gerar sensação de refinamento;
- foco em contraste, espaçamento e hierarquia visual;
- comportamento responsivo para garantir consistência em telas menores.

### Temas claro e escuro

A estrutura já contempla suporte a variantes para tema claro/escuro em componentes como header e menu mobile, com uso de classes condicionais compatíveis com o Tailwind CSS moderno.

---

## 🧩 Organização dos componentes

Os componentes foram organizados por responsabilidade:

- layout e navegação: header, mobile-menu, nav-link;
- conteúdo institucional: about, services, differentials, testimonials;
- ação de conversão: cta-final;
- contato e fechamento: footer;
- abstrações reutilizáveis: button e paint-divider.

Essa separação facilita manutenção, reutilização e evolução do projeto.

---

## 🧪 Boas práticas adotadas

- componentes modulares e reutilizáveis;
- uso de TypeScript para maior segurança e legibilidade;
- estilização centralizada e consistente com Tailwind CSS;
- separação entre lógica de apresentação e estrutura de conteúdo;
- animações leves e orientadas à experiência do usuário;
- uso de App Router do Next.js para arquitetura escalável.

---

## 🚧 Possíveis melhorias futuras

- adicionar galeria real com imagens e conteúdo dinâmico;
- integrar formulário de orçamento funcional;
- conectar contatos e redes sociais a uma base de dados ou CMS;
- otimizar desempenho com imagens locais otimizadas;
- expandir suporte a SEO avançado e dados estruturados.

---

## 📄 Licença

Este projeto é privado e destinado à apresentação da marca Pintare Acabamentos. Consulte o proprietário antes de reutilizar ou redistribuir o código.

---

## 👤 Desenvolvedor

Projeto desenvolvido por Felipe Fernandes.

Para mais informações ou colaboração, entre em contato via GitHub ou pelo repositório associado.
