"use client";

import { useEffect, useRef, useState } from "react";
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

type AnalyticsConsent = "accepted" | "rejected" | null;

const consentStorageKey = "bme-analytics-consent";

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
  const [consent, setConsent] = useState<AnalyticsConsent>(null);
  const [consentLoaded, setConsentLoaded] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const lastTrackedPath = useRef<string | null>(null);

  useEffect(() => {
    let savedConsent: AnalyticsConsent = null;
    try {
      const savedValue = window.localStorage.getItem(consentStorageKey);
      if (savedValue === "accepted" || savedValue === "rejected") {
        savedConsent = savedValue;
      }
    } catch (error) {
      console.warn("Could not read BME analytics preferences in this browser.", error);
    }

    const frame = window.requestAnimationFrame(() => {
      setConsent(savedConsent);
      setConsentLoaded(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!consentLoaded || consent !== "accepted" || isExcludedPath(pathname)) return;

    if (lastTrackedPath.current !== pathname) {
      lastTrackedPath.current = pathname;
      trackEvent("bme_page_view", { page_path: pathname });
    }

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
  }, [consent, consentLoaded, pathname]);

  function chooseConsent(nextConsent: Exclude<AnalyticsConsent, null>) {
    try {
      window.localStorage.setItem(consentStorageKey, nextConsent);
    } catch (error) {
      console.warn("Could not save BME analytics preferences in this browser.", error);
    }
    if (nextConsent === "accepted") lastTrackedPath.current = null;
    setConsent(nextConsent);
    setShowPreferences(false);
  }

  if (!consentLoaded || isExcludedPath(pathname)) return null;

  if (consent !== null && !showPreferences) {
    return (
      <button
        className="analytics-preferences-button"
        type="button"
        onClick={() => setShowPreferences(true)}
      >
        Cookie settings
      </button>
    );
  }

  return (
    <aside className="analytics-consent" aria-label="Cookie preferences">
      <div>
        <strong>Cookie preferences</strong>
        <p>
          We use essential cookies and similar technologies to keep BME working. With your
          permission, we also use privacy-limited analytics to understand public page visits and
          contact-link clicks. Analytics never includes account, attendance, workout, or payment
          information.
        </p>
      </div>
      <div className="analytics-consent-actions">
        <button type="button" onClick={() => chooseConsent("accepted")}>
          Allow analytics
        </button>
        <button type="button" onClick={() => chooseConsent("rejected")}>
          {consent === "rejected" ? "Keep analytics off" : "Reject analytics"}
        </button>
        {consent !== null && (
          <button
            type="button"
            className="analytics-consent-close"
            onClick={() => setShowPreferences(false)}
          >
            Close
          </button>
        )}
      </div>
    </aside>
  );
}
