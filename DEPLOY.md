# GUIA RÁPIDO - Como colocar o site no ar

## ✅ MÉTODO MAIS FÁCIL: Vercel (5 minutos)

### Passo 1: Preparar o GitHub
1. Crie um repositório no GitHub (sem README)
2. No terminal do VS Code, execute:
```bash
git init
git add .
git commit -m "Site Nutrição Stefany Savelli"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git
git push -u origin main
```

### Passo 2: Fazer Deploy na Vercel
1. Acesse: https://vercel.com
2. Clique em "Sign Up" e escolha "Continue with GitHub"
3. Autorize a Vercel a acessar seus repositórios
4. Clique em "New Project"
5. Selecione o repositório do site
6. Clique em "Deploy" (não precisa mudar nada!)
7. Aguarde 2 minutos e pronto! ✨

### Seu site estará online com um endereço tipo:
`https://nutricao-stefany.vercel.app`

---

## 📱 Como Atualizar o Site Depois

Toda vez que você quiser atualizar algo no site:

1. Faça as mudanças no VS Code
2. No terminal, execute:
```bash
git add .
git commit -m "descrição da mudança"
git push
```
3. A Vercel atualiza automaticamente em 1 minuto! 🚀

---

## 🆘 Problemas Comuns

### "git não é reconhecido"
- Instale o Git: https://git-scm.com/download/win

### "Erro ao fazer push"
- Configure seu nome e email:
```bash
git config --global user.name "Seu Nome"
git config --global user.email "seu@email.com"
```

### "Página branca após deploy"
- Não se preocupe, funciona normal. As imagens do Figma só aparecem no ambiente de desenvolvimento.
- Para ter as imagens online, salve-as localmente na pasta `/public` e importe normalmente.

---

## 💡 DICA: Domínio Personalizado (Opcional)

Depois do deploy na Vercel, você pode:
1. Comprar um domínio (ex: stefanysavelli.com.br)
2. Na Vercel, vá em Settings > Domains
3. Adicione seu domínio personalizado
4. Siga as instruções para configurar o DNS
