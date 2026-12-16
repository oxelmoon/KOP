import styles from "./CookieConsent.module.css";

export default function CookieTable({ cookies }) {
  return (
    <ul className={styles.cookieList}>
      {cookies.map(({ name, provider, purpose, duration }) => (
        <li key={name}>
          <code>{name}</code>
          <span>{purpose}</span>
          <span className={styles.muted}>{provider} · {duration}</span>
        </li>
      ))}
    </ul>
  );
}
