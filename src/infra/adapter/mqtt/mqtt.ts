import { connect, MqttClient } from "mqtt";
import { handleDeviceStatusMessage } from "./handlers/device-status-handler.ts";
import { handleDHTMessage } from "./handlers/dht-handler.ts";

export class Mqtt {
  private static singleton: Mqtt;
  client: MqttClient;

  private constructor() {
    if (!process.env.MQTT_EXTERNAL_PORT || !process.env.MQTT_HOST) {
      throw new Error("MQTT configuration is missing in environment variables");
    }

    this.client = connect(`mqtt://${process.env.MQTT_HOST}:${process.env.MQTT_EXTERNAL_PORT}`, {
      clientId: "backend-dht",
      clean: true,
    });

    this.setupConnectionEvents();
    this.setupMessageListener();
  }

  static getInstance() {
    if (!Mqtt.singleton) Mqtt.singleton = new Mqtt();
    return Mqtt.singleton;
  }

  private setupConnectionEvents() {
    this.client.on("connect", () => {
      this.client.subscribe("/dht", { qos: 1 });
      this.client.subscribe("/device/status/#", { qos: 1 });
    });

    this.client.on("disconnect", () => {
      console.log("Disconnected from MQTT broker");
    });

    this.client.on("reconnect", () => {});

    this.client.on("error", (err) => {
      console.error("MQTT CLIENT ERROR", err);
    });

    this.client.on("close", () => {
      console.log("MQTT CLIENT CLOSED");
    });
  }

  private setupMessageListener() {
    this.client.on(
      "message",
      async (topic: string, messageBuffer: Buffer<ArrayBufferLike>) => {
        const jsonStr = messageBuffer.toString();

        try {
          if (topic === "/dht" && this.client.connected) {
            try {
              await handleDHTMessage(jsonStr);
              return;
            } catch (err) {
              console.error("Erro ao processar mensagem MQTT:", err);
            }
          }

          if (topic.startsWith("/device/status/")) {
            try {
              await handleDeviceStatusMessage(topic, jsonStr);
              return;
            } catch (err) {
              console.error("Erro ao processar mensagem MQTT:", err);
            }
          }
        } catch (err) {
          console.error("Erro ao processar mensagem MQTT:", err);
        }
      }
    );
  }
}
