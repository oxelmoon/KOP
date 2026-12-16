import { useState } from "react";
import { COOKIE_CATEGORIES, choiceForAll } from "../../config/cookies";
import Button from "../Button/Button";
import CookieTable from "./CookieTable";
import styles from "./CookieConsent.module.css";

export default function CookieSettings({ initialChoice, onSave, onClose }) {
  const [choice, setChoice] = useState(initialChoice);

  return (
    <div className={styles.settings}>
      <div className={styles.categories}>
        {COOKIE_CATEGORIES.map(({ id, title, description, required, cookies }) => (
          <div key={id} className={styles.category}>
            <label className={styles.categoryHeader}>
              <span className={styles.categoryTitle}>{title}</span>
              <span className={styles.status}>
                {required ? "Завжди ввімкнено" : choice[id] ? "Увімкнено" : "Вимкнено"}
              </span>
              <input
                type="checkbox"
                role="switch"
                className={styles.switch}
                checked={required || choice[id]}
                disabled={required}
                aria-describedby={`cookie-${id}`}
                onChange={(event) => setChoice({ ...choice, [id]: event.target.checked })}
              />
            </label>
            <p id={`cookie-${id}`} className={styles.text}>{description}</p>
            <details className={styles.details}>
              <summary>Список cookie ({cookies.length})</summary>
              <CookieTable cookies={cookies} />
            </details>
          </div>
        ))}
      </div>

      <div className={styles.settingsActions}>
        <Button onClick={() => onSave(choice)}>Зберегти вибір</Button>
        <Button variant="secondary" onClick={() => onSave(choiceForAll(false))}>
          Відхилити необов'язкові
        </Button>
        <Button variant="secondary" onClick={() => onSave(choiceForAll(true))}>Прийняти всі</Button>
        <Button variant="ghost" onClick={onClose}>Закрити без змін</Button>
      </div>
    </div>
  );
}
