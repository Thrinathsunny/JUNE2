import { createHash } from "crypto";

export const hashApiKey = (apiKey: string): string => {
    return createHash("sha256").update(apiKey).digest("hex");
};