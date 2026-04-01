# Nutrição com Stefany - Site

Site profissional da nutricionista Stefany Savelli.

## 📸 Imagens do Site

**IMPORTANTE:** As fotos precisam estar na pasta `/public/` (não em `/src/imports/`):

- `/public/logo.jpeg` - Logo da nutricionista
- `/public/perfil.jpeg` - Foto de perfil da Stefany

### Como adicionar as fotos:

1. Copie o arquivo `logo.jpeg` para a pasta `/public/`
2. Copie o arquivo `perfil.jpeg` para a pasta `/public/`

**Nota:** A pasta `/public/` é especial no Vite - todos os arquivos nela são servidos diretamente e funcionam tanto em desenvolvimento quanto em produção (Vercel, Netlify, etc).

---

## Como rodar o projeto localmente

### Pré-requisitos
- Node.js (versão 18 ou superior)
- npm ou pnpm instalado

### Instalação

1. Clone o repositório:
```bash
git clone <url-do-repositorio>
cd <nome-da-pasta>
```

2. Instale as dependências:
```bash
npm install
```

ou se estiver usando pnpm:
```bash
pnpm install
```

### Executar o projeto

Para rodar o servidor de desenvolvimento:

```bash
npm run dev
```

ou

```bash
npm start
```

O site estará disponível em: `http://localhost:5173`

### Build para produção

Para criar a versão de produção:

```bash
npm run build
```

### Visualizar build de produção

```bash
npm run preview
```

## 🚀 Como Publicar o Site Online (Deploy)

### Opção 1: Vercel (Recomendado - GRÁTIS)

1. Crie uma conta em [vercel.com](https://vercel.com)
2. Instale o Vercel CLI:
   ```bash
   npm i -g vercel
   ```
3. Faça login:
   ```bash
   vercel login
   ```
4. Na pasta do projeto, execute:
   ```bash
   vercel
   ```
5. Siga as instruções e seu site estará online em minutos!

**OU use a interface web:**
1. Acesse [vercel.com](https://vercel.com)
2. Clique em "New Project"
3. Importe seu repositório do GitHub
4. Clique em "Deploy"
5. Pronto! Seu site estará no ar

### Opção 2: Netlify (GRÁTIS)

1. Crie uma conta em [netlify.com](https://netlify.com)
2. Arraste a pasta `dist` (depois de rodar `npm run build`) para o Netlify
3. Ou conecte seu repositório GitHub diretamente

### Opção 3: GitHub Pages (GRÁTIS)

1. No `package.json`, adicione:
   ```json
   "homepage": "https://seu-usuario.github.io/nome-repositorio"
   ```
2. Instale o gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```
3. Adicione no `package.json` nos scripts:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```
4. Execute:
   ```bash
   npm run deploy
   ```

## 📁 Estrutura do Projeto

- `/src/app/App.tsx` - Componente principal
- `/src/app/components/` - Componentes do site
  - `Navbar.tsx` - Barra de navegação
  - `NewHero.tsx` - Seção principal/hero
  - `About.tsx` - Seção sobre
  - `Services.tsx` - Seção de serviços
  - `NewPlans.tsx` - Seção de planos
  - `NewFooter.tsx` - Rodapé
- `/src/styles/` - Arquivos de estilo

## 🛠️ Tecnologias

- React 18
- Vite
- Tailwind CSS v4
- Lucide React (ícones)
- TypeScript

## 📝 Informações do Site

- **Nutricionista:** Stefany Savelli
- **CRN:** 78081/P
- **WhatsApp:** +55 16 99339-3108
- **Cores:** Verde e Branco
- **Design:** Moderno e Minimalista

## 📱 Funcionalidades

- Design responsivo (funciona em celular e desktop)
- Navegação suave entre seções
- Botões de WhatsApp com mensagens personalizadas para cada plano
- 3 planos disponíveis: Essencial (R$ 149), Premium (R$ 249), VIP (R$ 439)