import { HistoryDHT } from "@/domain/entities/history-dht.ts";
import type { HistoryDHTEntity } from "@/infra/persistance/postgres/entities/HistoryDHTEntity.ts";

export class HistoryDHTMapper {
  static toDomain(historyDhtEntity: HistoryDHTEntity): HistoryDHT {
    const historyDht = new HistoryDHT(
      historyDhtEntity.id,
      historyDhtEntity.serial,
      historyDhtEntity.temperature,
      historyDhtEntity.humidity,
      historyDhtEntity.createdAt,
      historyDhtEntity.updatedAt
    );

    return historyDht;
  }
}
