import CookieConsent from "../../components/CookieConsent/CookieConsent";
import CookieTable from "../../components/CookieConsent/CookieTable";
import Button from "../../components/Button/Button";
import { COOKIE_CATEGORIES, choiceForAll } from "../../config/cookies";
import { selectIsAllowed, useConsentStore } from "../../store/consentStore";
import { getCookieNames } from "../../utils/cookies";
import styles from "./GdprPage.module.css";

// Відео з головної сторінки ztu.edu.ua.
const VIDEO_URL = "https://www.youtube.com/embed/OQmk-juCOkE";

// Навчальна демонстрація: як міг би працювати вибір cookie на сайті ztu.edu.ua.
export default function GdprPage() {
  const { consent, saveConsent, openSettings } = useConsentStore();
  const isVideoAllowed = useConsentStore(selectIsAllowed("media"));
  const isAnalyticsAllowed = useConsentStore(selectIsAllowed("analytics"));
  const cookieNames = getCookieNames();

  return (
    <div className={styles.page}>
      <main>
        <h1>Cookie та GDPR: ztu.edu.ua</h1>
        <p>
          Навчальна демонстрація, не офіційний сайт Житомирської політехніки. Вона показує, як
          вибір cookie керує сервісами, які використовує ztu.edu.ua.
        </p>

        <section className={styles.card}>
          <h2>Відео про університет</h2>
          {isVideoAllowed ? (
            <iframe
              className={styles.video}
              src={VIDEO_URL}
              title="Відео Житомирської політехніки на YouTube"
              allowFullScreen
            />
          ) : (
            <div className={styles.placeholder}>
              <p>
                Відео розміщено на YouTube. Після ввімкнення Google отримає вашу IP-адресу та
                встановить свої cookie.
              </p>
              <Button
                variant="secondary"
                onClick={() =>
                  saveConsent({ ...choiceForAll(false), ...consent?.choice, media: true })
                }
              >
                Дозволити відео YouTube
              </Button>
            </div>
          )}
        </section>

        <section className={styles.card} aria-live="polite">
          <h2>Поточний стан</h2>
          <ul>
            <li>
              Вибір: {consent ? `збережено ${new Date(consent.date).toLocaleString("uk-UA")}` : "ще не зроблено"}
            </li>
            <li>Аналітика (імітація): {isAnalyticsAllowed ? "увімкнено" : "вимкнено"}</li>
            <li>Відео YouTube: {isVideoAllowed ? "увімкнено" : "вимкнено"}</li>
            <li>Cookie цієї сторінки: {cookieNames.length ? cookieNames.join(", ") : "немає"}</li>
          </ul>
        </section>

        <section id="cookie-policy" className={styles.card}>
          <h2>Політика cookie</h2>
          <p>
            Перелік описує cookie сайту ztu.edu.ua станом на 16.12.2026. У цій демонстрації
            аналітика імітується: дані в Google Analytics не надсилаються. Відео YouTube справжнє.
          </p>
          {COOKIE_CATEGORIES.map(({ id, title, description, cookies }) => (
            <div key={id}>
              <h3>{title}</h3>
              <p>{description}</p>
              <CookieTable cookies={cookies} />
            </div>
          ))}
          <h3>Хто обробляє дані</h3>
          <p>
            Сайт ztu.edu.ua належить Державному університету «Житомирська політехніка»,
            rector@ztu.edu.ua. Дані аналітики та відео отримує Google, зокрема на серверах поза
            межами ЄС та України.{" "}
            <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">
              Політика конфіденційності Google
            </a>
          </p>
          <h3>Правова підстава та ваші права</h3>
          <p>
            Необов'язкові cookie працюють лише за вашою згодою (ст. 6(1)(a) GDPR). Ви можете
            відкликати її будь-коли, а також отримати доступ до своїх даних, виправити чи видалити
            їх, обмежити обробку та поскаржитися до наглядового органу.
          </p>
          <p>
            Після відкликання ми видаляємо cookie аналітики та прибираємо відео. Cookie, які вже
            встановив YouTube, можна видалити лише в налаштуваннях браузера.
          </p>
        </section>
      </main>

      <footer className={styles.footer}>
        <Button variant="secondary" onClick={openSettings}>Налаштування cookie</Button>
      </footer>

      <CookieConsent />
    </div>
  );
}
