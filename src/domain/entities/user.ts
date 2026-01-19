import type { Email } from "../value-objects/email.ts";

export class User {
  private _id: string;
  private _name: string;
  private _email: Email;
  private _password: string;
  private _createdAt: Date;
  private _updatedAt: Date;

  constructor(
    _id: string,
    _name: string,
    _email: Email,
    _password: string,
    _createdAt: Date,
    _updatedAt: Date
  ) {
    this._id = _id;
    this._name = _name;
    this._email = _email;
    this._password = _password;
    this._createdAt = _createdAt;
    this._updatedAt = _updatedAt;
    this.validate()
  }

  validate() {
    if (!this._id || this._id.trim().length === 0) {
      throw new Error("User ID cannot be empty");
    }

    if (!this._name || this._name.trim().length === 0) {
      throw new Error("User name cannot be empty");
    }

    if (!this._password || this._password.trim().length === 0) {
      throw new Error("User password cannot be empty");
    }
  }

  id() {
    return this._id;
  }

  name() {
    return this._name;
  }

  email() {
    return this._email;
  }

  password() {
    return this._password;
  }

  set changeEmail(email: Email) {
    this._email = email;
  }

  createdAt() {
    return this._createdAt;
  }

  updatedAt() {
    return this._updatedAt;
  }
}
