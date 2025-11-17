import { z } from 'zod';
import { AppError } from "../../../shared/errors/AppError";

const cnpjSchema = z.string().nonempty("CNPJ é obrigatório").min(14, "CNPJ deve ter no minimo 14 caracteres");

export function validateCNPJ(cnpj: any): string {
    const result = cnpjSchema.safeParse(cnpj);

    if (!result.success) {
        const errorMessage = result.error.issues[0]?.message || 'CNPJ inválido';
        throw new AppError(errorMessage, 400);
    }

    return result.data;
}