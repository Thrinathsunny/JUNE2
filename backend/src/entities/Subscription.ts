import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
} from "typeorm";
import { Tenant } from "./Tenant";

@Entity("subscriptions")
export class Subscription {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({
    type: "timestamp",
  })
  expiresAt!: Date;

  @Column({
    type: "int",
    default: 0,
  })
  documentLimit!: number;

  @Column({
    type: "int",
    default: 0,
  })
  documentsUsed!: number;

  @OneToOne(() => Tenant, (tenant) => tenant.subscription, {
    onDelete: "CASCADE",
  })
  @JoinColumn()
  tenant!: Tenant;
}