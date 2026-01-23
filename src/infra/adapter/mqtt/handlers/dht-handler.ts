import { HistoryDhtService } from "@/application/services/HistoryDHTService.ts";
import { Publisher } from "@/infra/adapter/rabbitmq/publisher.ts";
import type { MQTTMEssage } from "../../../../utils/mapper/types/mqtt-message.ts";

export async function handleDHTMessage(payloadStr: string) {
  try {
    const payload: MQTTMEssage = JSON.parse(payloadStr);

    if (
      !payload.serial ||
      payload.temperature === undefined ||
      payload.humidity === undefined
    ) {
      console.error("Payload inválido em /dht:", payload);
      return;
    }

    await HistoryDhtService.getInstance().createHistoryDht(payload);
    await Publisher.getInstance().publisher(payloadStr);
  } catch (err) {
    console.error("Erro ao processar mensagem MQTT:", err);
  }
}
