import { DhtService } from "@/application/services/DHTService.ts";
import { DHTRepository } from "@/infra/repository/dht-repository.ts";
import { Router } from "express";
import { DHTController } from "../controller/DHTController.ts";

const router = Router();

const dhtRepository = new DHTRepository();
const dhtService = new DhtService(dhtRepository);
const dhtController = new DHTController(dhtService);

router
  .post("/dhts", (req, res) => dhtController.post(req, res))
  .get("/dhts", (req, res) => dhtController.get(req, res));

export const dhtRouter = router;
