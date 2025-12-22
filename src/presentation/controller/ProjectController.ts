import type { ProjectService } from "@/application/services/ProjectService.ts";
import type { Request, Response } from "express";

export class ProjectController {
  projectService: ProjectService;

  constructor(projectService: ProjectService) {
    this.projectService = projectService;
  }

  async post(req: Request, res: Response) {
    const { name, userId } = req.body;

    try {
      const projectCreated = await this.projectService.createProject({
        name,
        userId,
      });
      return res.status(201).json(projectCreated);
    } catch (error: any) {
      return res.status(400).json({ error: error.message });
    }
  }

  async get(req: Request, res: Response) {
    const projects = await this.projectService.getProjects();
    return res.status(200).json(projects);
  }
}
