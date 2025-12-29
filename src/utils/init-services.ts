import { DhtService } from "@/application/services/DHTService.ts";
import { HistoryDhtService } from "@/application/services/HistoryDHTService.ts";
import { ProjectService } from "@/application/services/ProjectService.ts";
import { Publisher } from "@/infra/adapter/rabbitmq/publisher.ts";
import { LastEvents } from "@/infra/persistance/redis/last-events.ts";

export async function initServices() {
  DhtService.getInstance();
  HistoryDhtService.getInstance();
  ProjectService.getInstance();
  LastEvents.getInstance();
  Publisher.getInstance();
}


