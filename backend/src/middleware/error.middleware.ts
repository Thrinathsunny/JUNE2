import { NextFunction, Request, Response } from "express";

export const errorHandler = (
    error: any,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    console.error(error);

    switch (error.message) {
        case "Subscription not found":
            return res.status(404).json({
                message: error.message,
            });

        case "Subscription expired":
            return res.status(403).json({
                message: error.message,
            });

        case "Document quota exceeded":
            return res.status(403).json({
                message: error.message,
            });

        default:
            return res.status(500).json({
                message: "Internal Server Error",
            });
    }
};