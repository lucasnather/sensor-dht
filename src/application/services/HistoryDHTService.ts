import { HistoryDHT } from "@/domain/entities/history-dht.ts";
import type { IDHT } from "@/domain/interfaces/i-dht.ts";
import type { IHistoryDHT } from "@/domain/interfaces/i-history-dht.ts";
import crypto from "node:crypto";
import type { CreateHistoryDHTDTO } from "../dto/request/historyDht.ts";
import type { HistoryDHTResponseDTO } from "../dto/response/historyDht.ts";
import { HistoryDHTRepository } from "@/infra/persistance/postgres/repository/history-repository.ts";
import { DHTRepository } from "@/infra/persistance/postgres/repository/dht-repository.ts";
import { Serial } from "@/domain/value-objects/serial.ts";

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
      new Serial(historyDht.serial),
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
      id: historyDht.id(),
      serial: historyDht.serial().toString(),
      temperature: historyDht.temperature(),
      humidity: historyDht.humidity(),
      createdAt: historyDht.createdAt(),
      updatedAt: historyDht.updatedAt(),
    }));
  }
}
