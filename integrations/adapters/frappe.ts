import "server-only";
import { ConnectorError, type ConnectorHealth } from "./types.js";

/**
 * Minimal server-side Frappe REST client for the local CRM pilot.
 * Configure only with a dedicated API user and least-privilege roles.
 * Do not use Administrator credentials in a production integration.
 */
export class FrappeClient {
  readonly id = "frappe_crm";
  private readonly baseUrl: string;
  private readonly apiKey: string;
  private readonly apiSecret: string;

  constructor(
    baseUrl = process.env.FRAPPE_BASE_URL,
    apiKey = process.env.FRAPPE_API_KEY,
    apiSecret = process.env.FRAPPE_API_SECRET,
  ) {
    if (!baseUrl || !apiKey || !apiSecret) throw new Error("Frappe CRM connection is not configured");
    this.baseUrl = baseUrl.replace(/\/$/, "");
    this.apiKey = apiKey;
    this.apiSecret = apiSecret;
  }

  private async request<T>(path: string, init: RequestInit = {}): Promise<T> {
    const response = await fetch(`${this.baseUrl}${path}`, {
      ...init,
      headers: {
        authorization: `token ${this.apiKey}:${this.apiSecret}`,
        "content-type": "application/json",
        ...(init.headers || {}),
      },
      cache: "no-store",
      signal: AbortSignal.timeout(20_000),
    }).catch(() => {
      throw new ConnectorError("Frappe CRM did not respond", this.id, true);
    });

    if (!response.ok) {
      const retryable = response.status === 408 || response.status === 429 || response.status >= 500;
      throw new ConnectorError(`Frappe CRM returned HTTP ${response.status}`, this.id, retryable, response.status);
    }
    return (await response.json()) as T;
  }

  async healthCheck(): Promise<ConnectorHealth> {
    try {
      await this.request("/api/method/frappe.auth.get_logged_user");
      return { ok: true, provider: this.id, checkedAt: new Date().toISOString(), message: "Authenticated" };
    } catch {
      return { ok: false, provider: this.id, checkedAt: new Date().toISOString(), message: "Connection or credential check failed" };
    }
  }

  list<T>(doctype: string, fields: string[] = ["name"], limit = 50) {
    const params = new URLSearchParams({
      fields: JSON.stringify(fields),
      limit_page_length: String(Math.min(Math.max(limit, 1), 200)),
    });
    return this.request<{ data: T[] }>(`/api/resource/${encodeURIComponent(doctype)}?${params}`);
  }

  create<T>(doctype: string, data: Record<string, unknown>) {
    return this.request<{ data: T }>(`/api/resource/${encodeURIComponent(doctype)}`, {
      method: "POST",
      body: JSON.stringify(data),
    });
  }
}
