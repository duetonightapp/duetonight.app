import Link from "next/link";
import { Mail } from "lucide-react";
import { Logo } from "@/components/logo";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  XTwitterIcon,
} from "@/components/social-icons";
import { site } from "@/lib/site";

const productLinks = [
  { href: "/#features", label: "Features" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#screens", label: "Screenshots" },
  { href: "/#faq", label: "FAQ" },
  { href: site.appUrl, label: "Open Web App" },
];

const companyLinks = [
  { href: "/about", label: "About" },
  { href: "/about#contact", label: "Contact" },
  { href: "/about#roadmap", label: "Roadmap" },
];

const legalLinks = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/refund", label: "Refund Policy" },
];

const socials = [
  { href: site.socials.twitter, label: "Twitter", Icon: XTwitterIcon },
  { href: site.socials.instagram, label: "Instagram", Icon: InstagramIcon },
  { href: site.socials.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
  { href: site.socials.github, label: "GitHub", Icon: GitHubIcon },
];

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link
              href="/"
              className="flex w-fit items-center gap-2.5 font-display text-lg font-bold tracking-tight"
            >
              <Logo />
              DueTonight
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              The classroom command center that makes sure no assignment slips
              through the cracks.
            </p>
            <div className="mt-5 flex items-center gap-2">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex size-9 items-center justify-center rounded-full glass text-muted transition-colors duration-200 hover:text-foreground"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Product">
            <h3 className="text-sm font-semibold">Product</h3>
            <ul className="mt-4 space-y-2.5">
              {productLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors duration-200 hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company">
            <h3 className="text-sm font-semibold">Company</h3>
            <ul className="mt-4 space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors duration-200 hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${site.emails.hello}`}
                  className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors duration-200 hover:text-foreground"
                >
                  <Mail className="size-3.5" />
                  {site.emails.hello}
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Legal">
            <h3 className="text-sm font-semibold">Legal</h3>
            <ul className="mt-4 space-y-2.5">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors duration-200 hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} DueTonight. All rights reserved.
          </p>
          <p className="font-mono text-xs text-muted">
            Made for students who do their best work after dark.
          </p>
        </div>
      </div>
    </footer>
  );
}
