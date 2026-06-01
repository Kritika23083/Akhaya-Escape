/**
 * Lightweight analytics utility.
 * In a real production app, this would connect to PostHog, Google Analytics, or Mixpanel.
 * For Phase 7, we will log important events to our database's EventLog model.
 */

export async function trackEvent(eventName: string, path: string, metadata?: any) {
  try {
    // We send a POST request to our internal API
    fetch("/api/analytics/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        eventName,
        path,
        metadata: metadata ? JSON.stringify(metadata) : undefined,
      }),
    }).catch(() => {
      // Ignore network errors so it doesn't break UI
    });
  } catch (error) {
    // Failsafe
  }
}
