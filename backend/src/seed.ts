import "reflect-metadata";
import { randomBytes, createHash } from "crypto";
import { AppDataSource } from "./config/data-source";
import { Tenant } from "./entities/Tenant";
import { Subscription } from "./entities/Subscription";
import {
  ApiCredential,
  CredentialStatus,
} from "./entities/ApiCredential";

async function seed() {
  await AppDataSource.initialize();

  const tenantRepository = AppDataSource.getRepository(Tenant);
  const subscriptionRepository = AppDataSource.getRepository(Subscription);
  const credentialRepository = AppDataSource.getRepository(ApiCredential);

  const existingTenant = await tenantRepository.findOne({
    where: { name: "Acme Corp" }
});

if (existingTenant) {
    console.log("Seed already exists");
    return;
}

  const tenant = tenantRepository.create({
    name: "Acme Corp",
  });

  await tenantRepository.save(tenant);

  const subscription = subscriptionRepository.create({
    tenant,
    expiresAt: new Date("2027-12-31"),
    documentLimit: 1000,
    documentsUsed: 0,
  });

  await subscriptionRepository.save(subscription);

  const apiKey = `doc_live_${randomBytes(32).toString("hex")}`;

  const hashedKey = createHash("sha256")
    .update(apiKey)
    .digest("hex");

  const credential = credentialRepository.create({
    tenant,
    keyHash: hashedKey,
    keyPrefix: apiKey.substring(0, 16),
    status: CredentialStatus.ACTIVE,
  });

  await credentialRepository.save(credential);

  console.log("\n====================================");
  console.log("Tenant:", tenant.name);
  console.log("API Key:", apiKey);
  console.log("====================================\n");

  await AppDataSource.destroy();
}

seed().catch(console.error);