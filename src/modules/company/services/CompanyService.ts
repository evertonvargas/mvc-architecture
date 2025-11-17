import { cnpj } from 'cpf-cnpj-validator';
import { AppError } from "../../../shared/errors/AppError";
import { DocumentValidator } from "../../../shared/utils/documentValidator";
import { CreateCompanyDTO } from "../dto/create-company.dto";
import { UpdateCompanyDTO } from "../dto/update-company.dto";
import { ICompanyRepository } from "../interfaces/repository/ICompanyRepository";
import { ICompanyService } from "../interfaces/services/ICompanyService";
import { Company } from "../models/Company";

export class CompanyService implements ICompanyService {
    private companyRepository: ICompanyRepository;

    constructor(companyRepository: ICompanyRepository) {
        this.companyRepository = companyRepository;
    }

    public async create(createCompanyDTO: CreateCompanyDTO): Promise<Company> {
        if (!DocumentValidator.validateCNPJ(createCompanyDTO.cnpj)) {
            throw new AppError("O CNPJ enviado é incorreto", 400);
        }
        
        const existingCompany = await this.companyRepository.findByCNPJ(createCompanyDTO.cnpj)
        if (existingCompany) {
            throw new AppError("O CNPJ enviado já pertence a outra empresa", 409);
        }

        return await this.companyRepository.create(createCompanyDTO);
    }

    public async findAll(): Promise<Company[]> {
        return await this.companyRepository.findAll()
    }

    public async findByCNPJ(cnpj: string): Promise<any | null> {
        const company = await this.companyRepository.findByCNPJ(cnpj);
        return company;
    }
    
    public async update(id: string, updateCompanyDTO: UpdateCompanyDTO): Promise<Company> {
        const existingCompany = await this.companyRepository.findByID(id)
        if (!existingCompany) {
            throw new AppError("O ID enviado não foi encontrado", 404);
        }

        if (existingCompany.cnpj !== updateCompanyDTO.cnpj) {
            if (!DocumentValidator.validateCNPJ(updateCompanyDTO.cnpj)) {
                throw new AppError("O CNPJ enviado é incorreto", 400);
            }

            const company = await this.companyRepository.findByCNPJ(updateCompanyDTO.cnpj)
            if (company && company.id !== id) {
                throw new AppError("Outra empresa com este CNPJ já existe", 409);
            }
        }

        return await this.companyRepository.update(id, updateCompanyDTO);
    }
}