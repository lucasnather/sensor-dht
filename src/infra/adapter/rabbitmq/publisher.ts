import type { PublisherInterface } from "@/application/adapter/interfaces/rabbit-mq-interface.ts";
import amqp from "amqplib";

export class Publisher implements PublisherInterface {
  private static instance: Publisher | null = null;

  private constructor() {}

  public static getInstance(): Publisher {
    if (!Publisher.instance) {
      Publisher.instance = new Publisher();
    }
    return Publisher.instance;
  }

  private async _connection(): Promise<any> {
    try {
      const connection = await amqp.connect(
        "amqp://guest:guest@localhost:5672"
      );
      const channel = await connection.createChannel();

      return { connection, channel };
    } catch (err) {
      console.error("Erro ao conectar ao RabbitMQ:", err);
    }
  }
  async publisher(message: string): Promise<void> {
    try {
      const { connection, channel } = await this._connection();
      await channel.assertQueue("dht", { durable: true });
      await channel.sendToQueue("dht", Buffer.from(message));
    } catch (err) {
      console.error("Erro ao publicar mensagem:", err);
    }
  }
}
