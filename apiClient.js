export async function getFact(topic) {
  const response = await fetch('/api/fun-fact', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ topic: topic })
  });
  
  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data.error || 'Error al obtener el dato');
  }
  
  return data;
}