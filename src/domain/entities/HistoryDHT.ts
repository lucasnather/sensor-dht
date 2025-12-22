export class HistoryDHT {
  id: string;
  serial: string;
  temperature: number;
  humidity: number;
  createdAt: Date;
  updatedAt: Date;

  constructor(
    id: string,
    serial: string,
    temperature: number,
    humidity: number,
    createdAt: Date,
    updatedAt: Date
  ) {
    this.id = id;
    this.serial = serial;
    this.temperature = temperature;
    this.humidity = humidity;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }

  getId() {
    return this.id;
  }

  getSerial() {
    return this.serial;
  }

  getTemperature() {
    return this.temperature;
  }

  getHumidity() {
    return this.humidity;
  }

  getCreatedAt() {
    return this.createdAt;
  }

  getUpdatedAt() {
    return this.updatedAt;
  }
}
