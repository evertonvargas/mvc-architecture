import { describe, it, expect } from '@jest/globals';
import { validateCNPJ } from '../validateCnpj';
import { AppError } from '../../../../shared/errors/AppError';

describe('validateCNPJ', () => {
  it('deve validar CNPJ correto com 14 caracteres', () => {
    const cnpj = '12345678901234';
    const result = validateCNPJ(cnpj);
    expect(result).toBe(cnpj);
  });

  it('deve validar CNPJ correto com mais de 14 caracteres', () => {
    const cnpj = '12.345.678/9012-34';
    const result = validateCNPJ(cnpj);
    expect(result).toBe(cnpj);
  });

  it('deve lançar erro quando CNPJ tem menos de 14 caracteres', () => {
    const cnpj = '123456789012';
    
    expect(() => validateCNPJ(cnpj)).toThrow(AppError);
    expect(() => validateCNPJ(cnpj)).toThrow('CNPJ deve ter no minimo 14 caracteres');
  });

  it('deve lançar erro quando CNPJ está vazio', () => {
    const cnpj = '';
    
    expect(() => validateCNPJ(cnpj)).toThrow(AppError);
    expect(() => validateCNPJ(cnpj)).toThrow('CNPJ é obrigatório');
  });

  it('deve lançar erro quando CNPJ é null', () => {
    expect(() => validateCNPJ(null)).toThrow(AppError);
  });

  it('deve lançar erro quando CNPJ é undefined', () => {
    expect(() => validateCNPJ(undefined)).toThrow(AppError);
  });
});
