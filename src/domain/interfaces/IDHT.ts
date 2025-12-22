import type { DHTEntity } from "@/infra/entities/DHTEntity.ts";
import type { DHT } from "../entities/Dht.ts";

export interface IDHT {
  createDHT(dht: DHT): Promise<void>;
  getDHTBySerial(serial: string): Promise<DHTEntity | null>;
  getDHTs(): Promise<DHT[]>;
}
