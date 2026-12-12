import type { Metadata } from "next";
import Image from "next/image";
import styles from "./landing.module.css";

export const metadata: Metadata = {
  title: "Lovelace Brief · AI News & Research",
  description: "A daily briefing on AI research, product releases, and what they mean.",
};

export default function LovelaceBriefLanding() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <a className={styles.brand} href="/lovelace-brief">
          <Image src="/lovelace-brief/mark.svg" width={32} height={28} alt="" unoptimized />
          Lovelace Brief
        </a>
        <nav className={styles.nav} aria-label="Lovelace Brief links">
          <a href="/lovelace-brief/support">Support</a>
          <a href="/lovelace-brief/privacy">Privacy Policy</a>
        </nav>
      </header>

      <div className={styles.hero}>
        <div className={styles.cover}>
          <p className={styles.eyebrow}>AI &amp; tech briefing</p>
          <h1 aria-label="Lovelace Brief">
            <span>love</span><span>lace</span><span>brief</span>
          </h1>
          <p className={styles.tagline}>Track everything.<br />Read what matters.</p>
        </div>

        <figure className={styles.screens}>
          <div className={styles.phones}>
            <Image className={styles.secondary} src="/lovelace-brief/briefing.png" width={1206} height={2622}
              sizes="(max-width: 700px) 35vw, 210px" alt="Weekly Briefing screen showing this week’s selected developments" />
            <Image className={styles.primary} src="/lovelace-brief/today.png" width={1206} height={2622}
              sizes="(max-width: 700px) 48vw, 265px" alt="Today screen showing AI developments, summaries, and original sources" />
          </div>
          <figcaption>A daily briefing on AI research, product releases, and what they mean.<br />iOS in TestFlight · Android planned</figcaption>
        </figure>
      </div>
    </main>
  );
}
