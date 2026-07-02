import { randomBytes } from "crypto";

export const generateApiKey = (): string => {
    return `doc_live_${randomBytes(32).toString("hex")}`;
};