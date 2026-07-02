import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
} from "typeorm";
import { Tenant } from "./Tenant";

export enum CredentialStatus {
  ACTIVE = "ACTIVE",
  REVOKED = "REVOKED",
}

@Entity("api_credentials")
export class ApiCredential {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

    @Column({
        type: "varchar",
        length: 64,
        unique: true,
    })
    keyHash!: string;

@Column({
    type: "varchar",
    length: 20,
})
keyPrefix!: string;

  @Column({
    type: "enum",
    enum: CredentialStatus,
    default: CredentialStatus.ACTIVE,
  })
  status!: CredentialStatus;

  @Column({
    type: "timestamp",
    nullable: true,
  })
  lastUsedAt!: Date | null;

  @ManyToOne(() => Tenant, (tenant) => tenant.apiCredentials, {
    onDelete: "CASCADE",
  })
  tenant!: Tenant;

  @CreateDateColumn()
  createdAt!: Date;
}