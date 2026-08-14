import type { Metadata } from "next";
import { LegalSection, PageShell } from "@/components/page-shell";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Refund Policy",
  description:
    "DueTonight's refund policy — the web app is currently free; here's how refunds will work for future premium features and subscriptions.",
  alternates: { canonical: "/refund" },
  openGraph: {
    title: "Refund Policy — DueTonight",
    description:
      "DueTonight is currently free. Here's how refunds will work for future premium features.",
    url: "/refund",
  },
};

export default function RefundPage() {
  return (
    <PageShell
      eyebrow="Legal"
      title="Refund Policy"
      lead="The short version: DueTonight is currently 100% free, so there's nothing to refund. Here's how things will work if that ever changes."
      updated="July 17, 2026"
    >
      <div className="rounded-3xl border border-border bg-surface px-6 py-2 sm:px-8">
        <LegalSection number="01" title="Free features">
          <p>
            The current version of DueTonight —{" "}
            <b>
              including classroom rooms, assignment tracking, reminders,
              attachments, and shared resources — is completely free
            </b>
            . No payment details are collected, no charges are made, and no
            refunds are applicable.
          </p>
        </LegalSection>

        <LegalSection number="02" title="Future premium features">
          <p>
            We may introduce optional premium features in the future (for
            example, advanced AI study tools). If we do:
          </p>
          <ul>
            <li>
              The core experience — rooms, assignments, and reminders — will
              remain free for students.
            </li>
            <li>
              Pricing will be clearly displayed before any purchase, with no
              hidden charges.
            </li>
            <li>This policy will be updated before premium launches.</li>
          </ul>
        </LegalSection>

        <LegalSection number="03" title="Subscription refund policy">
          <p>When paid subscriptions exist, the following will apply:</p>
          <ul>
            <li>
              Purchases made through the Apple App Store or Google Play are
              governed by those platforms&apos; refund processes; refund
              requests must be made through the respective store.
            </li>
            <li>
              For purchases made directly from us, you may request a full
              refund within 14 days of first purchase if you are unsatisfied.
            </li>
            <li>
              Refunds for renewal charges may be requested within 7 days of
              the renewal date, provided premium features were not
              substantially used in that period.
            </li>
          </ul>
        </LegalSection>

        <LegalSection number="04" title="Cancellation">
          <p>
            You will be able to cancel a subscription at any time from your
            account settings or the platform store you purchased through.
            Cancellation stops future charges; premium access continues until
            the end of the current billing period. No partial-period refunds
            are provided except where required by law.
          </p>
        </LegalSection>

        <LegalSection number="05" title="Payment disputes">
          <p>
            If you believe you were charged in error, contact us before
            opening a dispute with your bank — most issues are resolved within
            2 business days. Chargebacks filed while an active refund request
            is being processed may result in account suspension until the
            dispute is resolved.
          </p>
        </LegalSection>

        <LegalSection number="06" title="Contact">
          <p>
            Billing questions? Email{" "}
            <a
              href={`mailto:${site.emails.support}`}
              className="text-accent underline underline-offset-4"
            >
              {site.emails.support}
            </a>{" "}
            with the subject line &ldquo;Billing&rdquo; and we&apos;ll get
            back to you within 2 business days.
          </p>
        </LegalSection>
      </div>
    </PageShell>
  );
}
