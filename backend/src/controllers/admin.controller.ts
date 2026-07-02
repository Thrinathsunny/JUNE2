import { Request, Response, NextFunction } from "express";
import { AdminService } from "../services/admin.service";

const adminService = new AdminService();

export class AdminController {
    async getTenant(
        req: Request,
        res: Response,
        next: NextFunction
    ) {
        try {
            const tenant = await adminService.getTenant(req.params.id as string);

            res.json(tenant);
        } catch (error) {
            next(error);
        }
    }

    async generateCredential(
        req: Request,
        res: Response,
        next: NextFunction
    ) {
        try {
            const response = await adminService.generateCredential(
                req.params.id as string
            );

            res.status(201).json(response);
        } catch (error) {
            next(error);
        }
    }

    async revokeCredential(
        req: Request,
        res: Response,
        next: NextFunction
    ) {
        try {
            await adminService.revokeCredential(req.params.id as string);

            res.sendStatus(204);
        } catch (error) {
            next(error);
        }
    }


    async getTenants(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const tenants = await adminService.getTenants();

        res.json(tenants);
    } catch (error) {
        next(error);
    }
}

async getUsage(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const usage = await adminService.getUsage(
            req.params.id as string
        );

        res.json(usage);
    } catch (error) {
        next(error);
    }
}

async rotateCredential(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const response =
            await adminService.rotateCredential(
                req.params.id as string
            );

        res.status(201).json(response);
    } catch (error) {
        next(error);
    }
}
}