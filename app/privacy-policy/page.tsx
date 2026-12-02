import type { Metadata } from 'next';
import LegalPageLayout from '@/components/LegalPageLayout';

export const metadata: Metadata = {
  title: 'Privacy Policy — MeenPay',
  description: 'How MeenPay collects, uses, and protects your information across our digital fish auction platform.',
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      subtitle="How MeenPay collects, uses, and protects personal and harbour trading information across our mobile applications and website."
      lastUpdated="December 2, 2026"
    >
      <section className="space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          1. Overview
        </h2>
        <p>
          MeenPay (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) operates a digital fish auction platform connecting boat owners (sellers), auctioneers, and fish buyers across coastal harbours. This Privacy Policy explains what information we collect, how we use it, and the choices you have when using our mobile applications and website.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          2. Information We Collect
        </h2>
        <p>Depending on your role on MeenPay, we may collect the following categories of information:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong className="text-slate-800">Account &amp; Profile Details:</strong> Full name, mobile phone number, email address, role (Buyer, Boat Owner, or Auctioneer), and primary harbour location.
          </li>
          <li>
            <strong className="text-slate-800">Harbour &amp; Vessel Verification:</strong> For Boat Owners and Auctioneers, vessel registration details, harbour permits, and identity/KYC verification records required to maintain trusted auctions.
          </li>
          <li>
            <strong className="text-slate-800">Auction &amp; Transaction Data:</strong> Catch lot listings, fish species, weighment records, lot photographs, live bids, hammer awards, onboarding fee records, and settlement summaries.
          </li>
          <li>
            <strong className="text-slate-800">Device &amp; Technical Information:</strong> Device model, operating system, app version, crash diagnostics, and push notification tokens needed to deliver real-time auction alerts.
          </li>
          <li>
            <strong className="text-slate-800">Permissions:</strong> Camera and media library access (when Boat Owners or Auctioneers upload catch photos) and approximate or harbour-level location (if enabled to identify nearby landing centres).
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          3. How We Use Your Information
        </h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>To register and verify Buyers, Boat Owners, and Auctioneers on the platform.</li>
          <li>To run live digital fish auctions, record bids accurately, and generate transparent settlement and audit summaries.</li>
          <li>To send real-time notifications regarding active lots, outbid alerts, auction outcomes, and account updates.</li>
          <li>To process one-time onboarding fees for Boat Owners and Auctioneers and prevent fraud or unauthorized bidding.</li>
          <li>To improve app reliability, performance, and user experience across coastal network conditions.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          4. Sharing of Information
        </h2>
        <p>
          We do not sell your personal information. Information is shared only as needed to operate the auction network:
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong className="text-slate-800">Between Auction Participants:</strong> Relevant lot details, winning buyer identifiers, and settlement figures are shared among the participating Boat Owner, Auctioneer, and winning Buyer to complete harbour delivery and payment.
          </li>
          <li>
            <strong className="text-slate-800">Service Providers:</strong> Trusted infrastructure, cloud hosting, SMS/OTP verification, and payment processing partners bound by confidentiality obligations.
          </li>
          <li>
            <strong className="text-slate-800">Legal Compliance:</strong> When required by applicable law, harbour authorities, or valid legal process.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          5. Data Retention &amp; Security
        </h2>
        <p>
          We use industry-standard encryption in transit and access controls to safeguard your data. Account and auction records are retained for as long as your account remains active or as required to maintain accurate harbour audit logs and comply with legal obligations.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          6. Your Rights &amp; Choices
        </h2>
        <p>
          You may request access to, correction of, or deletion of your personal information, or withdraw optional device permissions (such as camera or notifications) through your device settings. Note that deleting certain transaction or verification records may be restricted where retention is required by law or active harbour settlements.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          7. Updates to This Policy
        </h2>
        <p>
          We may update this Privacy Policy from time to time as MeenPay expands to additional harbours and features. Any changes will be posted on this page with an updated &ldquo;Last updated&rdquo; date.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          8. Contact Us
        </h2>
        <p>
          If you have any questions or requests regarding this Privacy Policy or your data, please contact us at{' '}
          <a href="mailto:contact@meenpay.com" className="text-meen-600 hover:text-meen-500 font-medium underline underline-offset-4">
            contact@meenpay.com
          </a>.
        </p>
      </section>
    </LegalPageLayout>
  );
}

