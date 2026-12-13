"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

declare global {
  interface Window {
    zaraz?: {
      track: (
        eventName: string,
        eventProperties?: Record<string, string>,
      ) => Promise<unknown>;
    };
  }
}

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

function isExcludedPath(pathname: string) {
  return excludedPathPrefixes.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

function trackEvent(eventName: string, properties: Record<string, string>) {
  if (typeof window === "undefined" || !window.zaraz) return;

  void window.zaraz.track(eventName, properties).catch((error: unknown) => {
    console.error(`Could not send Zaraz event "${eventName}".`, error);
  });
}

function getContactChannel(href: string): string | null {
  if (href.startsWith("mailto:")) return "email";
  if (href.startsWith("tel:")) return "phone";

  try {
    const hostname = new URL(href, window.location.href).hostname;
    if (
      hostname === "wa.me"
      || hostname === "whatsapp.com"
      || hostname.endsWith(".whatsapp.com")
    ) {
      return "whatsapp";
    }
  } catch {
    return null;
  }

  return null;
}

export default function ZarazAnalytics() {
  const pathname = usePathname();

  useEffect(() => {
    if (isExcludedPath(pathname)) return;

    trackEvent("bme_page_view", { page_path: pathname });

    function handleClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;

      const link = event.target.closest("a[href]");
      if (!link) return;

      const channel = getContactChannel(link.getAttribute("href") ?? "");
      if (!channel) return;

      trackEvent("bme_contact_click", { channel, page_path: pathname });
    }

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [pathname]);

  return null;
}
