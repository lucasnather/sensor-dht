import type { DHT } from "@/domain/entities/dht.ts";
import type { DHTProject } from "@/domain/entities/dht-project.ts";
import type { IDHT } from "@/domain/interfaces/i-dht.ts";
import { DHTMapper } from "@/utils/mapper/dht-mapper.ts";
import type { Repository } from "typeorm";
import { AppDataSource } from "../data-source.ts";
import { DHTEntity } from "../entities/DHTEntity.ts";
import { PRojectEntity } from "../entities/ProjectEntity.ts";
import { Serial } from "@/domain/value-objects/serial.ts";

export class DHTRepository implements IDHT {
  dhtrepository: Repository<DHTEntity>;
  projectRepository: Repository<PRojectEntity>;

  constructor() {
    this.dhtrepository = AppDataSource.getRepository(DHTEntity);
    this.projectRepository = AppDataSource.getRepository(PRojectEntity);
  }

  async createDHT(dht: DHT): Promise<void> {
    const project = await this.projectRepository.findOneBy({
      id: dht.projectId(),
    });

    if (!project) {
      throw new Error("Project not found");
    }

    const dhtToSave = new DHTEntity();
    dhtToSave.id = dht.id();
    dhtToSave.serial = new Serial(dht.serial().toString()).toString();
    dhtToSave.projects = project!;

    await this.dhtrepository.insert(dhtToSave);
  }

  async getDHTBySerial(serial: string): Promise<DHTEntity | null> {
    const dht = await this.dhtrepository.findOneBy({
      serial,
    });

    if (!dht) {
      return null;
    }

    return dht;
  }

  async getDHTs(): Promise<DHTProject[]> {
    const dhtsDomain: DHTProject[] = [];

    const dhts = await this.dhtrepository.find({
      relations: ["projects"],
    });

    dhts.forEach((dht) => {
      dhtsDomain.push(DHTMapper.toDomain(dht));
    });

    return dhtsDomain;
  }
}
