export interface PublisherInterface {
  publisher(message: string): Promise<void>;
}

export interface ConsumerInterface {
  consumer(): Promise<string | void>;
}
