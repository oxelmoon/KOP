import { COOKIE_CATEGORIES } from "../config/cookies";
import { deleteCookie, setCookie } from "./cookies";

const ANALYTICS_COOKIES = COOKIE_CATEGORIES.find(({ id }) => id === "analytics").cookies;

/**
 * Імітація Google Analytics: cookie з'являються лише після згоди та зникають після відкликання.
 * Справжній gtag.js не підключено, щоб не надсилати тестові дані в статистику університету.
 */
export function applyAnalyticsConsent(allowed) {
  ANALYTICS_COOKIES.forEach(({ name }) => {
    if (allowed) setCookie(name, "demo", 400);
    else deleteCookie(name);
  });
}
