import { Request, Response } from 'express';
import { validateCreateCompany } from '../validators/validateCreateCompany';
import { ICompanyService } from '../interfaces/services/ICompanyService';
import { responseSuccess } from '../../../shared/helpers/responseSucess';
import { responseError } from '../../../shared/helpers/responseError';
import { validateCNPJ } from '../validators/validateCnpj';
import { validateId } from '../validators/validateId';
import { validateUpdateCompany } from '../validators/validateUpdateCompany';


export class CompanyController {
  private readonly companyService: ICompanyService

  constructor(companyService: ICompanyService) {
    this.companyService = companyService;
  }

  public async create(req: Request, res: Response): Promise<Response> {
    try {
      // Validar os dados de entrada - seria o ViewModel na arquitetura MVC
      const data = validateCreateCompany(req.body);

      // chama o serviço
      const result = await this.companyService.create(data);

      // Retorna a resposta
      return responseSuccess(res, result, 'Empresa criada com sucesso', 201);
    } catch (error: any) {
      const status = error.status;
      const message = error.message;
      return responseError(res, message, status);
    }
  }

  public async findAll(req: Request, res: Response): Promise<Response> {
    try {
      const result = await this.companyService.findAll();

      return responseSuccess(res, result, 'Empresas recuperadas com sucesso', 200);
    } catch (error: any) {

      const status = error.status;
      const message = error.message;

      return responseError(res, message, status);
    }
  }

  public async findByCNPJ(req: Request, res: Response): Promise<Response> {
    try {
      const cnpj = validateCNPJ(req.params.cnpj);

      const company = await this.companyService.findByCNPJ(cnpj)

      return responseSuccess(res, company, "Empresa encontrada com sucesso!");
    } catch (error: any) {
      const status = error.status;
      const message = error.message;

      return responseError(res, message, status);
    }
  }

  public async update(req: Request, res: Response): Promise<Response> {
    try {
      const id = validateId(req.params.id);
      const data = validateUpdateCompany(req.body);

      const company = await this.companyService.update(id, data)

      return responseSuccess(res, company, "Empresa atualizada com sucesso!");
    } catch (error: any) {
      const status = error.status;
      const message = error.message;

      return responseError(res, message, status);
    }
  }
} 