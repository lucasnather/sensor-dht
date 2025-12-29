export class Project {
  private _id: string;
  private _name: string;
  private _userId: string;
  private _createdAt: Date;
  private _updatedAt: Date;
  constructor(
    _id: string,
    _userId: string,
    _name: string,
    _createdAt: Date,
    _updatedAt: Date
  ) {
    this._id = _id;
    this._userId = _userId;
    this._name = _name;
    this._createdAt = _createdAt || new Date();
    this._updatedAt = _updatedAt || new Date();
    this.validate();
  }

  id() {
    return this._id;
  }

  validate() {
    if (!this._id || this._id.trim().length === 0) {
      throw new Error("Project ID cannot be empty");
    }

    if (!this._name || this._name.trim().length === 0) {
      throw new Error("Project name cannot be empty");
    }

    if (this.userId().trim().length === 0) {
      throw new Error("User ID cannot be empty");
    }
  }

  name() {
    return this._name;
  }

  changeName(newName: string) {
    this._name = newName;
  }

  userId() {
    return this._userId;
  }

  createdAt() {
    return this._createdAt;
  }

  updatedAt() {
    return this._updatedAt;
  }
}
