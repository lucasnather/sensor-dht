import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { DHTEntity } from "./DHTEntity.ts";
import { UserEntity } from "./UserEntity.ts";

@Entity("projects")
export class PRojectEntity {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column("text")
  name!: string;

  @OneToOne(() => UserEntity, (user) => user.projects)
  @JoinColumn()
  users!: UserEntity;

  @OneToOne(() => DHTEntity, (dht) => dht.projects)
  dht!: DHTEntity;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
