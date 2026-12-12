import type { Metadata } from "next";
import { LovelaceBriefHero } from "./lovelace-brief-hero";
import { LovelaceBriefSiteHeader } from "./site-header";
import styles from "./landing.module.css";

export const metadata: Metadata = {
  title: "Lovelace Brief · AI News & Research",
  description: "A daily briefing on AI research, product releases, and what they mean.",
};

export default function LovelaceBriefLanding() {
  return (
    <main className={styles.page}>
      <LovelaceBriefSiteHeader />
      <LovelaceBriefHero assets="/lovelace-brief" />
      <footer className={styles.footer}>
        <p>A daily briefing on AI research, product releases, and what they mean.</p>
        <p>iOS in TestFlight · Android planned</p>
      </footer>
    </main>
  );
}
