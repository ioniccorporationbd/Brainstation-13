import type { Metadata } from "next";
import { getTranslator } from "@/i18n/server";
import { pageMetadata } from "@/i18n/seo";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Clock,
  Globe2,
  Handshake,
  Mail,
  MapPin,
  MessagesSquare,
  Phone,
} from "lucide-react";

import { COMPANY_CONTACT } from "@/config/companyContact";
import ContactForm from "./ContactForm";
import ContactPageJsonLd from "@/components/seo/ContactPageJsonLd";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getTranslator();
  return pageMetadata({
    route: "/contact",
    title: t("Contact | Magnetic Solution Limited"),
    description: t("Talk to Magnetic Solution Limited about a new project, partnership or role. Send a message through the form and our team will respond within one business day."),
  });
}

const channels = [
  {
    icon: MessagesSquare,
    title: "Start a project",
    text: "Tell us what you are building and we will map the fastest credible path.",
    cta: "Book a discovery call",
    href: "/schedule-a-call",
  },
  {
    icon: Handshake,
    title: "Partnerships",
    text: "Referrals, reselling or co-delivery — apply to the partner programme.",
    cta: "Join as partner",
    href: "/join-as-partner",
  },
  {
    icon: Briefcase,
    title: "Careers",
    text: "See the roles we are hiring for and apply directly through the form.",
    cta: "View open roles",
    href: "/career",
  },
  {
    icon: Clock,
    title: "Response time",
    text: "Every message reaches a person. We reply within one business day.",
    cta: "How we work",
    href: "/case-studies",
  },
];

