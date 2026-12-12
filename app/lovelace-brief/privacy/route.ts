export const dynamic = "force-static";

export function GET() {
  return new Response(
    `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="How Art Britannia Ltd handles personal data in Lovelace Brief.">
  <title>Lovelace Brief Privacy Policy</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #f9f7f8; color: #17161c; font: 17px/1.65 system-ui, sans-serif; }
    header { background: #ffa7d4; }
    .content { width: min(100% - 48px, 720px); margin-inline: auto; }
    header .content { padding-block: 28px; }
    nav { display: flex; flex-wrap: wrap; gap: 8px 24px; font-weight: 700; }
    a { color: #672045; overflow-wrap: anywhere; text-underline-offset: .18em; }
    header a { color: #17161c; }
    a:focus-visible { outline: 2px solid currentColor; outline-offset: 4px; }
    h1 { font-size: clamp(2.5rem, 9vw, 5rem); letter-spacing: -.065em; line-height: 1; margin: 12px 0 0; }
    h2 { font-size: 1.4rem; line-height: 1.25; margin: 32px 0 8px; }
    p { margin: 0 0 12px; }
    main { padding-block: 22px 60px; }
    address { font-style: normal; }
  </style>
</head>
<body>
  <header><div class="content">
    <nav aria-label="Lovelace Brief links"><a href="/lovelace-brief">Lovelace Brief</a><a href="/lovelace-brief/support">Support</a></nav>
    <h1>Privacy Policy</h1>
  </div></header>
  <main class="content">
    <p>Effective 12 December 2026.</p>
    <section>
      <h2>Who we are</h2>
      <p>ART BRITANNIA LTD operates Lovelace Brief and is responsible for the personal data described here.</p>
      <address>Company number 16631916. Registered office at 12 Mulberry Place, Pinnell Road, London SE9 6AR, United Kingdom. Email <a href="mailto:hello@artbritannia.com">hello@artbritannia.com</a>.</address>
    </section>
    <section>
      <h2>What we use and why</h2>
      <p>To provide the service you request, we use your account email and identifier to manage access and sign-in, and store your saved stories against your account so you can find them again. If available on your account, we store the topic phrases and briefing preferences you choose to save. Archive searches are sent to our backend to return results.</p>
      <p>Our service provider records authentication and technical information, which can include session identifiers, IP addresses, and sign-in activity. We use this information for our legitimate interests in keeping the service secure, diagnosing faults, and preventing misuse. When you contact us, we use the details you provide to respond and resolve the issue.</p>
    </section>
    <section>
      <h2>Service providers and source links</h2>
      <p>Supabase provides authentication and database hosting. When shared editorial AI analysis is enabled, we send source article titles, excerpts, and publication dates to OpenAI for that analysis. Saved lists and account profiles are separate from the editorial analysis request. Our iOS app uses personal data for the purposes above and does not use it for advertising or cross-app tracking.</p>
      <p>Service providers may process data outside the UK or EEA. Where required, we rely on applicable adequacy decisions or contractual safeguards under our provider agreements. Contact us for more information about those safeguards. If you open an original source, that publisher’s privacy policy applies on its website.</p>
    </section>
    <section>
      <h2>How long we keep data</h2>
      <p>We keep account details and saved items while your account is active or as needed to handle a deletion request. We keep support records as long as needed to resolve the issue and account for our response. Security logs and backups are kept according to the periods needed for security, recovery, and the relevant service settings. We may retain records longer where required by law or to resolve a dispute.</p>
    </section>
    <section>
      <h2>Your choices and rights</h2>
      <p>Email <a href="mailto:hello@artbritannia.com?subject=Lovelace%20Brief%20privacy">hello@artbritannia.com</a> to request access, correction, deletion, restriction, or a copy of your data where applicable. You can also object to processing based on our legitimate interests. We may ask you to verify your identity before acting on a request.</p>
      <p>You can complain to the <a href="https://ico.org.uk/make-a-complaint/">UK Information Commissioner’s Office</a> or, if applicable, your local EU data protection authority.</p>
    </section>
  </main>
</body>
</html>`,
    { headers: { "Content-Type": "text/html; charset=utf-8" } },
  );
}
