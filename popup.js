// DOM Elements
const perguntaInput = document.getElementById('pergunta');
const respostaInput = document.getElementById('resposta');
const gerarBtn = document.getElementById('gerarBtn');
const copiarBtn = document.getElementById('copiarBtn');
const editarBtn = document.getElementById('editarBtn');
const salvarBtn = document.getElementById('salvarBtn');
const respostaSection = document.getElementById('respostaSection');
const errorSection = document.getElementById('errorSection');
const errorMsg = document.getElementById('errorMsg');
const copiadoMsg = document.getElementById('copiadoMsg');
const historicoDiv = document.getElementById('historico');

let isEditMode = false;
let currentQuestion = '';
let currentAnswer = '';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  loadHistory();
  setupEventListeners();
});

// Setup Event Listeners
function setupEventListeners() {
  gerarBtn.addEventListener('click', gerarResposta);
  copiarBtn.addEventListener('click', copiarResposta);
  editarBtn.addEventListener('click', toggleEditMode);
  salvarBtn.addEventListener('click', salvarHistorico);
}

// Generate Response
async function gerarResposta() {
  const pergunta = perguntaInput.value.trim();
  
  if (!pergunta) {
    showError('Por favor, insira uma pergunta.');
    return;
  }

  // Show loading state
  setLoadingState(true);
  hideError();
  respostaSection.style.display = 'none';

  try {
    // Send message to background script
    const response = await chrome.runtime.sendMessage({
      action: 'gerarResposta',
      pergunta: pergunta
    });

    if (response.sucesso) {
      currentQuestion = pergunta;
      currentAnswer = response.resposta;
      respostaInput.value = response.resposta;
      respostaSection.style.display = 'block';
      respostaInput.readOnly = true;
      editarBtn.textContent = '✏️ Editar';
      salvarBtn.style.display = 'none';
      isEditMode = false;
      
      // Salvar automaticamente no histórico
      await salvarNoHistorico(pergunta, response.resposta);
    } else {
      showError(response.erro || 'Erro ao gerar resposta.');
    }
  } catch (error) {
    console.error('Error:', error);
    showError('Erro ao comunicar com o serviço. Verifique sua API Key nas configurações.');
  } finally {
    setLoadingState(false);
  }
}

// Copy Response to Clipboard
async function copiarResposta() {
  try {
    await navigator.clipboard.writeText(respostaInput.value);
    copiadoMsg.style.display = 'block';
    setTimeout(() => {
      copiadoMsg.style.display = 'none';
    }, 2000);
  } catch (error) {
    showError('Erro ao copiar para área de transferência.');
  }
}

// Toggle Edit Mode
function toggleEditMode() {
  isEditMode = !isEditMode;
  
  if (isEditMode) {
    respostaInput.readOnly = false;
    respostaInput.focus();
    editarBtn.textContent = '❌ Cancelar';
    salvarBtn.style.display = 'inline-block';
  } else {
    respostaInput.readOnly = true;
    respostaInput.value = currentAnswer; // Restore original
    editarBtn.textContent = '✏️ Editar';
    salvarBtn.style.display = 'none';
  }
}

// Save to History (internal function)
async function salvarNoHistorico(pergunta, resposta, mostrarMensagem = false) {
  if (!pergunta || !resposta) {
    return;
  }

  try {
    // Get existing history
    const result = await chrome.storage.local.get(['historico']);
    let historico = result.historico || [];

    // Check if this exact Q&A already exists (avoid duplicates)
    const jaExiste = historico.some(item => 
      item.pergunta === pergunta && item.resposta === resposta
    );

    if (!jaExiste) {
      // Add new entry
      const novoItem = {
        id: Date.now(),
        pergunta: pergunta,
        resposta: resposta,
        data: new Date().toISOString()
      };

      historico.unshift(novoItem);

      // Keep only last 5
      historico = historico.slice(0, 5);

      // Save to storage
      await chrome.storage.local.set({ historico: historico });

      // Reload history display
      loadHistory();
    }

    // Show success message if requested
    if (mostrarMensagem) {
      copiadoMsg.textContent = '✅ Salvo no histórico!';
      copiadoMsg.style.display = 'block';
      setTimeout(() => {
        copiadoMsg.textContent = '✅ Copiado para a área de transferência!';
        copiadoMsg.style.display = 'none';
      }, 2000);
    }
  } catch (error) {
    console.error('Error saving history:', error);
    if (mostrarMensagem) {
      showError('Erro ao salvar no histórico.');
    }
  }
}

// Save to History (user action when editing)
async function salvarHistorico() {
  const pergunta = currentQuestion;
  const resposta = respostaInput.value.trim();

  if (!pergunta || !resposta) {
    showError('Pergunta e resposta não podem estar vazias.');
    return;
  }

  // Update current answer if edited
  currentAnswer = resposta;

  // Save to history
  await salvarNoHistorico(pergunta, resposta, true);

  // Exit edit mode
  isEditMode = false;
  respostaInput.readOnly = true;
  editarBtn.textContent = '✏️ Editar';
  salvarBtn.style.display = 'none';
}

// Load History
async function loadHistory() {
  try {
    const result = await chrome.storage.local.get(['historico']);
    const historico = result.historico || [];

    if (historico.length === 0) {
      historicoDiv.innerHTML = '<p class="empty-history">Nenhum histórico ainda</p>';
      return;
    }

    historicoDiv.innerHTML = '';
    
    historico.forEach(item => {
      const itemDiv = document.createElement('div');
      itemDiv.className = 'history-item';
      
      const dataFormatada = new Date(item.data).toLocaleString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      });

      itemDiv.innerHTML = `
        <div class="history-date">${dataFormatada}</div>
        <div class="history-question">${truncateText(item.pergunta, 60)}</div>
      `;

      itemDiv.addEventListener('click', () => {
        loadHistoryItem(item);
      });

      historicoDiv.appendChild(itemDiv);
    });
  } catch (error) {
    console.error('Error loading history:', error);
  }
}

// Load History Item
function loadHistoryItem(item) {
  currentQuestion = item.pergunta;
  currentAnswer = item.resposta;
  perguntaInput.value = item.pergunta;
  respostaInput.value = item.resposta;
  respostaSection.style.display = 'block';
  respostaInput.readOnly = true;
  editarBtn.textContent = '✏️ Editar';
  salvarBtn.style.display = 'none';
  isEditMode = false;
  hideError();
}

// Helper Functions
function setLoadingState(loading) {
  const btnText = gerarBtn.querySelector('.btn-text');
  const btnLoading = gerarBtn.querySelector('.btn-loading');
  
  if (loading) {
    btnText.style.display = 'none';
    btnLoading.style.display = 'inline';
    gerarBtn.disabled = true;
  } else {
    btnText.style.display = 'inline';
    btnLoading.style.display = 'none';
    gerarBtn.disabled = false;
  }
}

function showError(message) {
  errorMsg.textContent = message;
  errorSection.style.display = 'block';
}

function hideError() {
  errorSection.style.display = 'none';
}

function truncateText(text, maxLength) {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
}

