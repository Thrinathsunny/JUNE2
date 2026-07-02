import { Router } from "express";
import { DocumentController } from "../controllers/document.controller";
import { authenticate } from "../middleware/auth.middleware";

const router = Router();

const controller = new DocumentController();

router.post(
    "/documents",
    authenticate,
    controller.create.bind(controller)
);

export default router;