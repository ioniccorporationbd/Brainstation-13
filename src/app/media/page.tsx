import type { Metadata } from "next";
import { getTranslator } from "@/i18n/server";
import { pageMetadata } from "@/i18n/seo";
import Link from "next/link";
import {
  ArrowRight,
  FileText,
  Image as ImageIcon,
  Mail,
  Megaphone,
  Mic,
  Newspaper,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import ContactLine from "@/components/contact/ContactLine";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getTranslator();
  return pageMetadata({
    route: "/media",
    title: t("Media | Magnetic Solution Limited"),
    description: t("Media and press resources for Magnetic Solution Limited — how to request interviews, commentary, company information and brand assets."),
  });
}

/**
 * Content policy: third-party coverage, award announcements and certification
 * news previously listed here could not be verified and were removed rather
 * than republished under Magnetic Solution Limited. Nothing on this page is a
 * dated news claim.
 */

const resources = [
  {
    icon: Newspaper,
    title: "Press inquiries",
    body: "For questions about the company, our services or a specific announcement, write to our communications team through the contact page and we will respond directly.",
  },
  {
    icon: Mic,
    title: "Interviews & commentary",
    body: "Our engineers and delivery leads can speak on fintech platforms, cloud architecture, data and product engineering for interviews or background briefings.",
  },
  {
    icon: ImageIcon,
    title: "Brand assets",
    body: "Logo files, brand colours and product screenshots for editorial use are provided on request so material stays current and correctly licensed.",
  },
  {
    icon: Megaphone,
    title: "Speaking & events",
    body: "We take part in panel sessions, meetups and technical workshops. Share the topic and audience and we will confirm availability.",
  },
];

const topics = [
  {
    title: "Fintech & payments platforms",
    body: "Wallet platforms, cross-border payments, digital lending journeys and the compliance boundaries around them.",
  },
  {
    title: "Cloud & platform engineering",
    body: "Migration strategy, infrastructure cost control and running reliable services at scale.",
  },
  {
    title: "Data, AI & automation",
    body: "Practical automation inside existing business systems — from data pipelines to assisted workflows.",
  },
  {
    title: "Product engineering",
    body: "How small, senior teams ship and maintain software that enterprises keep running for years.",
  },
];

