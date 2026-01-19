import type { Email } from "../value-objects/email.ts";
import { Project } from "./project.ts";

type User = {
  id: string;
  name: string;
  email: Email;
};

export class ProjectUser extends Project {
  user: User;

  constructor(
    id: string,
    userId: string,
    name: string,
    user: User,
    createdAt: Date,
    updatedAt: Date
  ) {
    super(id, userId, name, createdAt, updatedAt);
    this.user = user;
  }

  getUserId() {
    return this.user.id;
  }

  getUser() {
    return this.user.name;
  }

  getUserEmail() {
    return this.user.email;
  }

  set changeEmail(email: Email) {
    this.user.email = email;
  }
}
