/**
 * Nexa Beauty - Custom Analytics Tracker
 * 
 * A privacy-friendly, lightweight analytics tracker.
 * In a production environment, this would send data to a backend database
 * (like Supabase or Firebase) or a service like Google Analytics 4.
 * Currently, it logs events to the console and localStorage for demonstration.
 */

export type EventCategory = 'page_view' | 'button_click' | 'form_submit' | 'section_view';

export interface AnalyticsEvent {
  eventName: string;
  category: EventCategory;
  timestamp: string;
  metadata?: Record<string, any>;
}

// Track a specific event
export const trackEvent = (
  eventName: string,
  category: EventCategory,
  metadata: Record<string, any> = {}
) => {
  if (typeof window === 'undefined') return;

  const event: AnalyticsEvent = {
    eventName,
    category,
    timestamp: new Date().toISOString(),
    metadata: {
      ...metadata,
      url: window.location.pathname,
      userAgent: navigator.userAgent,
    },
  };

  // Log to console for debugging
  console.log(`[Analytics Event Tracked]: ${category} - ${eventName}`, event);

  // Send event to Google Analytics 4 (GA4) if available
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', eventName, {
      event_category: category,
      ...metadata,
    });
  }

  // In production, you might also fetch('/api/analytics', { method: 'POST', body: JSON.stringify(event) })
  
  // For demo purposes, we'll store a short history in localStorage
  try {
    const existing = JSON.parse(localStorage.getItem('nexa_analytics_events') || '[]');
    existing.push(event);
    // Keep only the last 100 events to prevent quota issues
    if (existing.length > 100) existing.shift();
    localStorage.setItem('nexa_analytics_events', JSON.stringify(existing));
  } catch (e) {
    console.error("Failed to save analytics event", e);
  }
};

// Helper for page views
export const trackPageView = (pageName: string) => {
  trackEvent(pageName, 'page_view');
};

// Helper for button clicks
export const trackButtonClick = (buttonName: string, location?: string) => {
  trackEvent(buttonName, 'button_click', { location });
};

// Helper for form submissions
export const trackFormSubmit = (formName: string, success: boolean = true) => {
  trackEvent(formName, 'form_submit', { success });
};
