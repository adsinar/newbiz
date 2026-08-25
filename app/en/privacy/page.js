import Nav from "@/components/Nav";
import Kaki from "@/components/Kaki";
import * as k from "@/data/en";
const { SYARIKAT, UI } = k;

export const metadata = {
  title: "Privacy Policy",
  description: `How ${SYARIKAT.namaPenuh} collects, uses and protects your personal data under Malaysia's Personal Data Protection Act 2010.`,
  alternates: { canonical: "/en/privacy", languages: { "ms-MY": "/privasi", "en-MY": "/en/privacy" } },
};

const UPDATED = "25 August 2026";   // [EDIT] whenever you change this page

export default function Privacy() {
  return (
    <>
      <Nav k={k} bahasa="en" />
      <main className="bekas">
        <article className="prosa">
          <h1>Privacy Policy</h1>
          <p className="tarikh">Last updated {UPDATED}</p>

          <div className="amaran">
            <strong>Note to site owner:</strong> this is a starting framework, not legal advice.
            Have a lawyer review it before relying on it, particularly if you process client
            data on behalf of other firms. Delete this box before launching.
          </div>

          <p>
            {SYARIKAT.namaPenuh} (&quot;we&quot;) respects your privacy. This policy explains what
            personal data we collect through {SYARIKAT.laman}, why we collect it, and what rights
            you have over it under the <strong>Personal Data Protection Act 2010 (PDPA)</strong>.
          </p>

          <h2>What we collect</h2>
          <p>Data you give us directly:</p>
          <ul>
            <li>Name, phone number and email address when you contact us</li>
            <li>Company name and business details for SSM name searches</li>
            <li>Director IC numbers and addresses when you appoint us to incorporate a company</li>
            <li>Financial and tax records when you use our accounting services</li>
          </ul>
          <p>Technical data we collect automatically:</p>
          <ul>
            <li>IP address, browser and device type</li>
            <li>Pages visited and time spent</li>
            <li>Referral source, including any advertisement you clicked</li>
          </ul>

          <h2>Why we collect it</h2>
          <ul>
            <li><strong>To deliver services</strong> — filing documents with SSM, LHDN, EPF and SOCSO on your behalf</li>
            <li><strong>To communicate</strong> — answering enquiries and reminding you of statutory deadlines</li>
            <li><strong>Legal obligation</strong> — the Companies Act 2016 and Income Tax Act 1967 require us to keep certain records</li>
            <li><strong>To improve the site</strong> — understanding which pages are useful to visitors</li>
          </ul>

          <h2>Cookies and tracking</h2>
          <p>
            This site uses third-party tools to understand where visitors come from and which
            pages work. These tools set cookies on your device:
          </p>
          <ul>
            <li><strong>Google Analytics</strong> — anonymous visit statistics</li>
            <li><strong>Meta Pixel</strong> — measuring Facebook and Instagram ad performance</li>
            <li><strong>TikTok Pixel</strong> — measuring TikTok ad performance</li>
          </ul>
          <p>
            You can block cookies through your browser settings. The site works fully without
            tracking cookies.
          </p>

          <h2>Who sees your data</h2>
          <p>We do not sell your personal data. We share it only with:</p>
          <ul>
            <li>Relevant government authorities — SSM, LHDN, EPF, SOCSO — solely to file on your behalf</li>
            <li>Service providers who help us operate, such as our web host and payment gateway</li>
            <li>Law enforcement, where required by law</li>
          </ul>

          <h2>How long we keep it</h2>
          <p>
            Business and accounting records are kept for <strong>seven years</strong>, as required
            by the Income Tax Act 1967. Statutory company records are kept for as long as we act
            as your secretary, plus seven years afterwards. Enquiries that do not become clients
            are deleted after two years.
          </p>

          <h2>Your rights under the PDPA</h2>
          <ul>
            <li>Request a copy of the personal data we hold about you</li>
            <li>Request correction of inaccurate data</li>
            <li>Withdraw consent for marketing communications</li>
            <li>Request deletion, subject to the statutory retention periods above</li>
          </ul>
          <p>
            To exercise any of these, email us at{" "}
            <a href={`mailto:${SYARIKAT.emel}`}>{SYARIKAT.emel}</a>. We will respond within
            21 days, as the PDPA requires.
          </p>

          <h2>Security</h2>
          <p>
            Data is transmitted over an encrypted connection (HTTPS) and stored on servers with
            restricted access. That said, no online system is completely secure, and we cannot
            guarantee absolute security.
          </p>

          <h2>Contact us</h2>
          <p>
            {SYARIKAT.namaPenuh}<br />
            {SYARIKAT.alamat}<br />
            <a href={`mailto:${SYARIKAT.emel}`}>{SYARIKAT.emel}</a><br />
            <a href={`tel:${SYARIKAT.telefon}`}>{SYARIKAT.telefonPapar}</a>
          </p>

          <a href="/en" className="balik">{UI.balik}</a>
        </article>
      </main>
      <Kaki k={k} bahasa="en" />
    </>
  );
}
