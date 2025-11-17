import { describe, it, expect, jest, beforeEach } from '@jest/globals';
import { CompanyService } from '../CompanyService';
import { ICompanyRepository } from '../../interfaces/repository/ICompanyRepository';
import { CreateCompanyDTO } from '../../dto/create-company.dto';
import { UpdateCompanyDTO } from '../../dto/update-company.dto';
import { Company } from '../../models/Company';
import { AppError } from '../../../../shared/errors/AppError';
import { DocumentValidator } from '../../../../shared/utils/documentValidator';

jest.mock('../../../../shared/utils/documentValidator');

describe('CompanyService', () => {
  let companyService: CompanyService;
  let mockRepository: jest.Mocked<ICompanyRepository>;

  beforeEach(() => {
    // Criar mock do repository
    mockRepository = {
      create: jest.fn(),
      findAll: jest.fn(),
      findByCNPJ: jest.fn(),
      findByID: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    } as any;

    companyService = new CompanyService(mockRepository);

    // Reset dos mocks
    jest.clearAllMocks();
  });

  describe('create', () => {
    const createDto: CreateCompanyDTO = {
      name: 'Empresa Teste',
      cnpj: '12345678901234',
      email: 'teste@empresa.com',
      phone: '11999999999',
    };

    const mockCompany: Company = {
      id: '550e8400-e29b-41d4-a716-446655440000',
      ...createDto,
    };

    it('deve criar uma empresa com dados válidos', async () => {
      (DocumentValidator.validateCNPJ as jest.Mock).mockReturnValue(true);
      mockRepository.findByCNPJ.mockResolvedValue(null);
      mockRepository.create.mockResolvedValue(mockCompany);

      const result = await companyService.create(createDto);

      expect(DocumentValidator.validateCNPJ).toHaveBeenCalledWith(createDto.cnpj);
      expect(mockRepository.findByCNPJ).toHaveBeenCalledWith(createDto.cnpj);
      expect(mockRepository.create).toHaveBeenCalledWith(createDto);
      expect(result).toEqual(mockCompany);
    });

    it('deve lançar erro quando CNPJ é inválido', async () => {
      (DocumentValidator.validateCNPJ as jest.Mock).mockReturnValue(false);

      await expect(companyService.create(createDto)).rejects.toThrow(AppError);
      await expect(companyService.create(createDto)).rejects.toThrow('O CNPJ enviado é incorreto');
      expect(mockRepository.create).not.toHaveBeenCalled();
    });

    it('deve lançar erro quando CNPJ já existe', async () => {
      (DocumentValidator.validateCNPJ as jest.Mock).mockReturnValue(true);
      mockRepository.findByCNPJ.mockResolvedValue(mockCompany);

      await expect(companyService.create(createDto)).rejects.toThrow(AppError);
      await expect(companyService.create(createDto)).rejects.toThrow('O CNPJ enviado já pertence a outra empresa');
      expect(mockRepository.create).not.toHaveBeenCalled();
    });
  });

  describe('findAll', () => {
    it('deve retornar todas as empresas', async () => {
      const mockCompanies: Company[] = [
        { id: '1', name: 'Empresa 1', cnpj: '11111111111111' },
        { id: '2', name: 'Empresa 2', cnpj: '22222222222222' },
      ];

      mockRepository.findAll.mockResolvedValue(mockCompanies);

      const result = await companyService.findAll();

      expect(mockRepository.findAll).toHaveBeenCalled();
      expect(result).toEqual(mockCompanies);
    });

    it('deve retornar array vazio quando não há empresas', async () => {
      mockRepository.findAll.mockResolvedValue([]);

      const result = await companyService.findAll();

      expect(result).toEqual([]);
    });
  });

  describe('findByCNPJ', () => {
    it('deve retornar empresa quando CNPJ existe', async () => {
      const mockCompany: Company = {
        id: '1',
        name: 'Empresa Teste',
        cnpj: '12345678901234',
      };

      mockRepository.findByCNPJ.mockResolvedValue(mockCompany);

      const result = await companyService.findByCNPJ('12345678901234');

      expect(mockRepository.findByCNPJ).toHaveBeenCalledWith('12345678901234');
      expect(result).toEqual(mockCompany);
    });

    it('deve retornar null quando CNPJ não existe', async () => {
      mockRepository.findByCNPJ.mockResolvedValue(null);

      const result = await companyService.findByCNPJ('99999999999999');

      expect(result).toBeNull();
    });
  });

  describe('update', () => {
    const updateDto: UpdateCompanyDTO = {
      cnpj: '12345678901234',
      email: 'novo@email.com',
      phone: '11888888888',
    };

    const existingCompany: Company = {
      id: '550e8400-e29b-41d4-a716-446655440000',
      name: 'Empresa Teste',
      cnpj: '12345678901234',
    };

    it('deve atualizar empresa com dados válidos', async () => {
      mockRepository.findByID.mockResolvedValue(existingCompany);
      mockRepository.update.mockResolvedValue({ ...existingCompany, ...updateDto });

      const result = await companyService.update(existingCompany.id, updateDto);

      expect(mockRepository.findByID).toHaveBeenCalledWith(existingCompany.id);
      expect(mockRepository.update).toHaveBeenCalledWith(existingCompany.id, updateDto);
      expect(result.email).toBe(updateDto.email);
    });

    it('deve lançar erro quando empresa não existe', async () => {
      mockRepository.findByID.mockResolvedValue(null);

      await expect(companyService.update('id-inexistente', updateDto)).rejects.toThrow(AppError);
      await expect(companyService.update('id-inexistente', updateDto)).rejects.toThrow('O ID enviado não foi encontrado');
      expect(mockRepository.update).not.toHaveBeenCalled();
    });

    it('deve lançar erro quando novo CNPJ é inválido', async () => {
      const newCnpjDto = { ...updateDto, cnpj: '99999999999999' };
      
      (DocumentValidator.validateCNPJ as jest.Mock).mockReturnValue(false);
      mockRepository.findByID.mockResolvedValue(existingCompany);

      await expect(companyService.update(existingCompany.id, newCnpjDto)).rejects.toThrow(AppError);
      await expect(companyService.update(existingCompany.id, newCnpjDto)).rejects.toThrow('O CNPJ enviado é incorreto');
    });

    it('deve lançar erro quando novo CNPJ já pertence a outra empresa', async () => {
      const newCnpjDto = { ...updateDto, cnpj: '99999999999999' };
      const otherCompany: Company = { id: 'outro-id', name: 'Outra Empresa', cnpj: '99999999999999' };
      
      (DocumentValidator.validateCNPJ as jest.Mock).mockReturnValue(true);
      mockRepository.findByID.mockResolvedValue(existingCompany);
      mockRepository.findByCNPJ.mockResolvedValue(otherCompany);

      await expect(companyService.update(existingCompany.id, newCnpjDto)).rejects.toThrow(AppError);
      await expect(companyService.update(existingCompany.id, newCnpjDto)).rejects.toThrow('Outra empresa com este CNPJ já existe');
    });
  });
});
