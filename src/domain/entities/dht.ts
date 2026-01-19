import type { Serial } from "../value-objects/serial.ts";

export class DHT {
  private _id: string;
  private _projectId: string;
  private _serial: Serial;
  private _createdAt: Date;
  private _updatedAt: Date;

  constructor(
    _id: string,
    _projectId: string,
    _serial: Serial,
    _createdAt: Date,
    _updatedAt: Date
  ) {
    this._id = _id;
    this._projectId = _projectId;
    this._serial = _serial;
    this._createdAt = _createdAt || new Date();
    this._updatedAt = _updatedAt || new Date();
    this.validate()
  }

  validate() {
    if (!this._id || this._id.trim().length === 0) {
      throw new Error("DHT ID cannot be empty");
    }

    if (!this._projectId || this._projectId.trim().length === 0) {
      throw new Error("Project ID cannot be empty");
    }

  }

  id() {
    return this._id;
  }

  serial() {
    return this._serial;
  }

  projectId() {
    return this._projectId;
  }

  createdAt() {
    return this._createdAt;
  }

  updatedAt() {
    return this._updatedAt;
  }

  changeSerial(newSerial: Serial) {
    this._serial = newSerial;
    this._updatedAt = new Date();
  }

  projectName(): string {
    return "";
  }
}
