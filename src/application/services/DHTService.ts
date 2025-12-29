import { DHT } from "@/domain/entities/Dht.ts";
import type { IDHT } from "@/domain/interfaces/IDHT.ts";
import crypto from "node:crypto";
import type { CreateDHTDTO } from "../dto/request/dht.ts";
import type { DHTResponse } from "../dto/response/dht.ts";
import { DHTRepository } from "@/infra/persistance/postgres/repository/dht-repository.ts";

export class DhtService {
  private static singleton: DhtService;

  constructor(private readonly dhtRepository: IDHT) {
    this.dhtRepository = dhtRepository;
  }

  static getInstance() {
    if (!DhtService.singleton) {
      DhtService.singleton = new DhtService(new DHTRepository());
      return DhtService.singleton;
    } else {
      return DhtService.singleton;
    }
  }

  async createDht(dht: CreateDHTDTO): Promise<DHT> {
    const getDhtBySerial = await this.dhtRepository.getDHTBySerial(dht.serial);
    if (getDhtBySerial) {
      throw new Error("Dht already exists");
    }

    const uuid = crypto.randomUUID();

    const dhtDomain = new DHT(
      uuid,
      dht.projectId,
      dht.serial,
      new Date(),
      new Date()
    );

    await this.dhtRepository.createDHT(dhtDomain);

    return dhtDomain;
  }

  async getDhts(): Promise<DHTResponse[]> {
    const dht = await this.dhtRepository.getDHTs();

    return dht.map((dht) => ({
      id: dht.getId(),
      serial: dht.getSerial(),
      project: {
        id: dht.getProjectId(),
        name: dht.getProjectName(),
      },
      createdAt: dht.getCreatedAt(),
      updatedAt: dht.getUpdatedAt(),
    }));
  }

  async findDHTBySerial(serial: string) {
    const dht = await this.dhtRepository.getDHTBySerial(serial);

    if (!dht) {
      return null;
    }

    return dht;
  }
}
