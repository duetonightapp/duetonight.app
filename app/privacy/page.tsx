import type { Metadata } from "next";
import { LegalSection, PageShell } from "@/components/page-shell";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How DueTonight collects, uses, and protects your data — including authentication, uploaded files, analytics, cookies, and your rights.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Privacy Policy — DueTonight",
    description:
      "How DueTonight collects, uses, and protects your data.",
    url: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <PageShell
      eyebrow="Legal"
      title="Privacy Policy"
      lead="Your coursework is your business. This policy explains what we collect, why, and the controls you have over it."
      updated="July 17, 2026"
    >
      <div className="rounded-3xl border border-border bg-surface px-6 py-2 sm:px-8">
        <LegalSection number="01" title="Information we collect">
          <p>
            We collect only what DueTonight needs to work. This includes:
          </p>
          <ul>
            <li>
              <b>Account information</b> — your name, email address, and
              optional profile photo when you create an account.
            </li>
            <li>
              <b>Classroom content</b> — assignments, announcements, deadlines,
              and files posted in rooms you belong to.
            </li>
            <li>
              <b>Device information</b> — device type, operating system
              version, and push notification tokens so reminders reach you.
            </li>
            <li>
              <b>Usage data</b> — how features are used, in aggregate, to
              improve the web app.
            </li>
          </ul>
        </LegalSection>

        <LegalSection number="02" title="Authentication">
          <p>
            You can sign in with an email address or a supported third-party
            provider (such as Google or Apple). When you use a third-party
            provider, we receive your name, email, and profile photo from that
            provider — never your password. Session tokens are stored securely
            on your device and can be revoked at any time by signing out.
          </p>
        </LegalSection>

        <LegalSection number="03" title="Uploaded files">
          <p>
            Files attached to assignments or shared in rooms (documents,
            images, notes) are stored on secure cloud infrastructure and are
            visible only to members of the room they were shared in. We do not
            scan file contents for advertising purposes. You can delete files
            you uploaded at any time; room admins can also remove content from
            their rooms.
          </p>
        </LegalSection>

        <LegalSection number="04" title="Analytics">
          <p>
            We use privacy-respecting analytics to understand which features
            help students and where the web app breaks. Analytics data is
            aggregated and never used to profile individual students.
            Crash reports may include device model and OS version to help us
            fix bugs.
          </p>
        </LegalSection>

        <LegalSection number="05" title="Cookies">
          <p>
            Our website uses a small number of cookies and similar
            technologies: strictly necessary cookies (for security and theme
            preference) and optional analytics cookies. We do not use
            advertising or cross-site tracking cookies. You can control
            optional cookies through your browser settings.
          </p>
        </LegalSection>

        <LegalSection number="06" title="How we use your data">
          <ul>
            <li>Provide, maintain, and improve DueTonight&apos;s features.</li>
            <li>
              Deliver deadline reminders and room notifications you opt into.
            </li>
            <li>Respond to support requests and communicate updates.</li>
            <li>Protect the platform against abuse and fraud.</li>
          </ul>
          <p>
            We <b>never sell your personal data</b> and never share classroom
            content with advertisers.
          </p>
        </LegalSection>

        <LegalSection number="07" title="Third-party services">
          <p>
            DueTonight relies on a small set of vetted providers to operate:
            cloud hosting, file storage, push notification delivery,
            authentication, and analytics. Each provider processes data only
            on our instructions and under contractual safeguards. A current
            list of subprocessors is available on request at{" "}
            <a
              href={`mailto:${site.emails.support}`}
              className="text-accent underline underline-offset-4"
            >
              {site.emails.support}
            </a>
            .
          </p>
        </LegalSection>

        <LegalSection number="08" title="Your rights">
          <p>Depending on your region, you have the right to:</p>
          <ul>
            <li>Access a copy of the personal data we hold about you.</li>
            <li>Correct inaccurate information.</li>
            <li>Delete your data (see Account Deletion below).</li>
            <li>Export your data in a portable format.</li>
            <li>Object to or restrict certain processing.</li>
          </ul>
          <p>
            To exercise any of these rights, email us — we respond within 30
            days.
          </p>
        </LegalSection>

        <LegalSection number="09" title="Account deletion">
          <p>
            You can delete your account directly from the web app
            (Settings → Account → Delete account) or by emailing{" "}
            <a
              href={`mailto:${site.emails.support}`}
              className="text-accent underline underline-offset-4"
            >
              {site.emails.support}
            </a>
            . Deletion removes your profile and personal data from our active
            systems within 30 days. Content you shared to classroom rooms may
            remain if it is part of the room&apos;s shared history, but it
            will no longer be linked to your identity.
          </p>
        </LegalSection>

        <LegalSection number="10" title="Changes to this policy">
          <p>
            We may update this policy as DueTonight evolves. Material changes
            will be announced in the web app and the &ldquo;Last updated&rdquo;
            date above will change. Continued use after an update means you
            accept the revised policy.
          </p>
        </LegalSection>

        <LegalSection number="11" title="Contact">
          <p>
            Questions about privacy? Contact us at{" "}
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
