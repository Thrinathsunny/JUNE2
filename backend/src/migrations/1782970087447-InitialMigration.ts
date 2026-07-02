import { MigrationInterface} from "typeorm";
import { QueryRunner } from "typeorm";

export class InitialMigration1782970087447 implements MigrationInterface {
    name = 'InitialMigration1782970087447'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "subscriptions" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "expiresAt" TIMESTAMP NOT NULL, "documentLimit" integer NOT NULL DEFAULT '0', "documentsUsed" integer NOT NULL DEFAULT '0', "tenantId" uuid, CONSTRAINT "REL_0c5fe8e5f9f4dd4a8c0134abc9" UNIQUE ("tenantId"), CONSTRAINT "PK_a87248d73155605cf782be9ee5e" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "public"."api_credentials_status_enum" AS ENUM('ACTIVE', 'REVOKED')`);
        await queryRunner.query(`CREATE TABLE "api_credentials" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "keyHash" character varying(64) NOT NULL, "keyPrefix" character varying(20) NOT NULL, "status" "public"."api_credentials_status_enum" NOT NULL DEFAULT 'ACTIVE', "lastUsedAt" TIMESTAMP, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "tenantId" uuid, CONSTRAINT "UQ_a71e2439108eafe726faf5111ff" UNIQUE ("keyHash"), CONSTRAINT "PK_3e97de2b2f8c5d0897b67e89e3c" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "documents" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "payload" jsonb NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "tenantId" uuid, CONSTRAINT "PK_ac51aa5181ee2036f5ca482857c" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "tenants" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying(255) NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_53be67a04681c66b87ee27c9321" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "subscriptions" ADD CONSTRAINT "FK_0c5fe8e5f9f4dd4a8c0134abc9c" FOREIGN KEY ("tenantId") REFERENCES "tenants"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "api_credentials" ADD CONSTRAINT "FK_882cc424f82bb81147ccce59daf" FOREIGN KEY ("tenantId") REFERENCES "tenants"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "documents" ADD CONSTRAINT "FK_60f16e580e8deb01244205a4359" FOREIGN KEY ("tenantId") REFERENCES "tenants"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "documents" DROP CONSTRAINT "FK_60f16e580e8deb01244205a4359"`);
        await queryRunner.query(`ALTER TABLE "api_credentials" DROP CONSTRAINT "FK_882cc424f82bb81147ccce59daf"`);
        await queryRunner.query(`ALTER TABLE "subscriptions" DROP CONSTRAINT "FK_0c5fe8e5f9f4dd4a8c0134abc9c"`);
        await queryRunner.query(`DROP TABLE "tenants"`);
        await queryRunner.query(`DROP TABLE "documents"`);
        await queryRunner.query(`DROP TABLE "api_credentials"`);
        await queryRunner.query(`DROP TYPE "public"."api_credentials_status_enum"`);
        await queryRunner.query(`DROP TABLE "subscriptions"`);
    }

}
