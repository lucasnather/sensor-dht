import type { Serial } from "../value-objects/serial.ts";

export class HistoryDHT {
  private _id: string;
  private _serial: Serial;
  private _temperature: number;
  private _humidity: number;
  private _createdAt: Date;
  private _updatedAt: Date;

  constructor(
    _id: string,
    _serial: Serial,
    _temperature: number,
    _humidity: number,
    _createdAt: Date,
    _updatedAt: Date
  ) {
    this._id = _id;
    this._serial = _serial;
    this._temperature = _temperature;
    this._humidity = _humidity;
    this._createdAt = _createdAt || new Date();
    this._updatedAt = _updatedAt || new Date();
    this.validate();
  }

  validate() {
    if (!this._id || this._id.trim().length === 0) {
      throw new Error("HistoryDHT ID cannot be empty");
    }

    if (!this._temperature) {
      throw new Error("Temperature cannot be empty");
    }

    if (!this._humidity) {
      throw new Error("Humidity cannot be empty");
    }
  }

  id() {
    return this._id;
  }

  serial() {
    return this._serial;
  }

  temperature() {
    return this._temperature;
  }

  humidity() {
    return this._humidity;
  }

  set changeSerial(newSerial: Serial) {
    this._serial = newSerial;
    this._updatedAt = new Date();
  }

  createdAt() {
    return this._createdAt;
  }

  updatedAt() {
    return this._updatedAt;
  }
}
