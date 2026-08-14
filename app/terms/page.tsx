import type { Metadata } from "next";
import { LegalSection, PageShell } from "@/components/page-shell";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "The terms that govern your use of DueTonight — accounts, classroom responsibilities, content ownership, and acceptable use.",
  alternates: { canonical: "/terms" },
  openGraph: {
    title: "Terms & Conditions — DueTonight",
    description:
      "The terms that govern your use of DueTonight.",
    url: "/terms",
  },
};

export default function TermsPage() {
  return (
    <PageShell
      eyebrow="Legal"
      title="Terms & Conditions"
      lead="The plain-language rules for using DueTonight. By creating an account you agree to everything below."
      updated="July 17, 2026"
    >
      <div className="rounded-3xl border border-border bg-surface px-6 py-2 sm:px-8">
        <LegalSection number="01" title="Acceptance of terms">
          <p>
            By accessing or using the DueTonight web app (the
            &ldquo;Service&rdquo;), you agree to be bound by these Terms &amp;
            Conditions. If you do not agree, do not use the Service. You must
            be at least 13 years old (or the minimum age of digital consent in
            your country) to create an account.
          </p>
        </LegalSection>

        <LegalSection number="02" title="User accounts">
          <ul>
            <li>
              You are responsible for the accuracy of the information on your
              account and for keeping your credentials secure.
            </li>
            <li>
              One person, one account. Accounts may not be shared, sold, or
              transferred.
            </li>
            <li>
              Notify us immediately at{" "}
              <a
                href={`mailto:${site.emails.support}`}
                className="text-accent underline underline-offset-4"
              >
                {site.emails.support}
              </a>{" "}
              if you suspect unauthorized use of your account.
            </li>
          </ul>
        </LegalSection>

        <LegalSection number="03" title="Classroom responsibilities">
          <p>
            Classroom rooms are shared spaces. Room admins (such as class
            representatives) are responsible for:
          </p>
          <ul>
            <li>
              Posting accurate assignment details and deadlines to the best of
              their knowledge.
            </li>
            <li>Moderating content shared within their rooms.</li>
            <li>
              Only admitting members who belong to the class the room
              represents.
            </li>
          </ul>
          <p>
            DueTonight is an organizational aid.{" "}
            <b>
              The official source of truth for any deadline remains your
              institution
            </b>{" "}
            — always verify critical dates through official channels.
          </p>
        </LegalSection>

        <LegalSection number="04" title="Content ownership">
          <p>
            You retain full ownership of the content you create and upload —
            notes, files, and messages. By posting content to a room, you
            grant DueTonight a limited, non-exclusive license to store,
            display, and distribute that content to the room&apos;s members,
            solely to operate the Service. This license ends when the content
            is deleted.
          </p>
        </LegalSection>

        <LegalSection number="05" title="Intellectual property">
          <p>
            The DueTonight name, logo, web app design, and software are the
            intellectual property of DueTonight and are protected by
            applicable copyright and trademark laws. You may not copy, modify,
            reverse-engineer, or create derivative works of the Service
            without our written permission.
          </p>
        </LegalSection>

        <LegalSection number="06" title="Prohibited activities">
          <p>You agree not to:</p>
          <ul>
            <li>
              Upload content that infringes copyright — including pirated
              textbooks or paywalled materials.
            </li>
            <li>
              Use the Service for academic dishonesty, including sharing exam
              answers where prohibited by your institution.
            </li>
            <li>Harass, impersonate, or harm other users.</li>
            <li>
              Attempt to breach, probe, or overload our systems, or access
              rooms you were not invited to.
            </li>
            <li>Use the Service for spam or commercial solicitation.</li>
          </ul>
        </LegalSection>

        <LegalSection number="07" title="Limitation of liability">
          <p>
            DueTonight is provided &ldquo;as is&rdquo; and &ldquo;as
            available.&rdquo; To the maximum extent permitted by law, we are
            not liable for missed deadlines, lost grades, lost data, or any
            indirect, incidental, or consequential damages arising from your
            use of the Service — including reliance on dates posted by other
            users or notification delivery failures outside our control.
          </p>
        </LegalSection>

        <LegalSection number="08" title="Account suspension">
          <p>
            We may suspend or terminate accounts that violate these terms,
            harm other users, or abuse the platform. Where practical, we will
            warn you first. You may appeal a suspension by contacting{" "}
            <a
              href={`mailto:${site.emails.support}`}
              className="text-accent underline underline-offset-4"
            >
              {site.emails.support}
            </a>
            .
          </p>
        </LegalSection>

        <LegalSection number="09" title="Changes to terms">
          <p>
            We may revise these terms as the Service evolves. Material changes
            will be announced in the web app at least 14 days before they take
            effect. Continued use after the effective date constitutes
            acceptance.
          </p>
        </LegalSection>

        <LegalSection number="10" title="Contact">
          <p>
            Questions about these terms? Reach us at{" "}
            <a
              href={`mailto:${site.emails.support}`}
              className="text-accent underline underline-offset-4"
            >
              {site.emails.support}
            </a>
            .
          </p>
        </LegalSection>
      </div>
    </PageShell>
  );
}
