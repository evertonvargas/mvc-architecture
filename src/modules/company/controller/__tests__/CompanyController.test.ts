import { describe, it, expect, jest, beforeEach } from '@jest/globals';
import { Request, Response } from 'express';
import { CompanyController } from '../CompanyController';
import { ICompanyService } from '../../interfaces/services/ICompanyService';
import { Company } from '../../models/Company';

// Mock dos validators
jest.mock('../../validators/validateCreateCompany');
jest.mock('../../validators/validateUpdateCompany');
jest.mock('../../validators/validateCnpj');
jest.mock('../../validators/validateId');

// Mock dos helpers
jest.mock('../../../../shared/helpers/responseSucess');
jest.mock('../../../../shared/helpers/responseError');

describe('CompanyController', () => {
  let companyController: CompanyController;
  let mockService: jest.Mocked<ICompanyService>;
  let mockRequest: Partial<Request>;
  let mockResponse: Partial<Response>;

  beforeEach(() => {
    // Mock do service
    mockService = {
      create: jest.fn(),
      findAll: jest.fn(),
      findByCNPJ: jest.fn(),
      findByID: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    } as any;

    companyController = new CompanyController(mockService);

    // Mock de Request e Response
    mockRequest = {
      body: {},
      params: {},
    };

    mockResponse = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
    } as any;

    jest.clearAllMocks();
  });

  describe('create', () => {
    const createDto = {
      name: 'Empresa Teste',
      cnpj: '12345678901234',
      email: 'teste@empresa.com',
    };

    const mockCompany: Company = {
      id: '550e8400-e29b-41d4-a716-446655440000',
      ...createDto,
    };

    it('deve criar empresa com sucesso', async () => {
      const { validateCreateCompany } = require('../../validators/validateCreateCompany');
      const { responseSuccess } = require('../../../../shared/helpers/responseSucess');
      
      validateCreateCompany.mockReturnValue(createDto);
      mockService.create.mockResolvedValue(mockCompany);
      mockRequest.body = createDto;

      await companyController.create(mockRequest as Request, mockResponse as Response);

      expect(validateCreateCompany).toHaveBeenCalledWith(createDto);
      expect(mockService.create).toHaveBeenCalledWith(createDto);
      expect(responseSuccess).toHaveBeenCalledWith(
        mockResponse,
        mockCompany,
        'Empresa criada com sucesso',
        201
      );
    });

    it('deve retornar erro quando validação falha', async () => {
      const { validateCreateCompany } = require('../../validators/validateCreateCompany');
      const { responseError } = require('../../../../shared/helpers/responseError');
      
      const error = { message: 'Nome é obrigatório', status: 400 };
      validateCreateCompany.mockImplementation(() => {
        throw error;
      });

      await companyController.create(mockRequest as Request, mockResponse as Response);

      expect(responseError).toHaveBeenCalledWith(mockResponse, error.message, error.status);
      expect(mockService.create).not.toHaveBeenCalled();
    });

    it('deve retornar erro quando service falha', async () => {
      const { validateCreateCompany } = require('../../validators/validateCreateCompany');
      const { responseError } = require('../../../../shared/helpers/responseError');
      
      validateCreateCompany.mockReturnValue(createDto);
      const error = { message: 'CNPJ já existe', status: 409 };
      mockService.create.mockRejectedValue(error);

      await companyController.create(mockRequest as Request, mockResponse as Response);

      expect(responseError).toHaveBeenCalledWith(mockResponse, error.message, error.status);
    });
  });

  describe('findAll', () => {
    it('deve retornar todas as empresas', async () => {
      const { responseSuccess } = require('../../../../shared/helpers/responseSucess');
      const mockCompanies: Company[] = [
        { id: '1', name: 'Empresa 1', cnpj: '11111111111111' },
        { id: '2', name: 'Empresa 2', cnpj: '22222222222222' },
      ];

      mockService.findAll.mockResolvedValue(mockCompanies);

      await companyController.findAll(mockRequest as Request, mockResponse as Response);

      expect(mockService.findAll).toHaveBeenCalled();
      expect(responseSuccess).toHaveBeenCalledWith(
        mockResponse,
        mockCompanies,
        'Empresas recuperadas com sucesso',
        200
      );
    });

    it('deve retornar erro quando service falha', async () => {
      const { responseError } = require('../../../../shared/helpers/responseError');
      const error = { message: 'Erro ao buscar empresas', status: 500 };
      
      mockService.findAll.mockRejectedValue(error);

      await companyController.findAll(mockRequest as Request, mockResponse as Response);

      expect(responseError).toHaveBeenCalledWith(mockResponse, error.message, error.status);
    });
  });

  describe('findByCNPJ', () => {
    const cnpj = '12345678901234';
    const mockCompany: Company = {
      id: '1',
      name: 'Empresa Teste',
      cnpj,
    };

    it('deve retornar empresa por CNPJ', async () => {
      const { validateCNPJ } = require('../../validators/validateCnpj');
      const { responseSuccess } = require('../../../../shared/helpers/responseSucess');
      
      validateCNPJ.mockReturnValue(cnpj);
      mockService.findByCNPJ.mockResolvedValue(mockCompany);
      mockRequest.params = { cnpj };

      await companyController.findByCNPJ(mockRequest as Request, mockResponse as Response);

      expect(validateCNPJ).toHaveBeenCalledWith(cnpj);
      expect(mockService.findByCNPJ).toHaveBeenCalledWith(cnpj);
      expect(responseSuccess).toHaveBeenCalledWith(
        mockResponse,
        mockCompany,
        'Empresa encontrada com sucesso!'
      );
    });

    it('deve retornar erro quando CNPJ é inválido', async () => {
      const { validateCNPJ } = require('../../validators/validateCnpj');
      const { responseError } = require('../../../../shared/helpers/responseError');
      
      const error = { message: 'CNPJ inválido', status: 400 };
      validateCNPJ.mockImplementation(() => {
        throw error;
      });

      await companyController.findByCNPJ(mockRequest as Request, mockResponse as Response);

      expect(responseError).toHaveBeenCalledWith(mockResponse, error.message, error.status);
      expect(mockService.findByCNPJ).not.toHaveBeenCalled();
    });
  });

  describe('update', () => {
    const id = '550e8400-e29b-41d4-a716-446655440000';
    const updateDto = {
      cnpj: '12345678901234',
      email: 'novo@email.com',
    };
    const mockCompany: Company = {
      id,
      name: 'Empresa Teste',
      cnpj: '12345678901234',
      email: 'novo@email.com',
    };

    it('deve atualizar empresa com sucesso', async () => {
      const { validateId } = require('../../validators/validateId');
      const { validateUpdateCompany } = require('../../validators/validateUpdateCompany');
      const { responseSuccess } = require('../../../../shared/helpers/responseSucess');
      
      validateId.mockReturnValue(id);
      validateUpdateCompany.mockReturnValue(updateDto);
      mockService.update.mockResolvedValue(mockCompany);
      mockRequest.params = { id };
      mockRequest.body = updateDto;

      await companyController.update(mockRequest as Request, mockResponse as Response);

      expect(validateId).toHaveBeenCalledWith(id);
      expect(validateUpdateCompany).toHaveBeenCalledWith(updateDto);
      expect(mockService.update).toHaveBeenCalledWith(id, updateDto);
      expect(responseSuccess).toHaveBeenCalledWith(
        mockResponse,
        mockCompany,
        'Empresa atualizada com sucesso!'
      );
    });

    it('deve retornar erro quando ID é inválido', async () => {
      const { validateId } = require('../../validators/validateId');
      const { responseError } = require('../../../../shared/helpers/responseError');
      
      const error = { message: 'ID inválido', status: 400 };
      validateId.mockImplementation(() => {
        throw error;
      });
      mockRequest.params = { id: 'id-invalido' };

      await companyController.update(mockRequest as Request, mockResponse as Response);

      expect(responseError).toHaveBeenCalledWith(mockResponse, error.message, error.status);
      expect(mockService.update).not.toHaveBeenCalled();
    });

    it('deve retornar erro quando empresa não existe', async () => {
      const { validateId } = require('../../validators/validateId');
      const { validateUpdateCompany } = require('../../validators/validateUpdateCompany');
      const { responseError } = require('../../../../shared/helpers/responseError');
      
      validateId.mockReturnValue(id);
      validateUpdateCompany.mockReturnValue(updateDto);
      const error = { message: 'Empresa não encontrada', status: 404 };
      mockService.update.mockRejectedValue(error);

      await companyController.update(mockRequest as Request, mockResponse as Response);

      expect(responseError).toHaveBeenCalledWith(mockResponse, error.message, error.status);
    });
  });
});
