"use client";

import { useSyncExternalStore } from "react";

export type SupportedBrowser = "chrome" | "edge" | "opera" | "firefox";

export interface BrowserStoreConfig {
  id: SupportedBrowser;
  name: string;
  ctaLabel: string;
  url: string;
}

function normalizeStoreUrl(raw: string | undefined): string {
  const trimmed = raw?.trim() ?? "";
  if (!trimmed) return "";
  if (trimmed.startsWith("https://") || trimmed.startsWith("http://")) {
    return trimmed;
  }
  return "";
}

// Note: NEXT_PUBLIC_* env keys must be accessed statically for Next.js client bundling.
export const BROWSER_STORE_MAP: Record<SupportedBrowser, BrowserStoreConfig> = {
  chrome: {
    id: "chrome",
    name: "Chrome",
    ctaLabel: "Add to Chrome",
    url: normalizeStoreUrl(process.env.NEXT_PUBLIC_STORE_CHROME_URL),
  },
  edge: {
    id: "edge",
    name: "Microsoft Edge",
    ctaLabel: "Add to Edge",
    url: normalizeStoreUrl(process.env.NEXT_PUBLIC_STORE_EDGE_URL),
  },
  opera: {
    id: "opera",
    name: "Opera",
    ctaLabel: "Add to Opera",
    url: normalizeStoreUrl(process.env.NEXT_PUBLIC_STORE_OPERA_URL),
  },
  firefox: {
    id: "firefox",
    name: "Firefox",
    ctaLabel: "Add to Firefox",
    url: normalizeStoreUrl(process.env.NEXT_PUBLIC_STORE_FIREFOX_URL),
  },
};

export const BROWSER_STORE_LIST: readonly BrowserStoreConfig[] = [
  BROWSER_STORE_MAP.chrome,
  BROWSER_STORE_MAP.edge,
  BROWSER_STORE_MAP.opera,
  BROWSER_STORE_MAP.firefox,
];

/** Detect the visitor's browser cleanly from navigator.userAgent. */
export function detectBrowserFromUserAgent(userAgent: string): SupportedBrowser {
  if (!userAgent) return "chrome";
  if (/EdgA?\/|Edge\//i.test(userAgent)) return "edge";
  if (/OPR\/|Opera/i.test(userAgent)) return "opera";
  if (/Firefox\//i.test(userAgent)) return "firefox";
  return "chrome";
}

const noopSubscribe = () => () => {};
const getServerBrowser = (): SupportedBrowser => "chrome";
const getClientBrowser = (): SupportedBrowser => {
  if (typeof navigator === "undefined") return "chrome";
  return detectBrowserFromUserAgent(navigator.userAgent);
};

/** SSR-safe hook returning the detected browser after hydration. */
export function useDetectedBrowser(): SupportedBrowser {
  return useSyncExternalStore(
    noopSubscribe,
    getClientBrowser,
    getServerBrowser
  );
}

/** Resolve label, icon browser, and destination URL for a detected browser. */
export function resolveInstallTarget(detected: SupportedBrowser): {
  browser: SupportedBrowser;
  label: string;
  href: string;
  isExternal: boolean;
} {
  const direct = BROWSER_STORE_MAP[detected];
  if (direct.url) {
    return {
      browser: detected,
      label: direct.ctaLabel,
      href: direct.url,
      isExternal: true,
    };
  }

  // Chromium browsers (Edge, Opera) can also install Chrome Web Store packages directly
  const chromeFallbackUrl = BROWSER_STORE_MAP.chrome.url;
  if ((detected === "edge" || detected === "opera") && chromeFallbackUrl) {
    return {
      browser: detected,
      label: direct.ctaLabel,
      href: chromeFallbackUrl,
      isExternal: true,
    };
  }

  return {
    browser: detected,
    label: direct.ctaLabel,
    href: "/#get-webvault",
    isExternal: false,
  };
}
