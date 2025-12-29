import type { PRojectEntity } from "@/infra/persistance/postgres/entities/ProjectEntity.ts";
import type { Project } from "../entities/Project.ts";
import type { ProjectUser } from "../entities/ProjectUser.ts";

export interface IProject {
  createProject(project: Project): Promise<void>;
  getProjectByName(name: string): Promise<PRojectEntity | null>;
  getProjects(): Promise<ProjectUser[]>;
}
