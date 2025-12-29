import { HistoryDhtService } from "@/application/services/HistoryDHTService.ts";

import { Router } from "express";
import { HistoryDHTRepository } from "@/infra/persistance/postgres/repository/history-repository.ts";
import { DHTRepository } from "@/infra/persistance/postgres/repository/dht-repository.ts";
import { HistoryDHTController } from "../controller/HIstoryDHTController.ts";

const router = Router();

const historyDhtRepository = new HistoryDHTRepository();
const dhtRepository = new DHTRepository();
const historyService = new HistoryDhtService(
  historyDhtRepository,
  dhtRepository
);
const historyDhtController = new HistoryDHTController(historyService);

router
  .post("/history/dht", (req, res) => historyDhtController.post(req, res))
  .get("/history/dht", (req, res) => historyDhtController.get(req, res));

export const historyDhtRouter = router;
