import type { MQTTMEssage } from "@/utils/mapper/types/mqtt-message.ts";

export interface ILastEvent {
  get: (serialKey: string) => Promise<string | null>;
  set(lastEvent: MQTTMEssage): Promise<void>;
}
