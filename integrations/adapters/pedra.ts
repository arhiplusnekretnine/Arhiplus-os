import "server-only";
import { ConnectorError, type ConnectorHealth } from "./types.js";

/**
 * Server-side Pedra API client.
 * Never import this module into a client component or expose PEDRA_API_KEY.
 * API calls are disabled until the user supplies an approved key and accepts pricing.
 */
export class PedraClient {
  readonly id = "pedra";
  private readonly baseUrl: string;
  private readonly apiKey: string;

  constructor(apiKey = process.env.PEDRA_API_KEY, baseUrl = process.env.PEDRA_API_BASE_URL) {
    if (!apiKey) throw new Error("PEDRA_API_KEY is not configured");
    this.apiKey = apiKey;
    this.baseUrl = (baseUrl || "https://app.pedra.ai/api").replace(/\/$/, "");
  }

  private async post<T>(path: string, payload: Record<string, unknown>, timeoutMs = 60_000): Promise<T> {
    let response: Response;
    try {
      response = await fetch(`${this.baseUrl}/${path.replace(/^\//, "")}`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...payload, apiKey: this.apiKey }),
        cache: "no-store",
        signal: AbortSignal.timeout(timeoutMs),
      });
    } catch {
      throw new ConnectorError("Pedra request failed before a response was received", this.id, true);
    }

    if (!response.ok) {
      const retryable = response.status === 408 || response.status === 429 || response.status >= 500;
      // Do not include provider response bodies; they may echo submitted data.
      throw new ConnectorError(`Pedra returned HTTP ${response.status}`, this.id, retryable, response.status);
    }
    return (await response.json()) as T;
  }

  healthCheck(): Promise<ConnectorHealth> {
    return this.post<{ message?: string }>("/credits", {}).then(
      () => ({ ok: true, provider: this.id, checkedAt: new Date().toISOString(), message: "API key accepted" }),
      () => ({ ok: false, provider: this.id, checkedAt: new Date().toISOString(), message: "Credential check failed; details withheld" }),
    );
  }

  enhance(imageUrl: string) {
    return this.post("/enhance", { imageUrl });
  }

  furnish(imageUrl: string, roomType: string, style: string) {
    return this.post("/furnish", { imageUrl, roomType, style });
  }

  removeObject(imageUrl: string, mode: "auto" | "mask" = "auto") {
    return this.post("/remove_object", { imageUrl, mode });
  }

  createVideo(imageUrls: string[], options: Record<string, unknown> = {}) {
    return this.post("/create_video", { imageUrls, ...options }, 10 * 60_000);
  }

  createFloorPlan(imageUrl: string, options: Record<string, unknown> = {}) {
    return this.post("/create_floor_plan", { imageUrl, ...options }, 3 * 60_000);
  }

  createVirtualTour(images: Array<{ imageUrl: string; name?: string }>, name: string) {
    return this.post("/create_virtual_tour", { images, name }, 60_000);
  }

  scheduleSocialPost(payload: Record<string, unknown>) {
    return this.post("/social/posts", payload, 60_000);
  }
}
