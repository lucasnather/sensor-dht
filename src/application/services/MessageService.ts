import { LastEvents } from "@/infra/redis/last-events.ts";
import { EventsMessage } from "@/infra/socketio/events-message.ts";

export class MessageService {
  private static instance: MessageService | null = null;

  constructor() {}

  public static getInstance(): MessageService {
    if (!MessageService.instance) {
      MessageService.instance = new MessageService();
    }
    return MessageService.instance;
  }

  async consumeMessage(message: string) {
    const parseMessage = JSON.parse(message);

    await LastEvents.getInstance().set(parseMessage);
    EventsMessage.getInstance().emitState(message);
  }
}
