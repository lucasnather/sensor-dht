import "dotenv/config";
import express, { type Request, type Response } from "express";
import { createServer } from "node:http";
import "reflect-metadata";
import { Server } from "socket.io";
import { Mqtt } from "./infra/adapter/mqtt/mqtt.ts";
import { Consumer } from "./infra/adapter/rabbitmq/consumer.ts";
import { EventsMessage } from "./presentation/socketio/events-message.ts";
import { dhtRouter } from "./presentation/routes/dht-router.ts";
import { historyDhtRouter } from "./presentation/routes/history-dht-router.ts";
import { projectRouter } from "./presentation/routes/project-router.ts";
import { initServices } from "./utils/init-services.ts";
import { AppDataSource } from "./infra/persistance/postgres/data-source.ts";

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: "*",
  },
});

EventsMessage.init(io);
app.use(express.json());

app.get("/health", (req: Request, res: Response) => {
  res.status(200).json({
    status: "healthy",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

app.use("/api", projectRouter);
app.use("/api", dhtRouter);
app.use("/api", historyDhtRouter);

try {
  await AppDataSource.initialize();
  initServices();
  Mqtt.getInstance();
  Consumer.getInstance().consumer();
  console.log("Connected to the database successfully.");
 
} catch (error) {
  console.error(error);
}

httpServer.listen(process.env.PORT, () => {
  console.log(`Server running on port http://localhost:${process.env.PORT}/health`);
});
