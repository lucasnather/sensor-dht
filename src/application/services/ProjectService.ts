import { Project } from "@/domain/entities/Project.ts";
import type { IProject } from "@/domain/interfaces/IProject.ts";
import crypto from "node:crypto";
import type { CreateProjectDTO } from "../dto/request/project.ts";
import type { ProjectReponse } from "../dto/response/project.ts";
import { ProjectRepository } from "@/infra/persistance/postgres/repository/project-repository.ts";

export class ProjectService {
  static singleton: ProjectService;

  constructor(private readonly projectRepository: IProject) {
    this.projectRepository = projectRepository;
  }

  static getInstance() {
    if (!this.singleton) {
      this.singleton = new ProjectService(new ProjectRepository());
    }
    return this.singleton;
  }

  async createProject(project: CreateProjectDTO): Promise<Project> {
    const getProjectByName = await this.projectRepository.getProjectByName(
      project.name
    );
    if (getProjectByName) {
      throw new Error("Project already exists");
    }

    const uuid = crypto.randomUUID();

    const projectDomain = new Project(
      uuid,
      project.userId,
      project.name,
      new Date(),
      new Date()
    );

    await this.projectRepository.createProject(projectDomain);

    return projectDomain;
  }

  async getProjects(): Promise<ProjectReponse[]> {
    const project = await this.projectRepository.getProjects();

    return project.map((project) => ({
      id: project.getId(),
      name: project.getName(),
      createdAt: project.getCreatedAt(),
      updatedAt: project.getUpdatedAt(),
      user: {
        id: project.getUserId(),
        name: project.getUser(),
        email: project.getUserEmail(),
      },
    }));
  }
}
