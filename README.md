# 🤖 Respondedor Marketplace

Extensão Chrome para responder perguntas automaticamente usando Claude IA da Anthropic.

## 📋 Descrição

Esta extensão ajuda vendedores do Facebook Marketplace a responder perguntas de compradores de forma rápida e profissional usando inteligência artificial. Especialmente configurada para vender um ASUS ROG Zephyrus M16 (2022).

## ✨ Funcionalidades

- ✅ Geração automática de respostas com Claude IA
- ✅ Histórico das últimas 5 conversas
- ✅ Edição de respostas antes de enviar
- ✅ Cópia rápida para área de transferência
- ✅ Interface em Português
- ✅ Configuração segura de API Key
- ✅ Design moderno e profissional

## 🚀 Instalação

### 1. Obter uma API Key do Claude

1. Acesse [console.anthropic.com](https://console.anthropic.com)
2. Faça login ou crie uma conta
3. Vá em "API Keys"
4. Crie uma nova API Key
5. Copie a chave (começará com `sk-ant-...`)

### 2. Instalar a Extensão

1. **Clone ou baixe este repositório**

2. **Carregar a extensão no Chrome**:
   - Abra o Chrome e vá para `chrome://extensions/`
   - Ative o "Modo do desenvolvedor" (canto superior direito)
   - Clique em "Carregar sem compactação"
   - Selecione a pasta do projeto
   - ✅ Extensão instalada! (aparecerá como "🤖 Respondedor Marketplace")

3. **Configurar a API Key**:
   - Clique no ícone da extensão na barra de ferramentas
   - Clique em "⚙️ Configurar API Key"
   - Cole sua API Key do Claude
   - Clique em "Salvar Configurações"

## 💻 Como Usar

### Passo 1: Copiar a Pergunta
Copie a pergunta do comprador no Facebook Marketplace.

### Passo 2: Gerar Resposta
1. Clique no ícone da extensão
2. Cole a pergunta no campo "Cole a pergunta do comprador"
3. Clique em "🤖 Gerar Resposta com IA"
4. Aguarde alguns segundos enquanto a IA processa

### Passo 3: Usar a Resposta
- **Copiar**: Clique em "📋 Copiar" para copiar a resposta
- **Editar**: Clique em "✏️ Editar" para modificar a resposta
- **Salvar**: Após editar, clique em "💾 Salvar" para adicionar ao histórico

### Passo 4: Histórico
- As últimas 5 conversas ficam salvas no histórico
- Clique em qualquer item do histórico para recarregar

## 🛠️ Estrutura do Projeto

```
respondedor-marketplace/
├── manifest.json          # Configuração da extensão
├── popup.html            # Interface principal
├── popup.js              # Lógica do popup
├── background.js         # Service worker (API calls)
├── options.html          # Página de configurações
├── options.js            # Lógica das configurações
├── styles.css            # Estilos globais
├── content.js            # Script para Facebook (futuro)
├── README.md             # Este arquivo
├── QUICK_START.md        # Guia de instalação rápida
└── PROJECT_SUMMARY.md    # Resumo do projeto
```

## 🔒 Segurança

- A API Key é armazenada localmente no navegador (chrome.storage.local)
- Nunca é enviada para servidores externos (exceto Anthropic)
- ⚠️ **Importante**: Esta extensão usa acesso direto do navegador à API (`anthropic-dangerous-direct-browser-access: true`)
- **Recomendação**: Use apenas para projetos pessoais, não exponha sua API Key
- Use em modo de desenvolvedor por sua própria conta e risco

## 📱 Especificações do Notebook

A IA está configurada para vender:

**ASUS ROG Zephyrus M16 (2022) - GU603ZW**
- Processador: Intel Core i9-12900H (12ª Gen, 14 núcleos, até 5.0 GHz)
- GPU: NVIDIA GeForce RTX 3070 Ti (8GB GDDR6)
- RAM: 24GB DDR5
- Tela: 16" QHD+ (2560x1600) 165Hz IPS, Pantone, 100% DCI-P3
- Armazenamento: 1TB PCIe 4.0 NVMe SSD
- Peso: 2.0kg
- Bateria: 90Wh
- Portas: Thunderbolt 4, USB-C, HDMI 2.0b, RJ45 LAN
- Áudio: Dolby Atmos, Hi-Res
- Sistema: Windows 11 Home
- Condição: Usado por 3 anos
- Preço: R$ 5.500 - R$ 7.500

## 🔧 Customização

Para adaptar para outro produto:

1. Abra `background.js`
2. Modifique o `systemPrompt` com as especificações do seu produto
3. Ajuste o preço e condições conforme necessário
4. Recarregue a extensão

## ❓ Problemas Comuns

### "API Key não configurada"
- Vá em Configurações e adicione sua API Key do Claude

### "API Key inválida"
- Verifique se a chave começa com `sk-ant-`
- Gere uma nova chave em console.anthropic.com

### "Limite de requisições atingido"
- Aguarde alguns minutos antes de tentar novamente
- Verifique seu plano na Anthropic

### Extensão não aparece
- Recarregue a extensão em chrome://extensions/
- Procure por "🤖 Respondedor Marketplace" na lista
- Fixe a extensão clicando no ícone de alfinete

## 📄 Licença

Este projeto é fornecido como está para uso pessoal.

## 🤝 Contribuições

Sinta-se livre para melhorar e adaptar conforme sua necessidade!

---

**Desenvolvido com ❤️ para vendedores do Marketplace**

