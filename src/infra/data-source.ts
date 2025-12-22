import { DataSource } from "typeorm";
import { DHTEntity } from "./entities/DHTEntity.ts";
import { HistoryDHTEntity } from "./entities/HistoryDHTEntity.ts";
import { PRojectEntity } from "./entities/ProjectEntity.ts";
import { UserEntity } from "./entities/UserEntity.ts";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: "localhost",
  port: 5432,
  username: "postgres",
  password: "postgres",
  database: "dht",
  synchronize: true,
  logging: false,
  entities: [UserEntity, PRojectEntity, DHTEntity, HistoryDHTEntity],
  migrations: ["src/infra/migrations/*.ts"],
  extra: {
    max: 50,
  },
});
