// Cookie сайту ztu.edu.ua, виявлені під час аналізу 16.12.2026 (чистий профіль браузера).
// Підвищуйте версію, коли змінюється перелік cookie або мета: згоду буде запитано знову.
export const CONSENT_VERSION = 1;
export const CONSENT_COOKIE = "cookie_consent";
export const CONSENT_DAYS = 180;

export const COOKIE_CATEGORIES = [
  {
    id: "necessary",
    title: "Необхідні",
    required: true,
    description: "Захищають форми та запам'ятовують ваш вибір щодо cookie. Без них сайт не працює, тому згода не потрібна.",
    cookies: [
      { name: "_csrf-site", provider: "ztu.edu.ua", purpose: "Захист форм від підроблених запитів", duration: "до закриття браузера" },
      { name: CONSENT_COOKIE, provider: "ztu.edu.ua", purpose: "Зберігає ваш вибір щодо cookie", duration: `${CONSENT_DAYS} днів` },
    ],
  },
  {
    id: "analytics",
    title: "Аналітика",
    required: false,
    description: "Google Analytics рахує відвідувачів і перегляди сторінок. Google отримує ідентифікатор браузера, IP-адресу та дані про пристрій.",
    cookies: [
      { name: "_ga", provider: "Google Analytics", purpose: "Розрізняє відвідувачів", duration: "400 днів" },
      { name: "_ga_0J2XHS3SL9", provider: "Google Analytics", purpose: "Зберігає стан сеансу", duration: "400 днів" },
    ],
  },
  {
    id: "media",
    title: "Відео YouTube",
    required: false,
    description: "Дозволяє показувати відео YouTube на сторінці. Google отримує IP-адресу та дані про перегляд і може використовувати їх для рекомендацій і реклами.",
    cookies: [
      { name: "YSC", provider: "YouTube", purpose: "Статистика переглядів відео", duration: "до закриття браузера" },
      { name: "VISITOR_INFO1_LIVE", provider: "YouTube", purpose: "Якість відео та рекомендації", duration: "180 днів" },
      { name: "VISITOR_PRIVACY_METADATA", provider: "YouTube", purpose: "Стан згоди в YouTube", duration: "180 днів" },
      { name: "__Secure-YNID", provider: "YouTube", purpose: "Захист від зловживань", duration: "180 днів" },
      { name: "__Secure-ROLLOUT_TOKEN", provider: "YouTube", purpose: "Поступове ввімкнення нових функцій", duration: "180 днів" },
    ],
  },
];

export const OPTIONAL_CATEGORIES = COOKIE_CATEGORIES.filter(({ required }) => !required);

// Однаковий вибір для всіх необов'язкових категорій: { analytics: false, media: false }
export const choiceForAll = (value) =>
  Object.fromEntries(OPTIONAL_CATEGORIES.map(({ id }) => [id, value]));
