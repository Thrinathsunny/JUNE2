import { Router } from "express";
import { AdminController } from "../controllers/admin.controller";

const router = Router();

const controller = new AdminController();

router.get(
    "/admin/tenants",
    controller.getTenants.bind(controller)
);

router.get(
    "/admin/usage/:id",
    controller.getUsage.bind(controller)
);

router.get("/admin/tenant/:id", controller.getTenant.bind(controller));

router.post(
    "/admin/credential/:id",
    controller.generateCredential.bind(controller)
);

router.delete(
    "/admin/credential/:id",
    controller.revokeCredential.bind(controller)
);

router.post(
    "/admin/credential/:id/rotate",
    controller.rotateCredential.bind(controller)
);


export default router;