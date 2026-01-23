import type { ConsumerInterface } from "@/application/adapter/interfaces/rabbit-mq-interface.ts";
import { MessageService } from "@/application/services/MessageService.ts";
import amqp from "amqplib";

export class Consumer implements ConsumerInterface {
  private static instance: Consumer | null = null;

  private constructor() {}
  public static getInstance(): Consumer {
    if (!Consumer.instance) {
      Consumer.instance = new Consumer();
    }
    return Consumer.instance;
  }

  private async _connection(): Promise<any> {
    try {
      const connection = await amqp.connect(
        `amqp://guest:guest@localhost:${process.env.RABBITMQ_EXTERNAL_AMQP_PORT}`
      );
      const channel = await connection.createChannel();

      return { connection, channel };
    } catch (err) {
      console.error("Erro ao conectar ao RabbitMQ:", err);
    }
  }

  async consumer() {
    if (!this._connection) return;
    const { channel } = await this._connection();

    await channel.assertQueue("dht", {
      durable: true,
    });

    await channel.consume("dht", (msg: any) => {
      if (!msg) return;

      const message = msg.content.toString();

      MessageService.getInstance().consumeMessage(message);

      channel.ack(msg);
    });
  }
}
