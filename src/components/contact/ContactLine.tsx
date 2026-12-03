import { Mail } from "lucide-react";

import { COMPANY_CONTACT } from "@/config/companyContact";

/**
 * Compact single-line email prompt for existing CTA blocks.
 * The address always comes from the centralized company contact config.
 */
export default function ContactLine({
  label,
  className = "",
}: {
  /** Translated lead-in text, e.g. "For media inquiries, email us at". */
  label: string;
  className?: string;
}) {
  const email = COMPANY_CONTACT.primaryEmail;
  return (
    <p
      className={`mt-4 flex flex-wrap items-center gap-x-1.5 text-[14.5px] leading-[1.6] text-[#52525B] ${className}`}
    >
      <Mail size={15} aria-hidden="true" className="shrink-0 text-[#c91f28]" />
      <span>{label}</span>
      <a
        href={`mailto:${email.mailto}`}
        className="-my-2 inline-flex min-h-[44px] items-center break-all font-semibold text-[#c91f28] underline-offset-4 transition-colors hover:text-[#a71920] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c91f28]"
      >
        {email.display}
      </a>
    </p>
  );
}
