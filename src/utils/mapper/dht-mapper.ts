import { DHTProject } from "@/domain/entities/dht-project.ts";
import type { DHTEntity } from "@/infra/persistance/postgres/entities/DHTEntity.ts";

export class DHTMapper {
  static toDomain(dhtEntity: DHTEntity): DHTProject {
    const project = {
      id: dhtEntity.projects.id,
      name: dhtEntity.projects.name,
    };
    const dht = new DHTProject(
      dhtEntity.id,
      dhtEntity.projects.id,
      dhtEntity.serial,
      dhtEntity.createdAt,
      dhtEntity.updatedAt,
      project
    );

    return dht;
  }
}
