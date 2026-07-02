import { randomBytes } from "crypto";
import { AppDataSource } from "../config/data-source";
import { ApiCredential, CredentialStatus } from "../entities/ApiCredential";
import { Tenant } from "../entities/Tenant";
import { hashApiKey } from "../utils/hash";

export class AdminService {
    private tenantRepository = AppDataSource.getRepository(Tenant);
    private credentialRepository =
        AppDataSource.getRepository(ApiCredential);

    async getTenant(id: string) {
        return this.tenantRepository.findOne({
            where: { id },
            relations: {
                subscription: true,
                apiCredentials: true,
            },
        });
    }

    async generateCredential(tenantId: string) {
        const tenant = await this.tenantRepository.findOneBy({
            id: tenantId,
        });

        if (!tenant) {
            throw new Error("Tenant not found");
        }

        const apiKey = `doc_live_${randomBytes(32).toString("hex")}`;

        const credential = this.credentialRepository.create({
            tenant,
            keyHash: hashApiKey(apiKey),
            keyPrefix: apiKey.substring(0, 20),
            status: CredentialStatus.ACTIVE,
        });

        await this.credentialRepository.save(credential);

        return {
            apiKey,
        };
    }

    async revokeCredential(id: string) {
        await this.credentialRepository.update(id, {
            status: CredentialStatus.REVOKED,
        });
    }

    async getTenants() {
    return this.tenantRepository.find({
        relations: {
            subscription: true,
            apiCredentials: true,
        },
        order: {
            createdAt: "DESC",
        },
    });
}

async getUsage(tenantId: string) {
    const tenant = await this.tenantRepository.findOne({
        where: {
            id: tenantId,
        },
        relations: {
            subscription: true,
        },
    });

    if (!tenant) {
        throw new Error("Tenant not found");
    }

    return {
        tenantId: tenant.id,
        tenantName: tenant.name,
        documentLimit: tenant.subscription.documentLimit,
        documentsUsed: tenant.subscription.documentsUsed,
        remaining:
            tenant.subscription.documentLimit -
            tenant.subscription.documentsUsed,
        expiresAt: tenant.subscription.expiresAt,
    };
}


async rotateCredential(credentialId: string) {
    const credential =
        await this.credentialRepository.findOne({
            where: {
                id: credentialId,
            },
            relations: {
                tenant: true,
            },
        });

    if (!credential) {
        throw new Error("Credential not found");
    }

    credential.status = CredentialStatus.REVOKED;

    await this.credentialRepository.save(credential);

    const apiKey =
        `doc_live_${randomBytes(32).toString("hex")}`;

    const newCredential =
        this.credentialRepository.create({
            tenant: credential.tenant,
            keyHash: hashApiKey(apiKey),
            keyPrefix: apiKey.substring(0, 20),
            status: CredentialStatus.ACTIVE,
        });

    await this.credentialRepository.save(newCredential);

    return {
        apiKey,
    };
}
}