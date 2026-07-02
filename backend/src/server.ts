import "reflect-metadata";

import app from "./app";
import { AppDataSource } from "./config/data-source";

const PORT = process.env.PORT || 5000;

AppDataSource.initialize()
    .then(() => {
        console.log("✅ Database Connected");

        app.listen(PORT, () => {
            console.log(`🚀 Server started on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error(error);
    });