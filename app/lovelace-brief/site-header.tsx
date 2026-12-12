import styles from "./landing.module.css";

export function LovelaceBriefSiteHeader({ current }: { current?: "support" }) {
  return (
    <header className={styles.header} data-lovelace-header>
      <a className={styles.brand} href="/lovelace-brief" aria-label="Lovelace Brief home">
        lovelacebrief
      </a>
      <nav className={styles.nav} aria-label="Lovelace Brief links">
        <a href="/lovelace-brief/support" aria-current={current === "support" ? "page" : undefined}>Support</a>
        <a href="/lovelace-brief/privacy">Privacy Policy</a>
      </nav>
    </header>
  );
}
