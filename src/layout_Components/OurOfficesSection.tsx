"use client";

import { useTranslation } from "@/i18n/LanguageProvider";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Globe, Phone, Mail } from "lucide-react";
import {
  COMPANY_CONTACT,
  COMPANY_OFFICES,
  type OfficeLocation,
} from "@/config/companyContact";

/* ------------------------------------------------------------------ *
 * Global component — mounted in app/layout.tsx by OurOfficesGate, so
 * it renders site-wide.
 *
 * Two compact cards, one per approved office (Head Office / Corporate
 * Office). Every contact value comes from the centralized
 * src/config/companyContact.ts module — no contact literals here.
 * Magnetic Solution Limited design system
 * (#C91F28 red / black / white) preserved.
 * ------------------------------------------------------------------ */

const linkCls =
  "font-medium text-[#0A0A0A] underline-offset-2 transition-colors duration-200 hover:text-[#C91F28] hover:underline";

function Detail({
  icon: Icon,
  label,
  href,
  external,
  children,
}: {
  icon: typeof MapPin;
  label: string;
  href?: string;
  external?: boolean;
  children: React.ReactNode;
}) {
  const body = (
    <>
      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#C91F28]/[0.08] text-[#C91F28]">
        <Icon size={13.5} strokeWidth={2.1} />
      </span>
      <span className="min-w-0 text-[14px] leading-[1.45] text-[#0A0A0A] break-words md:text-[14.5px]">
        <span className="mr-1 text-[#6B6B73]">{label}:</span>
        {children}
      </span>
    </>
  );

  /* Link rows are the whole 44px-tall row, so the clickable area matches the
     touch-target standard instead of the 22px text line. */
  if (href) {
    return (
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="flex min-h-[44px] items-start gap-2.5 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C91F28] focus-visible:ring-offset-2"
      >
        {body}
      </a>
    );
  }

  return <div className="flex min-h-[44px] items-start gap-2.5">{body}</div>;
}

function OfficeCard({
  compact,
  office,
}: {
  compact: boolean;
  office: OfficeLocation;
}) {
  const { t } = useTranslation();
  return (
    <article
      data-office-card={office.label}
      className="group flex min-w-0 flex-col rounded-2xl border border-[#E7E7EA] bg-white p-5 shadow-[0_1px_2px_rgba(10,10,10,0.04)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#C91F28]/60 hover:shadow-[0_18px_40px_rgba(201,31,40,0.12)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-6 md:p-7"
    >
      {/* Header — official logo + office badge */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F0F0F2] pb-4">
        <Image
          src="/images/brand/magnetic-logo.png"
          alt={COMPANY_CONTACT.name}
          width={720}
          height={180}
          className="h-8 w-auto md:h-9"
        />
        <span className="rounded-full bg-[#C91F28]/10 px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-normal text-[#C91F28]">
          {t(office.label)}
        </span>
      </div>

      {/* Company name */}
      <h3
        className={
          compact
            ? "mt-4 text-[19px] font-semibold leading-[1.25] tracking-[-0.01em] text-[#0A0A0A] sm:text-[20px] md:text-[21px]"
            : "mt-4 text-[20px] font-semibold leading-[1.25] tracking-[-0.015em] text-[#0A0A0A] md:text-[22px]"
        }
      >
        {COMPANY_CONTACT.name}
      </h3>

      {/* Complete contact details — all values from the central config */}
      <div className="mt-4 flex flex-1 flex-col gap-2.5">
        <Detail icon={MapPin} label={t("Address")}>
          {office.address}
        </Detail>
        <Detail icon={Globe} label={t("Website")} href={COMPANY_CONTACT.website} external>
          <span className={linkCls}>{COMPANY_CONTACT.websiteLabel}</span>
        </Detail>
        {COMPANY_CONTACT.phones.map((phone) => (
          <Detail key={phone.tel} icon={Phone} label={t("Mobile")} href={`tel:${phone.tel}`}>
            <span className={linkCls}>{phone.display}</span>
          </Detail>
        ))}
        {COMPANY_CONTACT.emails.map((email) => (
          <Detail key={email.mailto} icon={Mail} label={t("Email")} href={`mailto:${email.mailto}`}>
            <span className={`${linkCls} [overflow-wrap:anywhere]`}>{email.display}</span>
          </Detail>
        ))}
      </div>

      {/* Footer CTA — identical in both cards */}
      <Link
        href="/contact"
        className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-full border border-[#C91F28]/25 px-4 py-1.5 text-[13px] font-semibold text-[#C91F28] transition-colors duration-200 hover:border-[#C91F28] hover:bg-[#C91F28] hover:text-white max-sm:min-h-[44px] max-sm:px-5"
      >
        {t("Contact Us")}
        <span aria-hidden>→</span>
      </Link>
    </article>
  );
}

export default function OurOfficesSection({ compact = false }: { compact?: boolean }) {
  const { t } = useTranslation();
  return (
    <section className="w-full bg-white py-[56px] sm:py-[72px] md:py-[104px]">
      <div className="brand-container">
        <div className="max-w-[620px] max-sm:mx-auto max-sm:text-center">
          <h2
            className={
              compact
                ? "text-[clamp(24px,6.9vw,29px)] font-semibold leading-[1.12] tracking-[-0.03em] text-[#0A0A0A] sm:text-[36px] md:text-[40px] lg:text-[44px] text-balance"
                : "text-[clamp(27px,8vw,32px)] font-semibold leading-[1.12] tracking-[-0.03em] text-[#0A0A0A] sm:text-[38px] md:text-[44px] text-balance"
            }
          >
            {t("Our Offices")}
          </h2>
          <p className="mt-4 text-[16px] leading-[1.5] text-[#52525B] md:text-[18px] text-pretty">
            {t("Headquartered in Bangladesh while working with clients worldwide.")}
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:mt-11 md:grid-cols-2 md:gap-6">
          {COMPANY_OFFICES.map((office) => (
            <OfficeCard key={office.label} compact={compact} office={office} />
          ))}
        </div>
      </div>
    </section>
  );
}
