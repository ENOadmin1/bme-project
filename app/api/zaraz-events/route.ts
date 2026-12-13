import { env } from "cloudflare:workers";

const excludedPathPrefixes = [
  "/account",
  "/admin",
  "/auth",
  "/forgot-password",
  "/login",
  "/payment",
  "/reset-password",
  "/sign-up",
];

type ContactChannel = "whatsapp" | "email" | "phone";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isPublicPath(value: unknown): value is string {
  if (
    typeof value !== "string"
    || value.length > 180
    || !value.startsWith("/")
    || value.startsWith("//")
    || value.includes("?")
    || value.includes("#")
    || value.includes("\\")
  ) {
    return false;
  }

  let normalizedPath: string;
  try {
    normalizedPath = decodeURIComponent(
      new URL(value, "https://bodymindenergyfitness.com").pathname,
    ).toLowerCase();
  } catch {
    return false;
  }

  return !excludedPathPrefixes.some(
    (prefix) => normalizedPath === prefix || normalizedPath.startsWith(`${prefix}/`),
  );
}

function isContactChannel(value: unknown): value is ContactChannel {
  return value === "whatsapp" || value === "email" || value === "phone";
}

function jsonResponse(status: number) {
  return new Response(null, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request: Request) {
  const token = env.BME_ANALYTICS_INGEST_TOKEN;
  if (!token) return jsonResponse(503);
  if (request.headers.get("Authorization") !== `Bearer ${token}`) {
    return jsonResponse(401);
  }

  const contentLength = Number(request.headers.get("Content-Length") ?? 0);
  if (contentLength > 2048) return jsonResponse(413);

  if (!request.headers.get("Content-Type")?.toLowerCase().startsWith("application/json")) {
    return jsonResponse(415);
  }

  const reader = request.body?.getReader();
  if (!reader) return jsonResponse(400);

  const chunks: Uint8Array[] = [];
  let bodySize = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    bodySize += value.byteLength;
    if (bodySize > 2048) {
      await reader.cancel();
      return jsonResponse(413);
    }
    chunks.push(value);
  }

  const bytes = new Uint8Array(bodySize);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  let payload: unknown;
  try {
    payload = JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    return jsonResponse(400);
  }

  if (!isRecord(payload) || !isPublicPath(payload.page_path)) {
    return jsonResponse(400);
  }

  const eventName = payload.event_name;
  if (eventName !== "bme_page_view" && eventName !== "bme_contact_click") {
    return jsonResponse(400);
  }
  const expectedKeys = eventName === "bme_page_view"
    ? ["event_name", "page_path"]
    : ["event_name", "page_path", "channel"];
  if (Object.keys(payload).some((key) => !expectedKeys.includes(key))) {
    return jsonResponse(400);
  }

  let channel = "";
  if (eventName === "bme_contact_click") {
    if (!isContactChannel(payload.channel)) {
      return jsonResponse(400);
    }
    channel = payload.channel;
  } else if (payload.channel !== undefined) {
    return jsonResponse(400);
  }

  try {
    env.BME_ANALYTICS.writeDataPoint({
      blobs: [eventName, payload.page_path, channel],
      doubles: [1],
    });
  } catch (error) {
    console.error("Could not write an approved BME analytics event.", error);
    return jsonResponse(503);
  }

  return jsonResponse(202);
}
