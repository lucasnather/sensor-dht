type User = {
  id: string;
  name: string;
  email: string;
};

export type ProjectReponse = {
  id: string;
  name: string;
  user: User;
  createdAt: Date;
  updatedAt: Date;
};
