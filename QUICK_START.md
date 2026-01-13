# 🚀 Quick Start Guide - Respondedor Marketplace

## ⚡ Instalação Rápida (3 minutos)

### Passo 1: Obter API Key do Claude (2 minutos)

1. Acesse: https://console.anthropic.com
2. Faça login/cadastro
3. Clique em "API Keys" no menu
4. Crie uma nova chave
5. **Copie a chave** (começa com `sk-ant-...`)

### Passo 2: Instalar no Chrome (1 minuto)

1. Abra o Chrome
2. Digite na barra: `chrome://extensions/`
3. Ative o **"Modo do desenvolvedor"** (toggle no canto superior direito)
4. Clique em **"Carregar sem compactação"**
5. Selecione a pasta deste projeto
6. ✅ Extensão instalada! (aparecerá como "🤖 Respondedor Marketplace")

### Passo 3: Configurar (30 segundos)

1. Clique no ícone da extensão na barra do Chrome
2. Clique em "⚙️ Configurar API Key"
3. Cole sua API Key do Claude
4. Clique em "Salvar Configurações"
5. ✅ Pronto para usar!

---

## 💡 Como Usar

### Uso Básico:

1. **Copie** uma pergunta do Facebook Marketplace
2. **Clique** no ícone da extensão
3. **Cole** a pergunta no campo
4. **Clique** em "🤖 Gerar Resposta com IA"
5. **Aguarde** 3-5 segundos
6. **Copie** a resposta gerada
7. **Cole** no Facebook Marketplace

### Recursos Avançados:

- **Editar respostas**: Clique em "✏️ Editar" para modificar antes de usar
- **Salvar no histórico**: Clique em "💾 Salvar" após editar
- **Reusar histórico**: Clique em qualquer item do histórico para recarregar
- **Copiar rapidamente**: Clique em "📋 Copiar" para copiar para área de transferência

---

## 🔧 Solução de Problemas

### ❌ "API Key não configurada"
→ Vá em Configurações e adicione sua API Key

### ❌ "API Key inválida"  
→ Verifique se copiou a chave completa (começa com `sk-ant-`)

### ❌ Extensão não aparece
→ Procure por "🤖 Respondedor Marketplace" na lista de extensões

### ❌ "Limite de requisições atingido"
→ Aguarde alguns minutos ou verifique seu plano na Anthropic

### ❌ Resposta muito genérica
→ Seja mais específico na pergunta

---

## 📊 Estrutura de Arquivos

```
respondedor-marketplace/
├── 📄 manifest.json          ← Configuração principal
├── 🎨 popup.html/js/css      ← Interface do usuário
├── ⚙️ options.html/js        ← Página de configurações
├── 🔧 background.js          ← Comunicação com API
├── 📱 content.js             ← Script Facebook (futuro)
├── 📖 README.md              ← Documentação completa
├── 🚀 QUICK_START.md         ← Este arquivo
└── 📦 PROJECT_SUMMARY.md     ← Resumo do projeto
```

---

## 🎯 Próximos Passos

Após instalar e configurar:

1. ✅ Teste com uma pergunta simples: "O notebook está funcionando bem?"
2. ✅ Verifique o histórico salvando algumas respostas
3. ✅ Personalize as respostas editando se necessário
4. ✅ Use no Facebook Marketplace com compradores reais

---

## 🆘 Precisa de Ajuda?

- 📖 Leia o [README.md](README.md) completo
- 📦 Veja [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) para visão geral do projeto

---

## ⚠️ Importante

- ✅ Mantenha sua API Key em segredo
- ✅ Não compartilhe sua chave com ninguém
- ✅ Monitore seu uso na Anthropic Console
- ✅ A API do Claude tem custos (verifique pricing)

---

**🎉 Pronto! Agora você pode responder perguntas automaticamente com IA!**

*Desenvolvido para vendedores do Facebook Marketplace*

