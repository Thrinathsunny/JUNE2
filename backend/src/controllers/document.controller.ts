import { Request, Response, NextFunction } from "express";
import { DocumentService } from "../services/document.service";

const documentService = new DocumentService();

export class DocumentController {
    async create(
        req: Request,
        res: Response,
        next: NextFunction
    ) {
        try {
            const tenant = (req as any).tenant;

            const document = await documentService.submitDocument(
                tenant,
                req.body
            );

            return res.status(201).json({
                id: document.id,
            });
        } catch (error) {
            next(error);
        }
    }
}