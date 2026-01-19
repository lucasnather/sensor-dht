import { Project } from "@/domain/entities/project.ts";
import { ProjectUser } from "@/domain/entities/project-user.ts";
import { PRojectEntity } from "@/infra/persistance/postgres/entities/ProjectEntity.ts";

export class ProjectMapper {
  static toDomain(projectEntity: PRojectEntity): ProjectUser {
    const user = {
      id: projectEntity.users.id,
      name: projectEntity.users.name,
      email: projectEntity.users.email,
    };
    const project = new ProjectUser(
      projectEntity.id,
      projectEntity.users.id,
      projectEntity.name,
      user,
      projectEntity.createdAt,
      projectEntity.updatedAt
    );

    return project;
  }

  static toEntity(project: Project): PRojectEntity {
    const projectEntity = new PRojectEntity();
    projectEntity.id = project.id();
    projectEntity.name = project.name();
    projectEntity.createdAt = project.createdAt();
    projectEntity.users.id = project.userId();
    return projectEntity;
  }
}
