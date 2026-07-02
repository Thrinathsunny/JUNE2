import { AppDataSource } from "../config/data-source";
import { ApiCredential, CredentialStatus } from "../entities/ApiCredential";
import { hashApiKey } from "../utils/hash";

export class AuthService {
    private credentialRepository =
        AppDataSource.getRepository(ApiCredential);

    async validateApiKey(apiKey: string) {
        const hashedKey = hashApiKey(apiKey);

        return this.credentialRepository.findOne({
            where: {
                keyHash: hashedKey,
                status: CredentialStatus.ACTIVE,
            },
            relations: {
                tenant: true,
            },
        });
    }
}