export class HttpError extends Error {
  readonly status: number;
  constructor(status: number);
}
export function giftCollectionUrl(slug: string): string;
export interface ClientOptions {
  baseUrl: string;
  fetchImpl?: typeof fetch;
  timeoutMs?: number;
}
export interface Client {
  get<T = unknown>(path: string, options?: { query?: Record<string, string> | URLSearchParams }): Promise<T>;
}
export function createClient(options: ClientOptions): Readonly<Client>;
