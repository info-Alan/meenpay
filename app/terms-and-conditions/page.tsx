import type { Metadata } from 'next';
import LegalPageLayout from '@/components/LegalPageLayout';

export const metadata: Metadata = {
  title: 'Terms & Conditions — MeenPay',
  description: 'Terms and Conditions governing the use of the MeenPay digital fish auction platform.',
};

export default function TermsAndConditionsPage() {
  return (
    <LegalPageLayout
      title="Terms & Conditions"
      subtitle="The rules and responsibilities that govern Buyers, Boat Owners, and Auctioneers using the MeenPay platform."
      lastUpdated="December 2, 2026"
    >
      <section className="space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          1. Acceptance of Terms
        </h2>
        <p>
          By accessing or using the MeenPay website or mobile applications, you agree to be bound by these Terms &amp; Conditions and our Privacy Policy. If you are using MeenPay on behalf of a vessel, fishing business, or harbour society, you confirm that you are authorized to bind that entity to these terms.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          2. Platform Role
        </h2>
        <p>
          MeenPay provides a digital technology platform that facilitates transparent fish auctions between Boat Owners (sellers), Auctioneers, and Buyers. Unless explicitly stated otherwise, MeenPay acts as a technology facilitator and is not the owner, catcher, or physical custodian of the fish lots listed on the platform.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          3. Eligibility &amp; Account Verification
        </h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>Users must be at least 18 years of age and legally capable of entering into binding commercial transactions.</li>
          <li>You agree to provide accurate registration, harbour, and vessel details and to keep your account credentials secure.</li>
          <li>MeenPay reserves the right to verify identities, vessel documents, and harbour permits before activating or maintaining Seller or Auctioneer accounts.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          4. Onboarding &amp; Platform Fees
        </h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong className="text-slate-800">Buyers:</strong> Registration, app access, and bidding on MeenPay are free to use for Buyers.
          </li>
          <li>
            <strong className="text-slate-800">Boat Owners (Sellers) &amp; Auctioneers:</strong> Boat Owners and Auctioneers are subject to a one-time onboarding fee for vessel/account verification, digital console setup, and platform activation as communicated during onboarding.
          </li>
          <li>All applicable fees are disclosed clearly prior to payment. Onboarding fees are generally non-refundable once verification and account activation have been completed.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          5. Auction Rules &amp; Binding Bids
        </h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong className="text-slate-800">Lot Accuracy:</strong> Boat Owners and Auctioneers must ensure that catch species, weighment, photographs, and lot condition details are represented honestly and accurately.
          </li>
          <li>
            <strong className="text-slate-800">Binding Commitments:</strong> Every bid placed by a Buyer during a live auction is a binding offer to purchase the lot at that price. Once an Auctioneer awards the hammer (closes the lot), the winning Buyer and Seller are committed to completing the trade.
          </li>
          <li>
            <strong className="text-slate-800">Settlements &amp; Delivery:</strong> Physical inspection, dockside handover, and settlement must be completed in accordance with the harbour&apos;s agreed timelines and MeenPay&apos;s recorded auction summary.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          6. Prohibited Conduct
        </h2>
        <p>Users may not:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li>Manipulate auction prices, place fake or shill bids, or collude to distort fair market bidding.</li>
          <li>Misrepresent fish species, weight, quality, or vessel origin.</li>
          <li>Default repeatedly on winning bids or fail to deliver awarded catch lots without valid cause.</li>
          <li>Attempt to reverse-engineer, disrupt, or gain unauthorized access to MeenPay systems.</li>
        </ul>
        <p>
          MeenPay may suspend or terminate accounts that violate these rules or compromise harbour trust.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          7. Limitation of Liability
        </h2>
        <p>
          To the maximum extent permitted by law, MeenPay is not liable for indirect, incidental, or consequential damages, network outages at coastal harbours, or disputes regarding physical catch quality after dockside handover. MeenPay provides digital auction logs to assist parties in resolving disputes transparently.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          8. Governing Law
        </h2>
        <p>
          These Terms &amp; Conditions are governed by the laws of India. Any disputes arising out of or relating to the use of MeenPay shall be subject to the exclusive jurisdiction of the competent courts in Kerala, India.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          9. Contact Us
        </h2>
        <p>
          For questions regarding these Terms &amp; Conditions, please reach out to us at{' '}
          <a href="mailto:contact@meenpay.com" className="text-meen-600 hover:text-meen-500 font-medium underline underline-offset-4">
            contact@meenpay.com
          </a>.
        </p>
      </section>
    </LegalPageLayout>
  );
}

