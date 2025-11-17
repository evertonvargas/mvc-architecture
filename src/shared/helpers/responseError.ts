import { Response } from "express";

export function responseError(res: Response, message = "Erro interno no servidor", status = 500) {
    return res.status(status).json({
        success: false,
        message,
    });
}