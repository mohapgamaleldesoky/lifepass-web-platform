import { ApiError, type HttpMethod, type RequestOptions } from './types';

export interface HttpClientConfig {
  baseUrl: string;
  /** Milliseconds before the request is aborted. Default 15000. */
  timeoutMs?: number;
  /** Returns the bearer token for authenticated calls. */
  getToken?: () => string | null;
}

/**
 * Thin fetch wrapper: URL building, auth header, timeout, JSON and a single
 * normalised error type. Nothing in the UI touches fetch directly.
 */
export class HttpClient {
  private readonly baseUrl: string;
  private readonly timeoutMs: number;
  private readonly getToken?: () => string | null;

  constructor(config: HttpClientConfig) {
    this.baseUrl = config.baseUrl.replace(/\/$/, '');
    this.timeoutMs = config.timeoutMs ?? 15000;
    this.getToken = config.getToken;
  }

  async request<T>(method: HttpMethod, path: string, options: RequestOptions = {}): Promise<T> {
    const url = new URL(`${this.baseUrl}${path}`, window.location.origin);
    Object.entries(options.query ?? {}).forEach(([key, value]) => {
      if (value !== undefined && value !== '') url.searchParams.set(key, String(value));
    });

    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), this.timeoutMs);
    options.signal?.addEventListener('abort', () => controller.abort(), { once: true });

    const headers: Record<string, string> = { Accept: 'application/json', ...options.headers };
    if (options.body !== undefined) headers['Content-Type'] = 'application/json';
    const token = this.getToken?.();
    if (token) headers.Authorization = `Bearer ${token}`;

    let response: Response;
    try {
      response = await fetch(url.toString(), {
        method,
        headers,
        signal: controller.signal,
        body: options.body === undefined ? undefined : JSON.stringify(options.body),
      });
    } catch (error) {
      window.clearTimeout(timer);
      const aborted = error instanceof DOMException && error.name === 'AbortError';
      throw new ApiError(aborted ? 'The request timed out. Please try again.' : 'Cannot reach the LifePass service. Check your connection.', {
        code: aborted ? 'timeout' : 'network_error',
      });
    }
    window.clearTimeout(timer);

    if (response.status === 204) return undefined as T;

    const text = await response.text();
    const payload = text ? safeJson(text) : undefined;

    if (!response.ok) {
      const message = (payload && typeof payload === 'object' && 'message' in payload && String(payload.message)) || `Request failed (${response.status}).`;
      const fieldErrors = (payload && typeof payload === 'object' && 'fieldErrors' in payload ? (payload.fieldErrors as Record<string, string>) : undefined);
      throw new ApiError(message, { status: response.status, code: `http_${response.status}`, fieldErrors });
    }

    return payload as T;
  }
}

function safeJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}
