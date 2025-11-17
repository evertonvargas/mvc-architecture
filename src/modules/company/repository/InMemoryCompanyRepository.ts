import { AppError } from "../../../shared/errors/AppError";
import { CreateCompanyDTO } from "../dto/create-company.dto";
import { UpdateCompanyDTO } from "../dto/update-company.dto";
import { ICompanyRepository } from "../interfaces/repository/ICompanyRepository";
import { Company } from "../models/Company";
import {v4 as uuidv4} from "uuid";

export class InMemoryCompanyRepository implements ICompanyRepository {
  private companies: Company[] = [];

  constructor() {}

  async create(createCompanyDTO: CreateCompanyDTO): Promise<Company> {
    const newCompany = {
      ...createCompanyDTO,
      id: uuidv4(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.companies.push(newCompany);

    return newCompany;
  }

  async findAll(): Promise<Company[]> {
    return [...this.companies];
  }

  async findByCNPJ(cnpj: string): Promise<Company | null> {
    return this.companies.find(company => company.cnpj === cnpj) || null;
  }

  async findByID(id: string): Promise<Company | null> {
    return this.companies.find(comp => comp.id === id) || null;
  }

  async update(id: string, updateCompanyDTO: UpdateCompanyDTO): Promise<Company> {
    const companyIndex = this.companies.findIndex(comp => comp.id === id)
    if (companyIndex === -1) {
      throw new AppError(`Empresa com o id ${id} não foi encontrada`, 404);
    }

    const updatedCompany = {
            ...this.companies[companyIndex],
            ...updateCompanyDTO,
            updatedAt: new Date(),
        };

        this.companies[companyIndex] = updatedCompany
        return updatedCompany
  }
}