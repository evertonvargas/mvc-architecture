import { describe, it, expect } from '@jest/globals';
import { validateId } from '../validateId';
import { AppError } from '../../../../shared/errors/AppError';

describe('validateId', () => {
  it('deve validar UUID correto', () => {
    const uuid = '550e8400-e29b-41d4-a716-446655440000';
    const result = validateId(uuid);
    expect(result).toBe(uuid);
  });

  it('deve lançar erro quando ID não é UUID válido', () => {
    const invalidId = 'id-invalido';
    
    expect(() => validateId(invalidId)).toThrow(AppError);
    expect(() => validateId(invalidId)).toThrow('ID deve ser um UUID válido');
  });

  it('deve lançar erro quando ID está vazio', () => {
    expect(() => validateId('')).toThrow(AppError);
  });

  it('deve lançar erro quando ID é null', () => {
    expect(() => validateId(null)).toThrow(AppError);
  });

  it('deve lançar erro quando ID é undefined', () => {
    expect(() => validateId(undefined)).toThrow(AppError);
  });

  it('deve lançar erro quando ID é número', () => {
    expect(() => validateId(123)).toThrow(AppError);
  });
});
