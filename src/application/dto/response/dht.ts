type Project = {
  id: string;
  name: string;
};

export type DHTResponse = {
  id: string;
  serial: string;
  project: Project;
  createdAt: Date;
  updatedAt: Date;
};
