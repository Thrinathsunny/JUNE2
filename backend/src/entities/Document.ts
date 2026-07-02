import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
} from "typeorm";
import { Tenant } from "./Tenant";

@Entity("documents")
export class Document {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({
    type: "jsonb",
  })
  payload!: Record<string, any>;

  @ManyToOne(() => Tenant, (tenant) => tenant.documents, {
    onDelete: "CASCADE",
  })
  tenant!: Tenant;

  @CreateDateColumn()
  createdAt!: Date;
}