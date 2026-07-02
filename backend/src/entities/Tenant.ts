import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
  OneToMany,
} from "typeorm";

import { Subscription } from "./Subscription";
import { ApiCredential } from "./ApiCredential";
import { Document } from "./Document";

@Entity("tenants")
export class Tenant {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({
    type: "varchar",
    length: 255,
  })
  name!: string;

  @OneToOne(() => Subscription, (subscription) => subscription.tenant)
  subscription!: Subscription;

  @OneToMany(() => ApiCredential, (credential) => credential.tenant)
  apiCredentials!: ApiCredential[];

  @OneToMany(() => Document, (document) => document.tenant)
  documents!: Document[];

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}