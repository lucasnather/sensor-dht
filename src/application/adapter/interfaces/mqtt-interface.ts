export interface IMQTT {
  _connect(): void;
  disconnect(): void;
  message(topic: string, message: string): Promise<void>;
  reconnect(): void;
}
