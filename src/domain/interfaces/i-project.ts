import type { PRojectEntity } from "@/infra/persistance/postgres/entities/ProjectEntity.ts";
import type { Project } from "../entities/project.ts";
import type { ProjectUser } from "../entities/project-user.ts";

export interface IProject {
  createProject(project: Project): Promise<void>;
  getProjectByName(name: string): Promise<PRojectEntity | null>;
  getProjects(): Promise<ProjectUser[]>;
}
