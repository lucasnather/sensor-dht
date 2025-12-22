import type { ILastEvent } from "@/domain/interfaces/redis/ILastEvent.ts";
import type { MQTTMEssage } from "@/utils/mapper/types/mqtt-message.ts";
import { createClient, type RedisClientType } from "redis";

export class LastEvents implements ILastEvent {
  static singleton: LastEvents;
  client: RedisClientType;

  constructor() {
    this.client = createClient({
      url: "redis://localhost:6379",
    });
  }

  static getInstance(): LastEvents {
    if (!this.singleton) {
      this.singleton = new LastEvents();
    }
    return this.singleton;
  }

  async get(serialKey: string): Promise<string | null> {
    await this.connect();
    try {
      const lastEvent = await this.client.get(serialKey);

      if (!lastEvent) {
        return null;
      }

      return lastEvent;
    } catch (err) {
      console.error("Erro ao buscar last event:", err);
      return null;
    }
  }

  async set(lastEvent: MQTTMEssage): Promise<void> {
    // Garante que estamos conectados (connect é idempotente/seguro)
    await this.connect();

    try {
      await this.client.set(lastEvent.serial, JSON.stringify(lastEvent));
      //EventsMessage.getInstance().emitState(lastEvent);
    } catch (err) {
      console.error("Erro ao salvar last event (redis set):", err);
    }

    try {
    } catch (err) {
      console.error("Erro ao emitir evento websocket:", err);
    }
  }

  async connect() {
    try {
      // @ts-ignore - some redis client versions expose isOpen
      if ((this.client as any).isOpen) return;
      await this.client.connect();
    } catch (err) {
      // Log e segue — evitar exceção que interrompa o fluxo de mensagens
      console.error("Erro ao conectar ao Redis:", err);
    }
  }
}
