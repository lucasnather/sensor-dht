import type { HistoryDHTEntity } from "@/infra/persistance/postgres/entities/HistoryDHTEntity.ts";
import type { HistoryDHT } from "../entities/history-dht.ts";

export interface IHistoryDHT {
  createHistoryDHT(dht: HistoryDHT): Promise<void>;
  getHistoryDHTBySerial(serial: string): Promise<HistoryDHTEntity | null>;
  getHistoryDHTs(): Promise<HistoryDHT[]>;
}
