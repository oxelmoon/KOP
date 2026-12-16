import { create } from "zustand";
import { CONSENT_COOKIE, CONSENT_DAYS, CONSENT_VERSION, OPTIONAL_CATEGORIES } from "../config/cookies";
import { getCookie, setCookie } from "../utils/cookies";
import { applyAnalyticsConsent } from "../utils/demoAnalytics";

// Згода дійсна, лише якщо збігається версія і для кожної категорії є явне true або false.
function readConsent() {
  try {
    const saved = JSON.parse(getCookie(CONSENT_COOKIE));
    const isValid =
      saved?.version === CONSENT_VERSION &&
      OPTIONAL_CATEGORIES.every(({ id }) => typeof saved.choice?.[id] === "boolean");
    return isValid ? saved : null;
  } catch {
    return null;
  }
}

/** Стор згоди на cookie. consent === null означає, що вибору ще немає і все необов'язкове вимкнено. */
export const useConsentStore = create()((set) => ({
  consent: readConsent(),
  isSettingsOpen: false,

  saveConsent: (choice) => {
    const consent = { version: CONSENT_VERSION, date: new Date().toISOString(), choice };
    setCookie(CONSENT_COOKIE, JSON.stringify(consent), CONSENT_DAYS);
    applyAnalyticsConsent(choice.analytics);
    set({ consent, isSettingsOpen: false });
  },

  openSettings: () => set({ isSettingsOpen: true }),
  closeSettings: () => set({ isSettingsOpen: false }),
}));

// Якщо чинної згоди немає (термін минув або змінилася версія), старі cookie аналітики не залишаються.
if (!useConsentStore.getState().consent) applyAnalyticsConsent(false);

export const selectIsAllowed = (category) => (state) => state.consent?.choice[category] === true;
