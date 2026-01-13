// Options page logic

const apiKeyInput = document.getElementById('apiKey');
const optionsForm = document.getElementById('optionsForm');
const successMessage = document.getElementById('successMessage');

// Load saved API key on page load
document.addEventListener('DOMContentLoaded', loadApiKey);

// Handle form submission
optionsForm.addEventListener('submit', saveApiKey);

// Load API Key from storage
async function loadApiKey() {
  try {
    const result = await chrome.storage.local.get(['apiKey']);
    if (result.apiKey) {
      apiKeyInput.value = result.apiKey;
    }
  } catch (error) {
    console.error('Error loading API key:', error);
  }
}

// Save API Key to storage
async function saveApiKey(event) {
  event.preventDefault();

  const apiKey = apiKeyInput.value.trim();

  if (!apiKey) {
    alert('Por favor, insira uma API Key válida.');
    return;
  }

  // Basic validation for Claude API key format
  if (!apiKey.startsWith('sk-ant-')) {
    const confirmSave = confirm('A API Key não parece estar no formato correto (deveria começar com "sk-ant-"). Deseja salvar mesmo assim?');
    if (!confirmSave) {
      return;
    }
  }

  try {
    await chrome.storage.local.set({ apiKey: apiKey });
    
    // Show success message
    successMessage.style.display = 'block';
    
    // Hide success message after 2 seconds
    setTimeout(() => {
      successMessage.style.display = 'none';
    }, 2000);
  } catch (error) {
    console.error('Error saving API key:', error);
    alert('Erro ao salvar API Key. Tente novamente.');
  }
}

