import type { HistoryDHT } from "@/domain/entities/history-dht.ts";
import type { IHistoryDHT } from "@/domain/interfaces/i-history-dht.ts";
import { HistoryDHTMapper } from "@/utils/mapper/history-dht-mapper.ts";
import type { Repository } from "typeorm";
import { AppDataSource } from "../data-source.ts";
import { HistoryDHTEntity } from "../entities/HistoryDHTEntity.ts";
import { Serial } from "@/domain/value-objects/serial.ts";

export class HistoryDHTRepository implements IHistoryDHT {
  historyDhtrepository: Repository<HistoryDHTEntity>;
  constructor() {
    this.historyDhtrepository = AppDataSource.getRepository(HistoryDHTEntity);
  }

  async createHistoryDHT(historyDht: HistoryDHT): Promise<void> {
    const historyEntity = new HistoryDHTEntity();

    historyEntity.id = historyDht.id();
    historyEntity.serial = new Serial(historyDht.serial().toString()).toString();
    historyEntity.temperature = historyDht.temperature();
    historyEntity.humidity = historyDht.humidity();

    await this.historyDhtrepository.save(historyEntity);
  }

  async getHistoryDHTBySerial(
    serial: string
  ): Promise<HistoryDHTEntity | null> {
    const historyDht = await this.historyDhtrepository.findOneBy({
      serial,
    });

    if (!historyDht) {
      return null;
    }

    return historyDht;
  }

  async getHistoryDHTs(): Promise<HistoryDHT[]> {
    const historyDHTs: HistoryDHT[] = [];

    const historyDHTsEntity = await this.historyDhtrepository.find();
    historyDHTsEntity.forEach((historyDHT) => {
      historyDHTs.push(HistoryDHTMapper.toDomain(historyDHT));
    });
    return historyDHTs;
  }
}
