import type { Metadata } from "next";
import { LovelaceBriefSiteHeader } from "../site-header";
import styles from "./support.module.css";

export const metadata: Metadata = {
  title: "Lovelace Brief Support",
  description: "Get help with sign-in, saved stories, and your Lovelace Brief account.",
};

const supportEmail = "hello@artbritannia.com";

export default function LovelaceBriefSupport() {
  return (
    <main className={styles.page}>
      <LovelaceBriefSiteHeader current="support" />
      <header className={styles.header}>
        <div className={styles.content}>
          <h1>Support</h1>
        </div>
      </header>

      <div className={styles.content}>
        <section className={styles.section} aria-labelledby="contact">
          <h2 id="contact">Contact support</h2>
          <a className={styles.email} href={`mailto:${supportEmail}?subject=Lovelace%20Brief%20support`}>
            {supportEmail}
          </a>
          <p>
            Include your device model, app version, and what happened. Keep your
            password and verification codes private.
          </p>
        </section>

        <section className={styles.section} aria-labelledby="account">
          <h2 id="account">Sign-in and account access</h2>
          <p>
            Lovelace Brief uses approved accounts. If you can’t sign in, email
            support with the address you use for the app. You can also contact
            us to request deletion of your account.
          </p>
          <p><a className={styles.email} href="/lovelace-brief/privacy">Privacy Policy</a></p>
        </section>
      </div>
    </main>
  );
}
