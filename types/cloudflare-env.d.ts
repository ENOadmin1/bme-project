/// <reference types="@cloudflare/workers-types" />

export {};

declare global {
  namespace Cloudflare {
    interface Env {
      BME_ANALYTICS: AnalyticsEngineDataset;
      BME_ANALYTICS_INGEST_TOKEN: string;
    }
  }
}
