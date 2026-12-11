import { headers, type UnsafeUnwrappedHeaders } from "next/headers";

export type MiddlewareAuthUser = {
  id: string;
  email: string | null;
  app_metadata: {
    role: string;
  };
  user_metadata: {
    full_name: string;
  };
};

function decodeHeader(value: string | null) {
  if (!value) return "";
  try {
    return decodeURIComponent(value);
  } catch {
    return "";
  }
}

export function getMiddlewareAuthUser(): MiddlewareAuthUser | null {
  const requestHeaders = (/* @next-codemod-error Await this API and update its callers; remove the temporary UnsafeUnwrappedHeaders cast after repairing the migration. */
  headers() as unknown as UnsafeUnwrappedHeaders);
  const id = requestHeaders.get("x-bme-auth-user-id");
  if (!id) return null;

  return {
    id,
    email: decodeHeader(requestHeaders.get("x-bme-auth-user-email")) || null,
    app_metadata: {
      role: requestHeaders.get("x-bme-auth-user-role") ?? "",
    },
    user_metadata: {
      full_name: decodeHeader(requestHeaders.get("x-bme-auth-user-name")),
    },
  };
}
