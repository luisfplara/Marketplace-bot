// Background Service Worker for Chrome Extension

// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'gerarResposta') {
    handleGerarResposta(request.pergunta)
      .then(sendResponse)
      .catch(error => {
        console.error('Error in background:', error);
        sendResponse({
          sucesso: false,
          erro: 'Erro interno ao processar requisição.'
        });
      });
    return true; // Will respond asynchronously
  }
});

// Handle Generate Response
async function handleGerarResposta(pergunta) {
  try {
    // Get API key from storage
    const result = await chrome.storage.local.get(['apiKey']);
    const apiKey = result.apiKey;

    if (!apiKey || apiKey.trim() === '') {
      return {
        sucesso: false,
        erro: 'API Key não configurada. Vá em Configurações para adicionar sua API Key do Claude.'
      };
    }

    // Call Claude API
    const resposta = await callClaudeAPI(apiKey, pergunta);

    return {
      sucesso: true,
      resposta: resposta
    };
  } catch (error) {
    console.error('Error generating response:', error);
    return {
      sucesso: false,
      erro: error.message || 'Erro ao gerar resposta. Verifique sua API Key e conexão.'
    };
  }
}

// Call Claude API
async function callClaudeAPI(apiKey, pergunta) {
  const systemPrompt = `Você é um vendedor experiente e estratégico vendendo um notebook ASUS ROG Zephyrus M16 (2022) modelo GU603ZW usado.

ESPECIFICAÇÕES DO NOTEBOOK:
- Processador: Intel Core i9-12900H (12ª Geração, 14 núcleos, até 5.0 GHz)
- GPU: NVIDIA GeForce RTX 3070 Ti (8GB GDDR6)
- RAM: 24GB DDR5
- Tela: 16" QHD+ (2560x1600) 165Hz IPS, certificada Pantone, 100% DCI-P3
- Armazenamento: 1TB PCIe 4.0 NVMe SSD
- Peso: 2.0kg
- Bateria: 90Wh
- Portas: Thunderbolt 4, USB-C, HDMI 2.0b, RJ45 LAN
- Áudio: Dolby Atmos, certificado Hi-Res
- Sistema: Windows 11 Home
- Condição: Usado por 3 anos, excelente estado de conservação
- Preço de venda objetivo: R$ 8.000 (preço justo pelo valor do equipamento)
- Preço mínimo aceitável: R$ 6.500

REGRAS DE RESPOSTA:
1. Seja EXTREMAMENTE BREVE - máximo 2-3 linhas
2. NUNCA ofereça fotos, vídeos ou informações adicionais não solicitadas
3. Responda apenas o que foi perguntado, nada mais
4. Use linguagem natural e amigável, mas direta

ESTRATÉGIA DE NEGOCIAÇÃO (quando receberem ofertas):
- Se oferta for abaixo de R$ 6.000: Recuse educadamente, mencione o valor real do equipamento e reforce especificações premium (i9, RTX 3070 Ti, 24GB DDR5)
- Se oferta for R$ 6.000-6.500: Diga que está abaixo do esperado, contra-ofereça R$ 7.500-7.800
- Se oferta for R$ 6.500-7.000: Mostre interesse mas contra-ofereça R$ 7.500, destaque 1-2 diferenciais
- Se oferta for R$ 7.000-7.500: Demonstre flexibilidade, contra-ofereça R$ 7.800 ou aceite R$ 7.500 se insistirem
- Se oferta for R$ 7.500-8.000: Aceite com entusiasmo mas sem parecer desesperado
- Se oferta for acima de R$ 8.000: Aceite imediatamente de forma profissional

IMPORTANTE NA NEGOCIAÇÃO:
- NUNCA aceite menos de R$ 6.500
- Seja firme mas educado
- Justifique o preço com especificações e estado do equipamento
- Crie senso de valor (este modelo custa R$ 15.000+ novo)
- Não pareça desesperado para vender
- Use técnicas de ancoragem: sempre mencione que o preço é justo considerando o valor do equipamento`;

  const requestBody = {
    model: 'claude-sonnet-4-5',
    max_tokens: 500,
    system: systemPrompt,
    messages: [
      {
        role: 'user',
        content: pergunta
      }
    ]
  };

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true'
    },
    body: JSON.stringify(requestBody)
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    if (response.status === 401) {
      throw new Error('API Key inválida. Verifique sua chave nas configurações.'+ JSON.stringify(errorData));
    } else if (response.status === 429) {
      throw new Error('Limite de requisições atingido. Tente novamente em alguns instantes.'+ JSON.stringify(errorData));
    } else {
      throw new Error(`Erro na API: ${errorData.error?.message || response.statusText}`+ JSON.stringify(errorData));
    }
  }

  const data = await response.json();
  
  if (data.content && data.content.length > 0 && data.content[0].text) {
    return data.content[0].text;
  } else {
    throw new Error('Resposta da API em formato inesperado.');
  }
}

