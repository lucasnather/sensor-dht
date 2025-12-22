import { DHT } from "./Dht.ts";

type Project = {
  id: string;
  name: string;
};

export class DHTProject extends DHT {
  project: Project;

  constructor(
    id: string,
    projectId: string,
    serial: string,
    createdAt: Date,
    updatedAt: Date,
    project: Project
  ) {
    super(id, projectId, serial, createdAt, updatedAt);
    this.project = project;
  }

  getProjectName(): string {
    return this.project.name;
  }
}
