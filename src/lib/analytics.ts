/**
 * Nexa Beauty - Lightweight Client Analytics Tracker
 *
 * Logs interactions to localStorage (up to 100 recent events) for local preview
 * and dispatches events to GA4 when `window.gtag` is configured.
 */

export type EventCategory = "page_view" | "button_click" | "form_submit" | "section_view";

export type EventMetadata = Record<string, string | number | boolean | undefined>;

export interface AnalyticsEvent {
  eventName: string;
  category: EventCategory;
  timestamp: string;
  metadata?: EventMetadata;
}

interface WindowWithGtag extends Window {
  gtag?: (
    command: "event" | "config" | "js",
    targetIdOrEventName: string | Date,
    params?: EventMetadata
  ) => void;
}

const STORAGE_KEY = "nexa_analytics_events";

export const trackEvent = (
  eventName: string,
  category: EventCategory,
  metadata: EventMetadata = {}
) => {
  if (typeof window === "undefined") return;

  const event: AnalyticsEvent = {
    eventName,
    category,
    timestamp: new Date().toISOString(),
    metadata: {
      ...metadata,
      url: window.location.pathname,
    },
  };

  if (process.env.NODE_ENV === "development") {
    console.debug(`[Analytics]: ${category} - ${eventName}`, event);
  }

  const win = window as WindowWithGtag;
  if (typeof win.gtag === "function") {
    win.gtag("event", eventName, {
      event_category: category,
      ...metadata,
    });
  }

  try {
    const existing: AnalyticsEvent[] = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "[]"
    );
    existing.push(event);
    if (existing.length > 100) existing.shift();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
  } catch {
    // Ignore storage quota / private mode failures gracefully
  }
};

export const getStoredAnalyticsEvents = (): AnalyticsEvent[] => {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as AnalyticsEvent[]) : [];
  } catch {
    return [];
  }
};

export const trackPageView = (pageName: string) => {
  trackEvent(pageName, "page_view");
};

export const trackButtonClick = (buttonName: string, location?: string) => {
  trackEvent(buttonName, "button_click", location ? { location } : {});
};

export const trackFormSubmit = (formName: string, success = true) => {
  trackEvent(formName, "form_submit", { success });
};
