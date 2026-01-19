import type { ILastEvent } from "@/domain/interfaces/redis/i-last-event.ts";
import type { MQTTMEssage } from "@/utils/mapper/types/mqtt-message.ts";
import { createClient, type RedisClientType } from "redis";



export class LastEvents implements ILastEvent {
  static singleton: LastEvents;
  client: RedisClientType;

  constructor() {
    if (!process.env.REDIS_HOST || !process.env.REDIS_EXTERNAL_PORT) {
      throw new Error("REDIS_HOST or REDIS_EXTERNAL_PORT is not defined");
    }

    this.client = createClient({
      url: `redis://${process.env.REDIS_HOST}:${process.env.REDIS_EXTERNAL_PORT}`,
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
    await this.connect();

    try {
      await this.client.set(lastEvent.serial, JSON.stringify(lastEvent));
    } catch (err) {
      console.error("Erro ao salvar last event (redis set):", err);
    }
  }

  async connect() {
    try {
      if ((this.client as any).isOpen) return;
      await this.client.connect();
    } catch (err) {
      console.error("Erro ao conectar ao Redis:", err);
    }
  }
}
