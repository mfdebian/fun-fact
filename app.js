import { getFact } from './apiClient.js';
import { isValidTopic, formatFact, capitalize } from './utils.js';

const input = document.getElementById('topic-input');
const button = document.getElementById('generate-btn');
const output = document.getElementById('fact-output');

button.addEventListener('click', async () => {
  const topic = input.value.trim();
  
  // Usar la función isValidTopic que vamos a testear
  if (!isValidTopic(topic)) {
    output.textContent = 'Por favor, escribe un tema válido (entre 2 y 50 caracteres).';
    output.className = 'error';
    return;
  }
  
  button.disabled = true;
  input.disabled = true;
  output.textContent = 'Generando dato curioso...';
  output.className = 'loading';
  
  try {
    const result = await getFact(topic);
    // Usar formatFact para limpiar la respuesta
    const formattedFact = formatFact(result.fact);
    // Usar capitalize para asegurarnos de que empiece con mayúscula
    output.textContent = capitalize(formattedFact);
    output.className = '';
  } catch (error) {
    output.textContent = `Error: ${error.message}`;
    output.className = 'error';
  } finally {
    button.disabled = false;
    input.disabled = false;
    input.focus();
  }
});

input.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    button.click();
  }
});