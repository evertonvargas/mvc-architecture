import { CreateCompanyDTO } from "../../dto/create-company.dto";
import { UpdateCompanyDTO } from "../../dto/update-company.dto";
import { Company } from "../../models/Company";

export interface ICompanyService {
    create(createCompanyDTO: CreateCompanyDTO): Promise<Company>;
    
    findAll(): Promise<Company[]>;

    findByCNPJ(cnpj: string): Promise<Company | null>;

    update(id: string, data: UpdateCompanyDTO): Promise<Company>;
  }