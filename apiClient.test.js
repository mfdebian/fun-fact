import { describe, it, expect, vi, beforeEach } from 'vitest';
import { getFact } from './apiClient';

// Mock global de fetch
global.fetch = vi.fn();

describe('getFact', () => {
  beforeEach(() => {
    // Limpiar el mock antes de cada test
    fetch.mockClear();
  });
  
  it('debería obtener un dato curioso exitosamente', async () => {
    // Configurar el mock para retornar una respuesta exitosa
    const mockResponse = {
      fact: 'Los elefantes no pueden saltar.'
    };
    
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockResponse
    });
    
    // Ejecutar la función
    const result = await getFact('elefantes');
    
    // Verificar que llamó a fetch con los parámetros correctos
    expect(fetch).toHaveBeenCalledWith('/api/fun-fact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ topic: 'elefantes' })
    });
    
    // Verificar que retornó el dato correcto
    expect(result).toEqual(mockResponse);
  });
  
  it('debería manejar errores de la API', async () => {
    // Configurar el mock para retornar un error
    const mockErrorResponse = {
      error: 'Tema inválido'
    };
    
    fetch.mockResolvedValueOnce({
      ok: false,
      json: async () => mockErrorResponse
    });
    
    // Verificar que lanza un error
    await expect(getFact(''))
      .rejects
      .toThrow('Tema inválido');
  });
  
  it('debería manejar errores de red', async () => {
    // Configurar el mock para simular un error de red
    fetch.mockRejectedValueOnce(new Error('Network error'));
    
    // Verificar que propaga el error
    await expect(getFact('elefantes'))
      .rejects
      .toThrow('Network error');
  });
});