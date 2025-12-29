import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { PRojectEntity } from "./ProjectEntity.ts";

@Entity("dhts")
export class DHTEntity {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column("text")
  serial!: string;

  @OneToOne(() => PRojectEntity, (project) => project.dht)
  @JoinColumn()
  projects!: PRojectEntity;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
