import { NextFunction, Request, Response } from "express";
import { AuthService } from "../services/auth.service";

const authService = new AuthService();

export const authenticate = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader?.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Missing API Key",
            });
        }

        const apiKey = authHeader.replace("Bearer ", "");

        const credential = await authService.validateApiKey(apiKey);

        if (!credential) {
            return res.status(401).json({
                message: "Invalid API Key",
            });
        }

        (req as any).tenant = credential.tenant;

        next();
    } catch (error) {
        next(error);
    }
};