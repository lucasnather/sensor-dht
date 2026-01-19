import { Project } from "@/domain/entities/project.ts";
import type { ProjectUser } from "@/domain/entities/project-user.ts";
import type { IProject } from "@/domain/interfaces/i-project.ts";
import { ProjectMapper } from "@/utils/mapper/project-mapper.ts";
import type { Repository } from "typeorm";
import { AppDataSource } from "../data-source.ts";
import { PRojectEntity } from "../entities/ProjectEntity.ts";
import { UserEntity } from "../entities/UserEntity.ts";

export class ProjectRepository implements IProject {
  projectRepository: Repository<PRojectEntity>;
  userRepository: Repository<UserEntity>;

  constructor() {
    this.projectRepository = AppDataSource.getRepository(PRojectEntity);
    this.userRepository = AppDataSource.getRepository(UserEntity);
  }

  async createProject(project: Project): Promise<void> {
    const user = await this.userRepository.findOneBy({
      id: project.userId(),
    });

    const projectToSave = new PRojectEntity();
    projectToSave.id = project.id();
    projectToSave.name = project.name();
    projectToSave.users = user!;

    await this.projectRepository.insert(projectToSave);
  }

  async getProjectByName(name: string): Promise<PRojectEntity | null> {
    const project = await this.projectRepository.findOneBy({
      name,
    });

    if (!project) {
      return null;
    }

    return project;
  }

  async getProjects(): Promise<ProjectUser[]> {
    const projectsDomain: ProjectUser[] = [];

    const project = await this.projectRepository.find({
      relations: ["users"],
    });

    project.forEach((project) => {
      projectsDomain.push(ProjectMapper.toDomain(project));
    });

    return projectsDomain;
  }
}
