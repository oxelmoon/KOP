import { choiceForAll } from "../../config/cookies";
import { useConsentStore } from "../../store/consentStore";
import Button from "../Button/Button";
import Modal from "../Modal/Modal";
import CookieSettings from "./CookieSettings";
import styles from "./CookieConsent.module.css";

// Банер з'являється, доки немає вибору, і не блокує сторінку.
// «Відхилити» і «Прийняти» мають однаковий вигляд: відмовитися так само легко, як погодитися.
export default function CookieConsent() {
  const { consent, isSettingsOpen, saveConsent, openSettings, closeSettings } = useConsentStore();

  return (
    <>
      {!consent && !isSettingsOpen && (
        <section className={styles.banner} aria-labelledby="cookie-title">
          <h2 id="cookie-title" className={styles.title}>Ваш вибір щодо cookie</h2>
          <p className={styles.text}>
            Необхідні cookie забезпечують роботу сайту. З вашої згоди ми також використовуємо
            cookie Google Analytics для статистики та YouTube для показу відео. Вибір можна змінити
            будь-коли за кнопкою «Налаштування cookie» внизу сторінки.{" "}
            <a href="#cookie-policy">Докладніше</a>
          </p>
          <div className={styles.actions}>
            <Button variant="secondary" onClick={() => saveConsent(choiceForAll(false))}>
              Відхилити необов'язкові
            </Button>
            <Button variant="secondary" onClick={openSettings}>Налаштувати</Button>
            <Button variant="secondary" onClick={() => saveConsent(choiceForAll(true))}>
              Прийняти всі
            </Button>
          </div>
        </section>
      )}

      <Modal isOpen={isSettingsOpen} title="Налаштування cookie" onClose={closeSettings}>
        <CookieSettings
          initialChoice={consent?.choice ?? choiceForAll(false)}
          onSave={saveConsent}
          onClose={closeSettings}
        />
      </Modal>
    </>
  );
}
