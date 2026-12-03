import Image from "next/image";
import { Globe, Mail, Phone } from "lucide-react";
import { getTranslator } from "@/i18n/server";
import Link from "next/link";

import { COMPANY_CONTACT } from "@/config/companyContact";

const industriesLeft = [
  { label: "Fintech", href: "/industries/fintech" },
  { label: "Pharma", href: "/industries/pharma" },
  { label: "Telecom", href: "/industries/telecom" },
  { label: "Real Estate", href: "/industries/real-estate" },
  { label: "Software/ITES", href: "/industries/software-ites" },
];

const industriesRight = [
  { label: "e-Commerce", href: "/industries/e-commerce" },
  { label: "Education", href: "/industries/education" },
  { label: "Retail", href: "/industries/retail" },
  { label: "Automotive", href: "/industries/automotive" },
  { label: "Startup", href: "/industries/startup" },
];

const companyLinks = [
  { label: "About Us", href: "/about-us" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Blog", href: "/blog" },
  { label: "Career", href: "/career" },
  { label: "Contact", href: "/contact" },
];

const resourceLinks = [
  { label: "Certifications & Awards", href: "/recognitions" },
  { label: "Partners", href: "/partners" },
  { label: "Enterprise-Grade Security", href: "/enterprise-grade-security" },
  { label: "Sustainability", href: "/sustainability" },
  { label: "Events", href: "/media" },
];

/* No official Magnetic Solution Limited profile URLs have been provided yet.
   An entry with `href: null` is deliberately hidden in the footer instead of
   linking to a generic platform homepage (facebook.com, linkedin.com, ...
   are not our accounts). Drop the verified URL into `href` to restore the
   icon - the markup needs no other change. */
type SocialItem = {
  label: string;
  href: string | null;
  image: string;
  width: number;
  height: number;
};

const socialItems: SocialItem[] = [
  { label: "Facebook", href: null, image: "/images/social/facebook.svg", width: 11, height: 20 },
  { label: "LinkedIn", href: null, image: "/images/social/linkedin.svg", width: 18, height: 18 },
  { label: "Twitter X", href: null, image: "/images/social/twitter-x.svg", width: 19, height: 19 },
  { label: "YouTube", href: null, image: "/images/social/youtube.svg", width: 21, height: 16 },
  { label: "Medium", href: null, image: "/images/social/medium.svg", width: 18, height: 18 },
];

const liveSocialItems = socialItems.filter(
  (item): item is SocialItem & { href: string } => Boolean(item.href),
);

const complianceItems = [
  { label: "GDPR", image: "/images/footer/compliance-gdpr.svg", width: 64, height: 64 },
  { label: "ISO", image: "/images/footer/compliance-iso-1.svg", width: 64, height: 64 },
  { label: "ISO", image: "/images/footer/compliance-iso-2.svg", width: 64, height: 64 },
  { label: "CMMI", image: "/images/footer/compliance-cmmi.svg", width: 72, height: 64 },
];

const partnerItems = [
  {
    label: "Microsoft",
    image: "/images/footer/partner-microsoft.svg",
    width: 130,
    height: 32,
  },
  {
    label: "AWS",
    image: "/images/footer/partner-aws.svg",
    width: 105,
    height: 42,
  },
  {
    label: "Moodle",
    image: "/images/footer/partner-moodle.svg",
    width: 135,
    height: 36,
  },
  {
    label: "Google Cloud Partner",
    image: "/images/footer/partner-google-cloud.svg",
    width: 165,
    height: 42,
  },
  {
    label: "Salesforce",
    image: "/images/footer/partner-salesforce.svg",
    width: 150,
    height: 38,
  },
];

const recognizedItems = [
  {
    label: "Clutch",
    image: "/images/footer/recognized-clutch.svg",
    width: 170,
    height: 54,
  },
  {
    label: "BASIS",
    image: "/images/footer/recognized-basis.svg",
    width: 110,
    height: 50,
  },
  {
    label: "Fortune 100",
    image: "/images/footer/recognized-fortune.svg",
    width: 105,
    height: 54,
  },
  {
    label: "Inc 5000",
    image: "/images/footer/recognized-inc5000.svg",
    width: 120,
    height: 50,
  },
  {
    label: "EY Entrepreneur Of The Year",
    image: "/images/footer/recognized-ey.svg",
    width: 175,
    height: 48,
  },
  {
    label: "CMMI",
    image: "/images/footer/recognized-cmmi.svg",
    width: 80,
    height: 44,
  },
];

export default async function Footer() {
  const { t } = await getTranslator();
  return (
    <footer className="relative overflow-hidden border-t-[4px] border-[#C91F28] bg-black text-white">
      {/* Main Footer */}
      <div className="brand-container pb-10 pt-[64px]">
        <section className="footer-grid">
          {/* Logo + About */}
          <div>
            <Link
              href="/"
              aria-label={t("Magnetic Solution Limited — Home")}
              className="inline-flex rounded-xl bg-white px-4 py-4 shadow-[0_10px_30px_rgba(0,0,0,0.45)] transition-transform duration-200 hover:scale-[1.02]"
            >
              <Image
                src="/images/brand/magnetic-logo.png"
                alt={t("Magnetic Solution Limited")}
                width={502}
                height={522}
                className="h-[92px] w-auto object-contain"
                priority
              />
            </Link>

            <p className="mt-[22px] max-w-[320px] text-[15px] font-normal leading-[1.55] text-white/70 md:text-[16px]">{t("AI-ready software service company specializing in resource augmentation. We deliver 10X faster solutions for startups, SMEs, and Enterprises across Fintech, Pharma, Retail & Distribution.")}</p>

            <div className="mt-[18px] flex flex-col">
              <a
                href={`tel:${COMPANY_CONTACT.primaryPhone.tel}`}
                aria-label={`${t("Call us")} ${COMPANY_CONTACT.primaryPhone.display}`}
                className="group flex min-h-[44px] items-center gap-[10px] text-[14.5px] font-medium text-white/75 transition-colors duration-200 hover:text-white"
              >
                <Phone size={15} strokeWidth={2} className="shrink-0 text-[#C91F28]" aria-hidden />
                <span>{COMPANY_CONTACT.primaryPhone.display}</span>
              </a>
              <a
                href={`mailto:${COMPANY_CONTACT.primaryEmail.mailto}`}
                aria-label={`${t("Email us")} ${COMPANY_CONTACT.primaryEmail.display}`}
                className="group flex min-h-[44px] items-center gap-[10px] text-[14.5px] font-medium text-white/75 transition-colors duration-200 hover:text-white"
              >
                <Mail size={15} strokeWidth={2} className="shrink-0 text-[#C91F28]" aria-hidden />
                <span className="min-w-0 break-words">{COMPANY_CONTACT.primaryEmail.display}</span>
              </a>
              <a
                href={COMPANY_CONTACT.website}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t("Visit our website")} ${COMPANY_CONTACT.websiteLabel}`}
                className="group flex min-h-[44px] items-center gap-[10px] text-[14.5px] font-medium text-white/75 transition-colors duration-200 hover:text-white"
              >
                <Globe size={15} strokeWidth={2} className="shrink-0 text-[#C91F28]" aria-hidden />
                <span>{COMPANY_CONTACT.websiteLabel}</span>
              </a>
            </div>

            {liveSocialItems.length > 0 && (
              <div className="mt-[18px] flex items-center gap-[13px]">
                {liveSocialItems.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t(item.label)}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-md opacity-80 transition-opacity duration-200 hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C91F28] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]"
                  >
                    <Image
                      src={item.image}
                      alt={item.label}
                      width={item.width}
                      height={item.height}
                      className="h-auto w-auto object-contain"
                    />
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Industries */}
          <div>
            <FooterTitle>{t("Industries")}</FooterTitle>

            <div className="mt-[21px] grid grid-cols-2 gap-y-[14px] footer-ind-gap">
              <FooterLinks links={industriesLeft} />
              <FooterLinks links={industriesRight} />
            </div>
          </div>

          {/* Company */}
          <div>
            <FooterTitle>{t("Company")}</FooterTitle>

            <div className="mt-[21px]">
              <FooterLinks links={companyLinks} />
            </div>
          </div>

          {/* Resources */}
          <div>
            <FooterTitle>{t("Resources")}</FooterTitle>

            <div className="mt-[21px]">
              <FooterLinks links={resourceLinks} />
            </div>
          </div>
        </section>

        {/* Compliance + Partnerships */}
        <section className="mt-[34px] border-t border-white/10 pt-[31px]">
          <div className="grid gap-10 lg:grid-cols-[410px_1fr] lg:gap-[90px]">
            <div>
              <p className="text-[13px] font-semibold text-white">{t("Compliance:")}</p>

              <div className="mt-[24px] grid grid-cols-4 gap-[24px] max-[420px]:grid-cols-2">
                {complianceItems.map((item, index) => (
                  <div key={`${t(item.label)}-${index}`} className="w-fit">
                    <div className="flex h-[52px] items-center">
                      <Image
                        src={item.image}
                        alt={item.label}
                        width={item.width}
                        height={item.height}
                        className="h-auto max-h-[58px] w-auto object-contain"
                      />
                    </div>

                    <div className="mt-[12px] flex items-center gap-[5px]">
                      <span className="h-[8px] w-[8px] rounded-full bg-[#C91F28]" />
                      <span className="text-[12px] text-white">
                        {t(item.label)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[13px] font-semibold text-white">{t("Partnerships:")}</p>

              <div className="mt-[25px] grid grid-cols-2 items-center gap-x-[45px] gap-y-[25px] sm:grid-cols-3 lg:gap-x-[70px] xl:grid-cols-5">
                {partnerItems.map((item) => (
                  <Image
                    key={item.label}
                    src={item.image}
                    alt={item.label}
                    width={item.width}
                    height={item.height}
                    className="h-auto max-h-[42px] w-auto object-contain"
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Recognized */}
        <section className="mt-[34px] border-t border-white/10 pt-[31px]">
          <p className="text-[13px] font-semibold text-white">{t("Recognized by:")}</p>

          <div className="mt-[25px] grid grid-cols-2 items-center gap-x-[45px] gap-y-8 sm:grid-cols-3 lg:grid-cols-6 lg:gap-x-[80px]">
            {recognizedItems.map((item) => (
              <Image
                key={item.label}
                src={item.image}
                alt={item.label}
                width={item.width}
                height={item.height}
                className="h-auto max-h-[52px] w-auto object-contain"
              />
            ))}
          </div>
        </section>

        {/* Bottom Copyright */}
        <section className="mt-[35px] flex flex-col gap-5 border-t border-white/10 pt-[31px] md:flex-row md:items-center md:justify-between">
          <p className="text-[13px] font-medium text-white/80">{t("© 2026 Magnetic Solution Limited. All rights reserved.")}</p>

          {/* No approved Privacy Policy page exists in the project yet, so this
              stays plain text — no hover/link affordance that promises a page
              which is not there. Replace with a <Link href="/privacy-policy">
              once approved policy content is published. */}
          <span className="text-[13px] font-medium text-white/60">{t("Privacy Policy")}</span>
        </section>
      </div>

    </footer>
  );
}

function FooterTitle({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="flex items-center gap-[9px] text-[14px] font-semibold leading-[20px] text-white">
      <span aria-hidden className="h-[15px] w-[3px] rounded-full bg-[#C91F28]" />
      {children}
    </h4>
  );
}

async function FooterLinks({
  links,
}: {
  links: {
    label: string;
    href: string;
  }[];
}) {
  const { t } = await getTranslator();
  return (
    <ul className="space-y-[13px]">
      {links.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            className="text-[14px] font-medium leading-[20px] text-white/75 transition-colors duration-200 hover:text-[#C91F28]"
          >
            {t(item.label)}
          </Link>
        </li>
      ))}
    </ul>
  );
}
