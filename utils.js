// Validar que un tema sea válido
export function isValidTopic(topic) {
  if (!topic) return false;
  const trimmed = topic.trim();
  return trimmed.length >= 2 && trimmed.length <= 50;
}

// Limpiar y formatear un dato curioso
export function formatFact(fact) {
  if (!fact || fact.trim().length === 0) {
    return 'No se encontró información';
  }
  return fact.trim();
}

// Capitalizar la primera letra de un texto
export function capitalize(text) {
  if (!text || text.length === 0) return '';
  return text.charAt(0).toUpperCase() + text.slice(1);
}

// Contar caracteres en un texto (sin espacios)
export function countCharacters(text) {
  if (!text) return 0;
  return text.replace(/\s/g, '').length;
}