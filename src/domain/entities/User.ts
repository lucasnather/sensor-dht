export class User {
  private _id: string;
  private _name: string;
  private _email: string;
  private _password: string;
  private _createdAt: Date;
  private _updatedAt: Date;

  constructor(
    _id: string,
    _name: string,
    _email: string,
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

  createdAt() {
    return this._createdAt;
  }

  updatedAt() {
    return this._updatedAt;
  }
}
