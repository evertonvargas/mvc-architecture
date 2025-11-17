import { describe, it, expect } from '@jest/globals';
import { validateUpdateCompany } from '../validateUpdateCompany';
import { AppError } from '../../../../shared/errors/AppError';

describe('validateUpdateCompany', () => {
  it('deve validar dados corretos com todos os campos', () => {
    const input = {
      cnpj: '12345678901234',
      email: 'teste@empresa.com',
      phone: '11999999999',
      address: {
        street: 'Rua Nova',
        number: '456',
        city: 'Rio de Janeiro',
        state: 'RJ',
        zipCode: '87654321',
      },
    };

    const result = validateUpdateCompany(input);
    expect(result).toEqual(input);
  });

  it('deve validar apenas com CNPJ (campo obrigatório)', () => {
    const input = {
      cnpj: '12345678901234',
    };

    const result = validateUpdateCompany(input);
    expect(result.cnpj).toBe('12345678901234');
  });

  it('deve validar com campos opcionais', () => {
    const input = {
      cnpj: '12345678901234',
      email: 'novo@email.com',
    };

    const result = validateUpdateCompany(input);
    expect(result.cnpj).toBe('12345678901234');
    expect(result.email).toBe('novo@email.com');
  });

  it('deve lançar erro quando CNPJ não é fornecido', () => {
    const input = {
      email: 'teste@empresa.com',
    };

    expect(() => validateUpdateCompany(input)).toThrow(AppError);
  });

  it('deve lançar erro quando email é inválido', () => {
    const input = {
      cnpj: '12345678901234',
      email: 'email-invalido',
    };

    expect(() => validateUpdateCompany(input)).toThrow(AppError);
    expect(() => validateUpdateCompany(input)).toThrow('Email inválido');
  });

  it('deve validar address com campos opcionais', () => {
    const input = {
      cnpj: '12345678901234',
      address: {
        street: 'Rua Teste',
      },
    };

    const result = validateUpdateCompany(input);
    expect(result.address?.street).toBe('Rua Teste');
  });
});
