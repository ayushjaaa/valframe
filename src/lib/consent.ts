/**
 * Analytics cookie consent, kept in localStorage. Google Analytics only loads
 * after "granted" (UK/EU rules), and stops again if the visitor declines later.
 */
export type Consent = "granted" | "denied" | null;

const KEY = "valframe-analytics-consent";
const EVENT = "consentchange";

export function getConsent(): Consent {
  try {
    const v = localStorage.getItem(KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

export function setConsent(value: "granted" | "denied", gaId: string) {
  try {
    localStorage.setItem(KEY, value);
  } catch {
    // storage blocked: the choice still applies for this page view
  }
  if (value === "denied" && gaId) {
    // stop an already-loaded GA and remove its cookies
    (window as unknown as Record<string, boolean>)[`ga-disable-${gaId}`] = true;
    for (const c of document.cookie.split(";")) {
      const name = c.split("=")[0].trim();
      if (name.startsWith("_ga")) {
        document.cookie = `${name}=; Max-Age=0; path=/`;
        document.cookie = `${name}=; Max-Age=0; path=/; domain=${location.hostname.replace(/^www\./, ".")}`;
      }
    }
  }
  window.dispatchEvent(new Event(EVENT));
}

/** Clears the stored choice so the banner shows again ("Cookie settings"). */
export function resetConsent() {
  try {
    localStorage.removeItem(KEY);
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}

export function subscribeConsent(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}
