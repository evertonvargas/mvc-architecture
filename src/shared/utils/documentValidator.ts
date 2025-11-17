import { cpf, cnpj } from 'cpf-cnpj-validator';

export class DocumentValidator {
    static validateCNPJ(value: string): boolean {
        return cnpj.isValid(value);
    }
}