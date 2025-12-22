import type { Server, Socket } from "socket.io";

export class EventsMessage {
  private static instance: EventsMessage | null = null;
  private io: Server;

  private constructor(io: Server) {
    this.io = io;
    this.registerListeners();
  }

  static getInstance(): EventsMessage {
    if (!EventsMessage.instance) {
      throw new Error(
        "EventsMessage não inicializado. Chame init(io) primeiro."
      );
    }
    return EventsMessage.instance;
  }
  static init(io: Server): EventsMessage {
    if (!EventsMessage.instance) {
      EventsMessage.instance = new EventsMessage(io);
    }
    return EventsMessage.instance;
  }

  private registerListeners() {
    try {
      this.io.on("connection", (socket: Socket) => {
        console.log("Socket conectado:", socket.id);

        socket.on("disconnect", (reason) => {
          console.log("Socket desconectado:", socket.id, "Motivo:", reason);
        });
      });
    } catch (err) {
      console.error("Erro ao registrar listeners do socket:", err);
    }
  }

  emitState(data: string) {
    if (!this.io) return;
    try {
      // Usar volatile para reduzir backpressure em clientes lentos
      // @ts-ignore
      this.io.emit("ON_DHT_MESSAGE", { payload: data });
    } catch (err) {
      console.error("Erro ao emitir ON_DHT_MESSAGE:", err);
    }
  }

  isConnected(event: string, isConnected: boolean) {
    if (!this.io) return;
    try {
      // @ts-ignore
      this.io.volatile.emit(event, { payload: { connected: isConnected } });
    } catch (err) {
      console.error("Erro ao emitir estado de conexão:", err);
    }
  }
}
