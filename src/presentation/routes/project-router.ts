import { ProjectService } from "@/application/services/ProjectService.ts";
import { ProjectRepository } from "@/infra/repository/project-repository.ts";
import { Router } from "express";
import { ProjectController } from "../controller/ProjectController.ts";

const router = Router();

const projectRepository = new ProjectRepository();
const projectService = new ProjectService(projectRepository);
const projectController = new ProjectController(projectService);

router
  .post("/projects", (req, res) => projectController.post(req, res))
  .get("/projects", (req, res) => projectController.get(req, res));

export const projectRouter = router;
