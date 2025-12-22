import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";

@Entity("history_dhts")
export class HistoryDHTEntity {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column("text")
  serial!: string;

  @Column("float")
  temperature!: number;

  @Column("float")
  humidity!: number;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
