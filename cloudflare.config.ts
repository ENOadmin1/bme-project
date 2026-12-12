import { bindings, defineConfig, defineWorker } from "cf/config";
import { createWorkersResponseStoreServiceBindingConfig } from "@vinext/cloudflare/cache/config";

const responseStore = await createWorkersResponseStoreServiceBindingConfig({
  worker: {
    name: "bme-project-response-store",
    compatibilityDate: "2026-12-10",
  },
  bucket: "bme-project-response-store-cache-bodies",
});

function requiredBuildVariable(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required Cloudflare Build variable: ${name}`);
  }
  return value;
}

export const responseStoreServiceBinding = responseStore.serviceBindingWorker;

export default defineConfig({
  worker: defineWorker({
    ...responseStore.applicationWorker,
    name: "bme-project",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-11",
    workersDev: false,
    previewUrls: false,
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ...responseStore.applicationWorker.env,
      ASSETS: bindings.assets(),
      IMAGES: bindings.images(),
      NEXT_PUBLIC_SITE_URL: bindings.text(
        requiredBuildVariable("NEXT_PUBLIC_SITE_URL"),
      ),
      NEXT_PUBLIC_SUPABASE_URL: bindings.text(
        requiredBuildVariable("NEXT_PUBLIC_SUPABASE_URL"),
      ),
      NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: bindings.text(
        requiredBuildVariable("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY"),
      ),
    },
  }),
});
