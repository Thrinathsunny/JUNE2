import express from "express";
import helmet from "helmet";
import cors from "cors";
import morgan from "morgan";
import documentRoutes from "./routes/document.routes";
import adminRoutes from "./routes/admin.routes";
import { errorHandler } from "./middleware/error.middleware";

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/health", (_, res) => {
    res.status(200).json({
        success: true,
        message: "DocFlow API Running",
    });
});
app.use(documentRoutes);
app.use(adminRoutes);
app.use(errorHandler);


export default app;