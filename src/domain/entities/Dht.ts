export class DHT {
  id: string;
  projectId: string;
  serial: string;
  createdAt: Date;
  updatedAt: Date;

  constructor(
    id: string,
    projectId: string,
    serial: string,
    createdAt: Date,
    updatedAt: Date
  ) {
    this.id = id;
    this.projectId = projectId;
    this.serial = serial;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }

  getId() {
    return this.id;
  }

  getSerial() {
    return this.serial;
  }

  getProjectId() {
    return this.projectId;
  }

  getCreatedAt() {
    return this.createdAt;
  }

  getUpdatedAt() {
    return this.updatedAt;
  }

  getProjectName(): string {
    return "";
  }
}
