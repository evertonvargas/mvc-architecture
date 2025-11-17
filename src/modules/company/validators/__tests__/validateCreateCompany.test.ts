import { describe, it, expect } from '@jest/globals';
import { validateCreateCompany } from '../validateCreateCompany';
import { AppError } from '../../../../shared/errors/AppError';

describe('validateCreateCompany', () => {
  it('deve validar dados corretos com todos os campos', () => {
    const input = {
      name: 'Empresa Teste',
      cnpj: '12345678901234',
      email: 'teste@empresa.com',
      phone: '11999999999',
      address: {
        street: 'Rua Teste',
        number: '123',
        city: 'São Paulo',
        state: 'SP',
        zipCode: '12345678',
      },
    };

    const result = validateCreateCompany(input);

    expect(result).toEqual(input);
  });

  it('deve validar dados corretos apenas com campos obrigatórios', () => {
    const input = {
      name: 'Empresa Teste',
      cnpj: '12345678901234',
    };

    const result = validateCreateCompany(input);

    expect(result.name).toBe('Empresa Teste');
    expect(result.cnpj).toBe('12345678901234');
  });

  it('deve lançar erro quando name está vazio', () => {
    const input = {
      name: '',
      cnpj: '12345678901234',
    };

    expect(() => validateCreateCompany(input)).toThrow(AppError);
    expect(() => validateCreateCompany(input)).toThrow('Nome é obrigatório');
  });

  it('deve lançar erro quando cnpj está vazio', () => {
    const input = {
      name: 'Empresa Teste',
      cnpj: '',
    };

    expect(() => validateCreateCompany(input)).toThrow(AppError);
    expect(() => validateCreateCompany(input)).toThrow('CNPJ é obrigatório');
  });

  it('deve lançar erro quando email é inválido', () => {
    const input = {
      name: 'Empresa Teste',
      cnpj: '12345678901234',
      email: 'email-invalido',
    };

    expect(() => validateCreateCompany(input)).toThrow(AppError);
    expect(() => validateCreateCompany(input)).toThrow('Email inválido');
  });

  it('deve lançar erro quando campos do address estão vazios', () => {
    const input = {
      name: 'Empresa Teste',
      cnpj: '12345678901234',
      address: {
        street: '',
        number: '123',
        city: 'São Paulo',
        state: 'SP',
        zipCode: '12345678',
      },
    };

    expect(() => validateCreateCompany(input)).toThrow(AppError);
    expect(() => validateCreateCompany(input)).toThrow('Rua é obrigatória');
  });

  it('deve lançar erro quando name não é fornecido', () => {
    const input = {
      cnpj: '12345678901234',
    };

    expect(() => validateCreateCompany(input)).toThrow(AppError);
  });
});
