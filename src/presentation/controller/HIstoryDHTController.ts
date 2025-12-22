import type { HistoryDhtService } from "@/application/services/HistoryDHTService.ts";
import type { Request, Response } from "express";

export class HistoryDHTController {
  historyDhtService: HistoryDhtService;

  constructor(historyDhtService: HistoryDhtService) {
    this.historyDhtService = historyDhtService;
  }

  async post(req: Request, res: Response) {
    const { serial, temperature, humidity } = req.body;

    try {
      const historyDHTCreated = await this.historyDhtService.createHistoryDht({
        humidity,
        serial,
        temperature,
      });
      return res.status(201).json(historyDHTCreated);
    } catch (error: any) {
      return res.status(400).json({ error: error.message });
    }
  }

  async get(req: Request, res: Response) {
    const dhts = await this.historyDhtService.getDhts();
    return res.status(200).json(dhts);
  }
}