export default async function ContactPage() {
  const { t } = await getTranslator();
  return (
    <main>
      <ContactPageJsonLd
        name={t("Contact | Magnetic Solution Limited")}
        description={t("Talk to Magnetic Solution Limited about a new project, partnership or role. Send a message through the form and our team will respond within one business day.")}
      />
      <section className="bg-white pb-12 max-sm:pb-7 pt-14 max-sm:pt-6 md:pb-16 md:pt-20">
        <div className="mx-auto brand-container">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#fdecec] px-4 py-1.5 text-[12.5px] font-bold uppercase tracking-normal text-[#c91f28] max-sm:flex max-sm:w-fit max-sm:mx-auto">{t("Contact")}</span>
          <h1 className="max-sm:mx-auto max-sm:text-center mt-6 max-w-[820px] font-semibold text-black text-[clamp(28px,8.387vw,36px)] leading-[1.08] tracking-[-0.035em] sm:text-[40px] md:text-[50px] lg:text-[54px]">{t("Let’s talk")}</h1>
          <p className="max-sm:mx-auto max-sm:text-center mt-5 max-w-[640px] text-[15px] md:text-[16px] leading-[1.6] text-[#52525B] text-pretty">{t("Whether you have a project in mind, a partnership to explore or a question to ask — tell us what you need and we’ll get back to you quickly.")}</p>
        </div>
      </section>

      <section className="bg-white pb-16 max-sm:pb-7 md:pb-20">
        <div className="mx-auto grid brand-container items-start gap-10 max-sm:gap-4 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div>
            <h2 className="max-sm:mx-auto max-sm:text-center text-black font-semibold text-[clamp(24px,6.9vw,29px)] leading-[1.12] tracking-[-0.03em] sm:text-[36px] md:text-[40px] lg:text-[44px]">{t("Tell us about your project")}</h2>
            <p className="mt-2 text-[15px] md:text-[16px] leading-[1.6] text-[#52525B] text-pretty">{t("Fill out the form and a member of our team will reach out to discuss how we can help.")}</p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-xl border border-[#ececec] bg-white p-7 max-sm:p-4 transition-colors duration-200 hover:border-[#c91f28]/40 md:p-7">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#fdecec] text-[#c91f28]">
                  <Phone size={19} strokeWidth={1.9} />
                </span>
                <h3 className="text-black font-semibold text-[20px] leading-[1.3] tracking-[-0.01em] sm:text-[20px] md:text-[22px] lg:text-[22px]">
                  {t("Call or Email Directly")}
                </h3>
              </div>
              <p className="mt-3 text-[14.5px] leading-[1.6] text-[#52525B] text-pretty">
                {t("Reach our team directly — no form needed.")}
              </p>
              <ul className="mt-1">
                {COMPANY_CONTACT.phones.map((phone) => (
                  <li key={phone.tel}>
                    <a
                      href={`tel:${phone.tel}`}
                      aria-label={`${t("Call us")} ${phone.display}`}
                      className="flex min-h-[44px] items-center gap-2.5 text-[14.5px] font-medium text-[#52525B] transition-colors duration-200 hover:text-[#c91f28]"
                    >
                      <Phone size={15} strokeWidth={2} className="shrink-0 text-[#c91f28]" aria-hidden />
                      <span>{phone.display}</span>
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={`mailto:${COMPANY_CONTACT.primaryEmail.mailto}`}
                    aria-label={`${t("Email us")} ${COMPANY_CONTACT.primaryEmail.display}`}
                    className="flex min-h-[44px] items-center gap-2.5 text-[14.5px] font-medium text-[#52525B] transition-colors duration-200 hover:text-[#c91f28]"
                  >
                    <Mail size={15} strokeWidth={2} className="shrink-0 text-[#c91f28]" aria-hidden />
                    <span className="min-w-0 break-words">{COMPANY_CONTACT.primaryEmail.display}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={COMPANY_CONTACT.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t("Visit our website")} ${COMPANY_CONTACT.websiteLabel}`}
                    className="flex min-h-[44px] items-center gap-2.5 text-[14.5px] font-medium text-[#52525B] transition-colors duration-200 hover:text-[#c91f28]"
                  >
                    <Globe2 size={15} strokeWidth={2} className="shrink-0 text-[#c91f28]" aria-hidden />
                    <span>{COMPANY_CONTACT.websiteLabel}</span>
                  </a>
                </li>
              </ul>
            </div>

            {channels.map((channel) => {
              const Icon = channel.icon;
              return (
                <div
                  key={channel.title}
                  className="rounded-xl border border-[#ececec] bg-white p-7 max-sm:p-4 transition-colors duration-200 hover:border-[#c91f28]/40 md:p-7"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#fdecec] text-[#c91f28]">
                      <Icon size={19} strokeWidth={1.9} />
                    </span>
                    <h3 className="text-black font-semibold text-[20px] leading-[1.3] tracking-[-0.01em] sm:text-[20px] md:text-[22px] lg:text-[22px]">
                      {t(channel.title)}
                    </h3>
                  </div>
                  <p className="mt-3 text-[14.5px] leading-[1.6] text-[#52525B] text-pretty">
                    {t(channel.text)}
                  </p>
                  <Link
                    href={channel.href}
                    className="mt-3 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#c91f28] hover:text-[#a71920]"
                  >
                    {t(channel.cta)}
                    <ArrowRight size={14} strokeWidth={2.2} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#fafafa] py-16 max-sm:py-8 md:py-20">
        <div className="mx-auto brand-container">
          <p className="text-[13px] font-bold uppercase tracking-normal text-[#c91f28] max-sm:text-center">{t("Where we are")}</p>
          <h2 className="max-sm:mx-auto max-sm:text-center mt-4 text-black font-semibold text-[clamp(24px,6.9vw,29px)] leading-[1.12] tracking-[-0.03em] sm:text-[36px] md:text-[40px] lg:text-[44px]">{t("From Bangladesh to the World")}</h2>
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="rounded-xl border border-[#ececec] bg-white p-6 md:p-7 max-sm:p-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#fdecec] text-[#c91f28]">
                  <MapPin size={19} strokeWidth={1.9} />
                </span>
                <h3 className="text-black font-semibold text-[20px] leading-[1.3] tracking-[-0.01em] sm:text-[20px] md:text-[22px] lg:text-[22px]">{t("Bangladesh — home base")}</h3>
              </div>
              <p className="mt-3 text-[15px] md:text-[16px] leading-[1.6] text-[#52525B] text-pretty">{t("Our engineering and delivery team is based in Bangladesh, working with clients across multiple time zones.")}</p>
            </div>
            <div className="rounded-xl border border-[#ececec] bg-white p-6 md:p-7 max-sm:p-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#fdecec] text-[#c91f28]">
                  <Globe2 size={19} strokeWidth={1.9} />
                </span>
                <h3 className="text-black font-semibold text-[20px] leading-[1.3] tracking-[-0.01em] sm:text-[20px] md:text-[22px] lg:text-[22px]">{t("Remote-first delivery")}</h3>
              </div>
              <p className="mt-3 text-[15px] md:text-[16px] leading-[1.6] text-[#52525B] text-pretty">{t("We collaborate remotely with clients wherever they are, with overlapping working hours agreed per engagement.")}</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
