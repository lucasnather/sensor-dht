import type { DhtService } from "@/application/services/DHTService.ts";
import type { Request, Response } from "express";

export class DHTController {
  dhtService: DhtService;

  constructor(dhtService: DhtService) {
    this.dhtService = dhtService;
  }

  async post(req: Request, res: Response) {
    const { serial, projectId } = req.body;

    try {
      const dhtCreated = await this.dhtService.createDht({
        projectId,
        serial,
      });
      return res.status(201).json(dhtCreated);
    } catch (error: any) {
      return res.status(400).json({ error: error.message });
    }
  }

  async get(req: Request, res: Response) {
    const dhts = await this.dhtService.getDhts();
    return res.status(200).json(dhts);
  }
}
