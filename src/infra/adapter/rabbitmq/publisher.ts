import type { PublisherInterface } from "@/application/adapter/interfaces/rabbit-mq-interface.ts";
import amqp from "amqplib";

export class Publisher implements PublisherInterface {
  private static instance: Publisher | null = null;

  private constructor() {
    if (!process.env.RABBITMQ_DEFAULT_USER || !process.env.RABBITMQ_DEFAULT_PASS || !process.env.RABBITMQ_EXTERNAL_AMQP_PORT) {
      throw new Error("Missing required environment variables for RabbitMQ connection.");
    }
  }

  public static getInstance(): Publisher {
    if (!Publisher.instance) {
      Publisher.instance = new Publisher();
    }
    return Publisher.instance;
  }

  private async _connection(): Promise<any> {
    try {
      const connection = await amqp.connect(
        `amqp://${process.env.RABBITMQ_DEFAULT_USER}:${process.env.RABBITMQ_DEFAULT_PASS}@localhost:${process.env.RABBITMQ_EXTERNAL_AMQP_PORT}`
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
