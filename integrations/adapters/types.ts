export type ConnectorStatus =
  | "not_researched"
  | "researched"
  | "access_request_required"
  | "config_ready"
  | "sandbox_test"
  | "active"
  | "blocked"
  | "disabled";

export interface ConnectorHealth {
  ok: boolean;
  provider: string;
  checkedAt: string;
  message: string;
}

export interface CanonicalListing {
  id: string;
  reference: string;
  title: string;
  description: string;
  propertyType: string;
  transactionType: "sale" | "rent";
  city: string;
  locality?: string;
  areaM2?: number;
  price?: number;
  currency: "BAM" | "EUR";
  approvedFactsVersion: number;
  approvedMedia: Array<{ id: string; url: string; caption?: string }>;
}

export interface PublishResult {
  provider: string;
  externalId?: string;
  url?: string;
  status: "published" | "queued" | "rejected" | "unknown";
  providerRequestId?: string;
}

export interface ConnectorAdapter {
  readonly id: string;
  readonly status: ConnectorStatus;
  healthCheck(): Promise<ConnectorHealth>;
}

export class ConnectorError extends Error {
  constructor(
    message: string,
    readonly provider: string,
    readonly retryable: boolean,
    readonly statusCode?: number,
  ) {
    super(message);
    this.name = "ConnectorError";
  }
}
