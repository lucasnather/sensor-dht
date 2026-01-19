import type { DHTEntity } from "@/infra/persistance/postgres/entities/DHTEntity.ts";
import type { DHT } from "../entities/dht.ts";

export interface IDHT {
  createDHT(dht: DHT): Promise<void>;
  getDHTBySerial(serial: string): Promise<DHTEntity | null>;
  getDHTs(): Promise<DHT[]>;
}