export default async function MediaPage() {
  const { t } = await getTranslator();
  return (
    <main>
      {/* Hero */}
      <section className="bg-white max-sm:pb-[44px] pb-[64px] pt-[56px] max-sm:pt-6 text-black md:pb-[104px] md:pt-[80px]">
        <div className="mx-auto grid brand-container grid-cols-1 items-center max-sm:gap-8 gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#fdecec] px-4 py-1.5 text-[12px] font-bold uppercase tracking-normal text-[#c91f28] max-sm:flex max-sm:w-fit max-sm:mx-auto">{t("Company · Media")}</span>

            <h1 className="max-sm:mx-auto max-sm:text-center mt-6 max-w-[620px] font-semibold text-black text-[clamp(28px,8.387vw,36px)] leading-[1.08] tracking-[-0.035em] sm:text-[40px] md:text-[50px] lg:text-[54px]">{t("Media, press and brand resources")}</h1>

            <p className="max-sm:mx-auto max-sm:text-center mt-6 max-w-[560px] text-[15px] leading-[1.6] text-[#52525B] md:text-[16px] text-pretty">{t("Announcements, company information and assets for editorial use. For interviews, commentary or a press kit, our communications team responds from a single contact point.")}</p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 sm:shrink-0 rounded-lg max-sm:px-5 max-sm:py-3 max-sm:text-[14px] lg:max-xl:px-4 lg:max-xl:text-[13px] text-center bg-[#c91f28] px-7 py-3.5 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-[#a71920]"
              >{t("Contact communications")}<ArrowRight size={18} />
              </Link>
              <Link
                href="/about-us"
                className="inline-flex items-center justify-center gap-2 sm:shrink-0 rounded-lg max-sm:px-5 max-sm:py-3 max-sm:text-[14px] lg:max-xl:px-4 lg:max-xl:text-[13px] text-center border border-[#ececec] bg-white px-7 py-3.5 text-[15px] font-semibold text-black transition-colors duration-200 hover:border-[#c91f28] hover:text-[#c91f28]"
              >{t("Company overview")}</Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#ececec]">
            <img
              src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=1400&auto=format&fit=crop"
              alt={t("Newspapers and press materials laid out on a desk")}
              className="h-[280px] w-full object-cover md:h-[420px] lg:h-[480px]"
            />
          </div>
        </div>
      </section>

      {/* Resources */}
      <section className="border-y border-[#ececec] bg-[#fafafa] py-[56px] max-sm:py-8 md:py-[104px]">
        <div className="mx-auto brand-container">
          <p className="text-[13px] font-bold uppercase tracking-normal text-[#c91f28] max-sm:text-center">{t("Media resources")}</p>
          <h2 className="max-sm:mx-auto max-sm:text-center mt-3 max-w-[720px] text-black font-semibold text-[clamp(24px,6.9vw,29px)] leading-[1.12] tracking-[-0.03em] sm:text-[36px] md:text-[40px] lg:text-[44px]">{t("What we provide, and how to ask")}</h2>
          <p className="max-sm:mx-auto max-sm:text-center mt-4 max-w-[620px] text-[15px] md:text-[16px] leading-[1.6] text-[#52525B] text-pretty">{t("Requests are handled editorially rather than through a marketing funnel — you get a direct answer, not a brochure.")}</p>

          <div className="mt-10 grid grid-cols-1 gap-6 max-sm:gap-4 sm:grid-cols-2">
            {resources.map((item) => (
              <article
                key={item.title}
                className="flex gap-5 rounded-xl border border-[#ececec] bg-white p-7 max-sm:p-4 transition-colors duration-200 hover:border-[#c91f28]/50 max-sm:flex-col max-sm:items-center max-sm:gap-4 max-sm:text-center"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#fdecec] text-[#c91f28]">
                  <item.icon size={21} strokeWidth={1.9} />
                </span>
                <div>
                  <h3 className="text-black font-semibold text-[20px] leading-[1.3] tracking-[-0.01em] sm:text-[20px] md:text-[22px] lg:text-[22px]">
                    {t(item.title)}
                  </h3>
                  <p className="mt-2 text-[15px] md:text-[16px] leading-[1.6] text-[#52525B] text-pretty">
                    {t(item.body)}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Topics */}
      <section className="bg-white py-[56px] max-sm:py-8 md:py-[104px]">
        <div className="mx-auto brand-container">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[13px] font-bold uppercase tracking-normal text-[#c91f28] max-sm:text-center">{t("Topics")}</p>
              <h2 className="max-sm:mx-auto max-sm:text-center mt-3 max-w-[640px] text-black font-semibold text-[clamp(24px,6.9vw,29px)] leading-[1.12] tracking-[-0.03em] sm:text-[36px] md:text-[40px] lg:text-[44px]">{t("Subjects our team can speak to")}</h2>
            </div>
            <span className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#52525B]">
              <Sparkles size={16} className="text-[#c91f28]" />{t("Briefings arranged on request")}</span>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 max-sm:gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {topics.map((topic) => (
              <article
                key={topic.title}
                className="rounded-xl border border-[#ececec] bg-white p-7 max-sm:p-4 transition-colors duration-200 hover:border-[#c91f28]/50 max-sm:text-center"
              >
                <h3 className="text-black font-semibold text-[20px] leading-[1.3] tracking-[-0.01em] sm:text-[20px] md:text-[22px] lg:text-[22px]">
                  {t(topic.title)}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#52525B] text-pretty">
                  {t(topic.body)}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Verified note + press kit */}
      <section className="border-y border-[#ececec] bg-[#fafafa] py-12 max-sm:py-8">
        <div className="mx-auto grid brand-container grid-cols-1 gap-6 max-sm:gap-4 lg:grid-cols-2">
          <div className="flex gap-5 rounded-xl border border-[#ececec] bg-white p-7 max-sm:p-4 max-sm:flex-col max-sm:items-center max-sm:gap-4 max-sm:text-center">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#fdecec] text-[#c91f28]">
              <ShieldCheck size={21} strokeWidth={1.9} />
            </span>
            <div>
              <h3 className="text-black font-semibold text-[20px] leading-[1.3] tracking-[-0.01em] sm:text-[20px] md:text-[22px] lg:text-[22px]">{t("No unverified coverage")}</h3>
              <p className="mt-2 text-[15px] md:text-[16px] leading-[1.6] text-[#52525B] text-pretty">{t("We do not publish press coverage, award announcements or certification news that cannot be confirmed against the original source. Published articles and mentions are supplied on request with their original links.")}</p>
            </div>
          </div>

          <div className="flex gap-5 rounded-xl border border-[#ececec] bg-white p-7 max-sm:p-4 max-sm:flex-col max-sm:items-center max-sm:gap-4 max-sm:text-center">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#fdecec] text-[#c91f28]">
              <FileText size={21} strokeWidth={1.9} />
            </span>
            <div>
              <h3 className="text-black font-semibold text-[20px] leading-[1.3] tracking-[-0.01em] sm:text-[20px] md:text-[22px] lg:text-[22px]">{t("Press kit on request")}</h3>
              <p className="mt-2 text-[15px] md:text-[16px] leading-[1.6] text-[#52525B] text-pretty">{t("Company description, logo files and product imagery are sent as a single package when you tell us the publication, the story angle and your deadline.")}</p>
              <Link
                href="/contact"
                className="mt-4 inline-flex items-center gap-2 text-[14.5px] font-bold text-[#c91f28] transition-colors hover:text-[#a71920]"
              >{t("Request the press kit")}<ArrowRight size={16} strokeWidth={2.2} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-[56px] max-sm:py-8 md:py-[104px]">
        <div className="mx-auto brand-container rounded-2xl border border-[#ececec] bg-[#fafafa] px-7 py-10 max-sm:py-8 md:px-12 md:py-14">
          <div className="grid grid-cols-1 items-center gap-8 max-sm:gap-4 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className="inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-normal text-[#c91f28] max-sm:flex max-sm:w-fit max-sm:mx-auto">
                <Mail size={15} />{t("Media contact")}</p>
              <h2 className="max-sm:mx-auto max-sm:text-center mt-3 text-black font-semibold text-[clamp(24px,6.9vw,29px)] leading-[1.12] tracking-[-0.03em] sm:text-[36px] md:text-[40px] lg:text-[44px]">{t("Have a story or a deadline?")}</h2>
              <p className="mt-3 max-w-[520px] text-[15px] md:text-[16px] leading-[1.6] text-[#52525B] text-pretty">{t("Send the details through the contact form and mention media in the message — requests are routed to the people who can answer technically.")}</p>
              <ContactLine label={t("For media inquiries, email us at")} />
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:justify-end">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 sm:shrink-0 rounded-lg max-sm:px-5 max-sm:py-3 max-sm:text-[14px] lg:max-xl:px-4 lg:max-xl:text-[13px] text-center bg-[#c91f28] px-6 py-3.5 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-[#a71920]"
              >{t("Contact us")}<ArrowRight size={17} />
              </Link>
              <Link
                href="/about-us"
                className="inline-flex items-center justify-center gap-2 sm:shrink-0 rounded-lg max-sm:px-5 max-sm:py-3 max-sm:text-[14px] lg:max-xl:px-4 lg:max-xl:text-[13px] text-center border border-[#ececec] bg-white px-6 py-3.5 text-[15px] font-semibold text-black transition-colors duration-200 hover:border-[#c91f28] hover:text-[#c91f28]"
              >{t("Our approach")}</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
