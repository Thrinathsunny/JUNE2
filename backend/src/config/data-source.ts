import "reflect-metadata";
import { DataSource } from "typeorm";
import dotenv from "dotenv";

import { Tenant } from "../entities/Tenant";
import { Subscription } from "../entities/Subscription";
import { ApiCredential } from "../entities/ApiCredential";
import { Document } from "../entities/Document";

dotenv.config();

export const AppDataSource = new DataSource({
    type: "postgres",

    host: process.env.DB_HOST,

    port: Number(process.env.DB_PORT),

    username: process.env.DB_USERNAME,

    password: process.env.DB_PASSWORD,

    database: process.env.DB_DATABASE,

    synchronize: false,

    logging: true,

    entities: [
        Tenant,
        Subscription,
        ApiCredential,
        Document,
    ],
    migrations: ["dist/migrations/*.js"],
});