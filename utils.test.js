import { describe, it, expect } from 'vitest';
import { isValidTopic, formatFact, capitalize, countCharacters } from './utils';

describe('isValidTopic', () => {
  it('debería retornar true para temas válidos', () => {
    expect(isValidTopic('elefantes')).toBe(true);
  });
  
  it('debería retornar false para temas muy cortos', () => {
    expect(isValidTopic('a')).toBe(false);
  });
  
  it('debería retornar false para temas muy largos', () => {
    const longTopic = 'a'.repeat(51);
    expect(isValidTopic(longTopic)).toBe(false);
  });
  
  it('debería retornar false para strings vacíos', () => {
    expect(isValidTopic('')).toBe(false);
  });
  
  it('debería retornar false para solo espacios', () => {
    expect(isValidTopic('   ')).toBe(false);
  });
  
  it('debería retornar false para null', () => {
    expect(isValidTopic(null)).toBe(false);
  });
});

describe('formatFact', () => {
  it('debería retornar el texto sin espacios al inicio y final', () => {
    const fact = '  Los elefantes no pueden saltar  ';
    expect(formatFact(fact)).toBe('Los elefantes no pueden saltar');
  });
  
  it('debería manejar texto vacío', () => {
    expect(formatFact('')).toBe('No se encontró información');
  });
  
  it('debería manejar null', () => {
    expect(formatFact(null)).toBe('No se encontró información');
  });
  
  it('debería manejar solo espacios', () => {
    expect(formatFact('   ')).toBe('No se encontró información');
  });
});

describe('capitalize', () => {
  it('debería capitalizar la primera letra', () => {
    expect(capitalize('hola')).toBe('Hola');
  });
  
  it('debería manejar textos ya capitalizados', () => {
    expect(capitalize('Hola')).toBe('Hola');
  });
  
  it('debería retornar string vacío para entrada vacía', () => {
    expect(capitalize('')).toBe('');
  });
  
  it('debería manejar null', () => {
    expect(capitalize(null)).toBe('');
  });
});

describe('countCharacters', () => {
  it('debería contar caracteres sin espacios', () => {
    expect(countCharacters('hola mundo')).toBe(9);
  });
  
  it('debería retornar 0 para texto vacío', () => {
    expect(countCharacters('')).toBe(0);
  });
  
  it('debería retornar 0 para null', () => {
    expect(countCharacters(null)).toBe(0);
  });
  
  it('debería ignorar múltiples espacios', () => {
    expect(countCharacters('a b c')).toBe(3);
  });
});