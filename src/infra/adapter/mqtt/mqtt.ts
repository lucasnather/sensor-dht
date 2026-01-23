import { connect, MqttClient } from "mqtt";
import { handleDeviceStatusMessage } from "./handlers/device-status-handler.ts";
import { handleDHTMessage } from "./handlers/dht-handler.ts";

export class Mqtt {
  private static singleton: Mqtt;
  client: MqttClient;

  private constructor() {
    console.log("Initializing MQTT client...");
    if (!process.env.MQTT_EXTERNAL_PORT || !process.env.MQTT_HOST) {
      throw new Error("MQTT configuration is missing in environment variables");
    }

    console.log(`Connecting to MQTT broker at ${process.env.MQTT_HOST}:${process.env.MQTT_EXTERNAL_PORT}`);

    try {
      this.client = connect(`mqtt://localhost:${process.env.MQTT_EXTERNAL_PORT}`, {
      clean: true,

    });
    console.log("MQTT client initialized successfully.");
    } catch (error) {
      console.error("Failed to connect to MQTT broker:", error);
      throw error;
    }

    this.setupConnectionEvents();

  }

  static getInstance() {
    if (!Mqtt.singleton) Mqtt.singleton = new Mqtt();
    return Mqtt.singleton;
  }

  private setupConnectionEvents() {
    console.log(this.client.connected)
    console.log(this.client.disconnected)
    this.client.on("connect", () => {
      console.log("Connected to MQTT broker");
      this.client.subscribe("/dht", { qos: 1 });
      this.client.subscribe("/device/status/#", { qos: 1 });
      this.setupMessageListener();
    });

    this.client.on("disconnect", () => {
      console.log("Disconnected from MQTT broker");
    });

    this.client.on("reconnect", () => {
      this.setupMessageListener()
      console.log("Reconnecting to MQTT broker...");
    });
    this.client.on("error", (err) => {
      console.error("MQTT CLIENT ERROR", err);
    });

    this.client.on("close", () => {
      console.log("MQTT CLIENT CLOSED");
    });
  }

  private setupMessageListener() {
    console.log("setupMessageListener - Listener registrado com sucesso");
    this.client.on(
      "message",
      async (topic: string, messageBuffer: Buffer<ArrayBufferLike>) => {
        const jsonStr = messageBuffer.toString();
        console.log(`Mensagem recebida no tópico ${topic}:`, jsonStr);

        try {
          if (topic === "/dht") {
            console.log("Mensagem recebida no tópico /dht:", jsonStr);
            try {
              await handleDHTMessage(jsonStr);
              return;
            } catch (err) {
              console.error("Erro ao processar mensagem MQTT:", err);
            }
          }

          if (topic.startsWith("/device/status/")) {
            console.log("Mensagem recebida no tópico /device/status/:", jsonStr);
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
