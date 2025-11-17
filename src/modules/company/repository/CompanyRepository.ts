// src/modules/company/repositories/CompanyRepository.ts

import { pool } from '../../../database';
import { CreateCompanyDTO } from '../dto/create-company.dto';
import { UpdateCompanyDTO } from '../dto/update-company.dto';
import { ICompanyRepository } from '../interfaces/repository/ICompanyRepository';
import { Company } from '../models/Company';

export class CompanyRepository implements ICompanyRepository {

  constructor() { }

  public async create(createCompanyDTO: CreateCompanyDTO) {

    const query = `
            INSERT INTO companies (id, name, cnpj, email, phone)
            VALUES (uuid_generate_v4(), $1, $2, $3, $4)
            RETURNING *
        `;
    const result = await pool.query(query, [
      createCompanyDTO.name, createCompanyDTO.cnpj, createCompanyDTO.email, createCompanyDTO.phone
    ]);
    return result.rows[0];
  }

  public async findAll(): Promise<Company[]> {
    const result = await pool.query('SELECT * FROM companies');
    return result.rows;
  }

  public async findByCNPJ(cnpj: string): Promise<Company | null> {
    const result = await pool.query(
      'SELECT * FROM companies WHERE cnpj = $1',
      [cnpj]
    );
    return result.rows[0] || null;
  }

  public async findByID(id: string): Promise<Company | null> {
    const result = await pool.query(
      'SELECT * FROM companies WHERE id = $1',
      [id]
    );
    return result.rows[0] || null;
  }

  public async update(id: string, updateCompanyDTO: UpdateCompanyDTO): Promise<Company> {
    const query = `
            UPDATE companies 
            SET email = $1, phone = $2
            WHERE id = $3
            RETURNING *
        `;
    const result = await pool.query(query, [updateCompanyDTO.email, updateCompanyDTO.phone, id]);
    return result.rows[0];
  }
}