import { AppDataSource } from "../config/data-source";
import { Document } from "../entities/Document";
import { Subscription } from "../entities/Subscription";
import { Tenant } from "../entities/Tenant";

export class DocumentService {
    async submitDocument(
        tenant: Tenant,
        payload: Record<string, any>
    ): Promise<Document> {
        return AppDataSource.transaction(async (manager) => {
            const subscriptionRepository = manager.getRepository(Subscription);
            const documentRepository = manager.getRepository(Document);

            const subscription = await subscriptionRepository
                .createQueryBuilder("subscription")
                .setLock("pessimistic_write")
                .where("subscription.tenantId = :tenantId", {
                    tenantId: tenant.id,
                })
                .getOne();

            if (!subscription) {
                throw new Error("Subscription not found");
            }

            if (subscription.expiresAt < new Date()) {
                throw new Error("Subscription expired");
            }

            if (subscription.documentsUsed >= subscription.documentLimit) {
                throw new Error("Document quota exceeded");
            }

            subscription.documentsUsed++;

            await subscriptionRepository.save(subscription);

            const document = documentRepository.create({
                tenant,
                payload,
            });

            return await documentRepository.save(document);
        });
    }
}