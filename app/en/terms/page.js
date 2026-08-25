import Nav from "@/components/Nav";
import Kaki from "@/components/Kaki";
import * as k from "@/data/en";
const { SYARIKAT, UI } = k;

export const metadata = {
  title: "Terms of Service",
  description: `Terms and conditions for using ${SYARIKAT.namaPenuh} services.`,
  alternates: { canonical: "/en/terms", languages: { "ms-MY": "/terma", "en-MY": "/en/terms" } },
};

const UPDATED = "25 August 2026";   // [EDIT] whenever you change this page

export default function Terms() {
  return (
    <>
      <Nav k={k} bahasa="en" />
      <main className="bekas">
        <article className="prosa">
          <h1>Terms of Service</h1>
          <p className="tarikh">Last updated {UPDATED}</p>

          <div className="amaran">
            <strong>Note to site owner:</strong> this is a general framework, not legal advice.
            Terms for a company secretarial firm touch on professional liability and statutory
            duties, so have a lawyer review them. Delete this box before launching.
          </div>

          <p>
            By using {SYARIKAT.laman} or engaging {SYARIKAT.namaPenuh} to provide services, you
            agree to the terms below.
          </p>

          <h2>1. Our services</h2>
          <p>
            We provide company secretarial services, company incorporation, accounting and tax
            preparation for businesses in Malaysia. The exact scope of each engagement is set out
            in a separate engagement letter, which prevails over these general terms if the two
            conflict.
          </p>

          <h2>2. What our services are not</h2>
          <p>
            Content on this site is general information only. It is <strong>not legal, tax or
            financial advice</strong> and should not be relied on for decisions without consulting
            a qualified professional about your specific situation.
          </p>
          <p>
            Calculators and estimates on this site produce approximate figures. Actual figures
            depend on your circumstances and are confirmed before any filing is made.
          </p>

          <h2>3. Your responsibilities</h2>
          <ul>
            <li>Provide accurate, complete and timely information</li>
            <li>Notify us of changes to directors, shareholders or addresses within 7 days</li>
            <li>Review and sign documents before the deadlines we communicate</li>
            <li>Ensure your business activities comply with Malaysian law</li>
          </ul>
          <p>
            We are not liable for fines or penalties arising from late, incomplete or inaccurate
            information you provide.
          </p>

          <h2>4. Fees and payment</h2>
          <ul>
            <li>Fees are quoted in Malaysian Ringgit and exclude SSM, LHDN and other statutory fees</li>
            <li>Recurring service fees are billed at the start of each period</li>
            <li>Invoices are payable within 30 days</li>
            <li>We may suspend services on accounts overdue by more than 60 days, after written notice</li>
            <li>Fees paid for work already commenced are non-refundable</li>
          </ul>

          <h2>5. Ending the engagement</h2>
          <p>
            Either party may terminate with 30 days written notice. On termination we will hand
            over all your statutory company records to you or your incoming secretary, once
            outstanding fees are settled.
          </p>
          <p>
            Resignation as company secretary is governed by the Companies Act 2016, which requires
            notice to SSM and a statutory waiting period.
          </p>

          <h2>6. Confidentiality</h2>
          <p>
            We keep your business affairs confidential, except where disclosure is required by law
            or a regulatory authority. This obligation continues after the engagement ends.
          </p>

          <h2>7. Limitation of liability</h2>
          <p>
            To the extent permitted by law, our total liability for any claim is limited to the
            fees you paid us in the 12 months before the event giving rise to the claim.
          </p>
          <p>
            We are not liable for indirect losses, including lost profits, business opportunities
            or goodwill.
          </p>
          <p>
            Nothing in these terms limits liability that cannot be limited by law, including for
            fraud or wilful misrepresentation.
          </p>

          <h2>8. Intellectual property</h2>
          <p>
            The content, design and code of this site belong to us. You may view and print it for
            your own use, but may not copy or redistribute it without written permission.
          </p>

          <h2>9. Changes to these terms</h2>
          <p>
            We may update these terms from time to time. Material changes will be notified by
            email to active clients at least 30 days before they take effect.
          </p>

          <h2>10. Governing law</h2>
          <p>
            These terms are governed by the laws of Malaysia, and the Malaysian courts have
            exclusive jurisdiction over any dispute.
          </p>

          <h2>Contact us</h2>
          <p>
            {SYARIKAT.namaPenuh}<br />
            {SYARIKAT.alamat}<br />
            <a href={`mailto:${SYARIKAT.emel}`}>{SYARIKAT.emel}</a>
          </p>

          <a href="/en" className="balik">{UI.balik}</a>
        </article>
      </main>
      <Kaki k={k} bahasa="en" />
    </>
  );
}
