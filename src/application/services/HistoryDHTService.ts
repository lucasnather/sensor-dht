import { HistoryDHT } from "@/domain/entities/HistoryDHT.ts";
import type { IDHT } from "@/domain/interfaces/IDHT.ts";
import type { IHistoryDHT } from "@/domain/interfaces/IHistoryDHT.ts";
import crypto from "node:crypto";
import type { CreateHistoryDHTDTO } from "../dto/request/historyDht.ts";
import type { HistoryDHTResponseDTO } from "../dto/response/historyDht.ts";
import { HistoryDHTRepository } from "@/infra/persistance/postgres/repository/history-repository.ts";
import { DHTRepository } from "@/infra/persistance/postgres/repository/dht-repository.ts";

export class HistoryDhtService {
  static singleton: HistoryDhtService;
  public historyDhtrepository: IHistoryDHT;
  public dhtRepository: IDHT;

  constructor(historyDhtrepository: IHistoryDHT, dhtRepository: IDHT) {
    this.historyDhtrepository = historyDhtrepository;
    this.dhtRepository = dhtRepository;
  }

  static getInstance() {
    if (!this.singleton) {
      this.singleton = new HistoryDhtService(
        new HistoryDHTRepository(),
        new DHTRepository()
      );
    }

    return this.singleton;
  }

  async createHistoryDht(historyDht: CreateHistoryDHTDTO): Promise<HistoryDHT> {
    const getDhtBySerial = await this.dhtRepository.getDHTBySerial(
      historyDht.serial
    );

    if (!getDhtBySerial) {
      throw new Error("Dht serial not exists");
    }

    const uuid = crypto.randomUUID();

    const historyDhtDomain = new HistoryDHT(
      uuid,
      historyDht.serial,
      historyDht.temperature,
      historyDht.humidity,
      new Date(),
      new Date()
    );

    await this.historyDhtrepository.createHistoryDHT(historyDhtDomain);

    return historyDhtDomain;
  }

  async getDhts(): Promise<HistoryDHTResponseDTO[]> {
    const historyDht = await this.historyDhtrepository.getHistoryDHTs();

    return historyDht.map((historyDht) => ({
      id: historyDht.getId(),
      serial: historyDht.getSerial(),
      temperature: historyDht.getTemperature(),
      humidity: historyDht.getHumidity(),
      createdAt: historyDht.getCreatedAt(),
      updatedAt: historyDht.getUpdatedAt(),
    }));
  }
}
