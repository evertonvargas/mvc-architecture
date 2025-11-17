import { z } from 'zod';
import { AppError } from '../../../shared/errors/AppError';

const idSchema = z.uuid("ID deve ser um UUID válido")

export function validateId(id: any): string {
    const result = idSchema.safeParse(id);

    if (!result.success) {
        const errorMessage = result.error.issues[0]?.message || 'ID inválido';
        throw new AppError(errorMessage, 400);
    }

    return result.data;
}