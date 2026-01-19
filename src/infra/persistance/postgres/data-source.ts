import { DataSource } from "typeorm";
import { DHTEntity } from "./entities/DHTEntity.ts";
import { HistoryDHTEntity } from "./entities/HistoryDHTEntity.ts";
import { PRojectEntity } from "./entities/ProjectEntity.ts";
import { UserEntity } from "./entities/UserEntity.ts";

if (!process.env.POSTGRES_USER ||
    !process.env.POSTGRES_PASSWORD ||
    !process.env.POSTGRES_HOST ||
    !process.env.POSTGRES_EXTERNAL_PORT ||
    !process.env.POSTGRES_DATABASE) {
  throw new Error("Missing required environment variables for Postgres connection.");
}

export const AppDataSource = new DataSource({
  type: "postgres",
  host:  process.env.POSTGRES_HOST,
  port: parseInt(process.env.POSTGRES_EXTERNAL_PORT),
  username: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  database: process.env.POSTGRES_DATABASE,
  synchronize: true,
  logging: false,
  entities: [UserEntity, PRojectEntity, DHTEntity, HistoryDHTEntity],
  migrations: ["src/infra/migrations/*.ts"],
  extra: {
    max: 50,
  },
});
