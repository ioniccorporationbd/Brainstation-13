import type { Metadata } from "next";
import { getTranslator, getLocale } from "@/i18n/server";
import { pageMetadata } from "@/i18n/seo";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Banknote,
  BookOpen,
  Bot,
  Globe2,
  GraduationCap,
  Landmark,
  MessagesSquare,
  Monitor,
  ShieldCheck,
  Wallet,
  type LucideIcon,
} from "lucide-react";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getTranslator();
  return pageMetadata({
    route: "/products",
    title: t("Products | Magnetic Solution Limited"),
    description: t("Purpose-built products for fintech, healthcare, learning and education — engineered to scale."),
  });
}

type Product = {
  label: string;
  href?: string;
  icon: LucideIcon;
  description: string;
  active?: boolean;
};

type ProductFamily = {
  title: string;
  products: Product[];
};

/* Titles, descriptions and availability mirror the existing product pages and
 * the Products mega-menu: only products the menu treats as live are linked;
 * everything else stays visibly labelled "Coming soon" and non-actionable. */
const families: ProductFamily[] = [
  {
    title: "Education",
    products: [
      {
        label: "Shikkha Chat",
        href: "/products/shikkha-chat",
        icon: MessagesSquare,
        active: true,
        description:
          "Shikkha Chat is a complete education management ERP for modern schools — administration, AI Pathshala learning, teachers, students, parents and government oversight in one secure platform.",
      },
      {
        label: "Cadet Website",
        icon: GraduationCap,
        description: "This product is not published yet. Ask us if you want early access.",
      },
    ],
  },
  {
    title: "Fintech",
    products: [
      {
        label: "Magnetic Digital Banking Software",
        href: "/products/digital-banking-software",
        icon: Landmark,
        description:
          "Digital banking platform engineering — customer onboarding, payments, cards, back-office operations and core banking integration for banks and challengers.",
      },
      {
        label: "Magnetic E-wallet Software",
        href: "/products/e-wallet-software",
        icon: Wallet,
        description:
          "E-wallet and mobile wallet platform engineering — onboarding, wallet ledger, P2P and merchant payments, agent networks, limits and back-office operations.",
      },
      {
        label: "Magnetic Digital Lending & Credit",
        href: "/products/digital-lending-credit",
        icon: Banknote,
        description:
          "Digital lending platform engineering — origination, credit decisioning, disbursement, repayment schedules and collections with an auditable trail.",
      },
      {
        label: "Magnetic Insurance 360",
        href: "/products/insurance-360",
        icon: ShieldCheck,
        description:
          "Insurance platform engineering — policy administration, underwriting workflow, claims processing, distribution portals and renewals on one connected system.",
      },
      {
        label: "Magnetic Cross Border Payments Solution",
        href: "/products/cross-border-payments-solution",
        icon: Globe2,
        description:
          "Cross-border payments platform engineering — multi-currency collections, payouts, FX, routing, reconciliation and compliance controls for money-movement businesses.",
      },
    ],
  },
  {
    title: "Healthcare",
    products: [
      {
        label: "Magnetic Omnizia",
        href: "/products/omnizia",
        icon: Activity,
        description:
          "Omnizia connects clinical, laboratory, imaging and billing systems into one patient record for care teams.",
      },
      {
        label: "Magnetic Time2Publish",
        href: "/products/time2publish",
        icon: BookOpen,
        description:
          "Time2Publish is an end-to-end publishing platform for authoring, review, approval and digital distribution.",
      },
    ],
  },
  {
    title: "AI Solution",
    products: [
      {
        label: "Magnetic NeuraFlow - Conversational AI Agent",
        href: "/products/neuraflow-conversational-ai-agent",
        icon: Bot,
        description:
          "NeuraFlow deploys conversational AI agents grounded in your own knowledge that resolve real requests and escalate gracefully.",
      },
    ],
  },
  {
    title: "LMS",
    products: [
      {
        label: "Magnetic Proctoring Pro",
        href: "/products/proctoring-pro",
        icon: Monitor,
        description:
          "Proctoring Pro combines live supervision, identity verification and AI integrity signals for fair, auditable online exams.",
      },
    ],
  },
];

export default async function Page() {
  const { t } = await getTranslator();
  const locale = await getLocale();
  const bc = locale === "bn" ? { home: "হোম", cat: "প্রোডাক্টস" } : { home: "Home", cat: "Products" };

  return (
    <main>
      <BreadcrumbJsonLd
        items={[
          { name: bc.home, path: "/" },
          { name: bc.cat, path: "/products" },
        ]}
      />

      <section className="bg-white max-sm:pb-8 max-sm:pt-6 pb-[64px] pt-[56px] text-black md:pb-[88px] md:pt-[80px]">
        <div className="grid brand-container grid-cols-1 items-center max-sm:gap-8 gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#fdecec] px-4 py-1.5 text-[12px] font-bold uppercase tracking-normal text-[#c91f28]">{t("Products")}</span>
            <h1 className="max-sm:mx-auto max-sm:text-center mt-6 max-w-[640px] font-bold text-black text-[clamp(28px,8.387vw,36px)] leading-[1.08] tracking-[-0.035em] sm:text-[40px] md:text-[50px] lg:text-[54px]">{t("Purpose-Built Products")}</h1>
            <p className="max-sm:mx-auto max-sm:text-center mt-6 max-w-[560px] text-[15px] leading-[1.6] text-[#52525B] md:text-[16px] text-pretty">{t("Purpose-built products for fintech, healthcare, learning and education — engineered to scale.")}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href="/schedule-a-call"
                className="inline-flex items-center justify-center gap-2 sm:shrink-0 rounded-lg max-sm:px-5 max-sm:py-3 max-sm:text-[14px] lg:max-xl:px-4 lg:max-xl:text-[13px] text-center bg-[#c91f28] px-7 py-3.5 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-[#a71920]"
              >{t("Schedule a call")}<ArrowRight size={18} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 sm:shrink-0 rounded-lg max-sm:px-5 max-sm:py-3 max-sm:text-[14px] lg:max-xl:px-4 lg:max-xl:text-[13px] text-center border border-[#ececec] bg-white px-7 py-3.5 text-[15px] font-semibold text-black transition-colors duration-200 hover:border-[#c91f28] hover:text-[#c91f28]"
              >{t("Send a brief")}</Link>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-[#ececec]">
            <Image
              src="/hero/slide-1b-mobile-payments.jpg"
              alt={t("Mobile payments product shown on a phone")}
              width={960}
              height={720}
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
              className="h-[280px] w-full object-cover md:h-[420px] lg:h-[480px]"
            />
          </div>
        </div>
      </section>

      <section className="border-y border-[#ececec] bg-[#fafafa] py-10 max-sm:py-7">
        <dl className="grid brand-container grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="text-[12px] font-bold uppercase tracking-normal text-[#8a8f98]">{t("Product families")}</dt>
            <dd className="mt-2 text-[15px] font-semibold leading-[1.45] text-black">{t("Education, fintech, healthcare and AI")}</dd>
          </div>
          <div>
            <dt className="text-[12px] font-bold uppercase tracking-normal text-[#8a8f98]">{t("Teams")}</dt>
            <dd className="mt-2 text-[15px] font-semibold leading-[1.45] text-black">{t("One engineering team, build and run")}</dd>
          </div>
          <div>
            <dt className="text-[12px] font-bold uppercase tracking-normal text-[#8a8f98]">{t("Integration")}</dt>
            <dd className="mt-2 text-[15px] font-semibold leading-[1.45] text-black">{t("Connected to the systems you already run")}</dd>
          </div>
          <div>
            <dt className="text-[12px] font-bold uppercase tracking-normal text-[#8a8f98]">{t("Quality")}</dt>
            <dd className="mt-2 text-[15px] font-semibold leading-[1.45] text-black">{t("Testing and security inside the pipeline")}</dd>
          </div>
        </dl>
      </section>

      <section className="bg-white py-[48px] max-sm:py-8 md:py-[104px]">
        <div className="brand-container">
          <p className="text-[13px] font-bold uppercase tracking-normal text-[#c91f28] max-sm:text-center">{t("Product families")}</p>
          <h2 className="max-sm:mx-auto max-sm:text-center mt-3 max-w-[760px] text-black font-semibold text-[clamp(24px,6.9vw,29px)] leading-[1.12] tracking-[-0.03em] sm:text-[36px] md:text-[40px] lg:text-[44px]">{t("What we build and run")}</h2>
          <p className="max-sm:mx-auto max-sm:text-center mt-4 max-w-[640px] text-[15px] leading-[1.6] text-[#52525B] md:text-[16px] text-pretty">{t("Each product has its own page with the scope, the modules and how it fits alongside your existing systems.")}</p>

          <div className="mt-10 space-y-12">
            {families.map((family) => (
              <div key={family.title}>
                <h3 className="flex items-center gap-[8px] text-[17px] font-semibold leading-[24px] text-[#050b18] before:inline-block before:h-[8px] before:w-[8px] before:bg-primary">{t(family.title)}</h3>
                <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {family.products.map((product) => {
                    const Icon = product.icon;
                    if (product.active && product.href) {
                      return (
                        <Link
                          key={product.label}
                          href={product.href}
                          className="group flex flex-col rounded-xl border border-[#ececec] bg-white p-7 max-sm:p-4 transition-colors duration-200 hover:border-[#c91f28]/50"
                        >
                          <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#fdecec] text-[#c91f28]">
                            <Icon size={21} strokeWidth={1.9} />
                          </span>
                          <h4 className="mt-5 text-black font-semibold text-[20px] leading-[1.3] tracking-[-0.01em]">{t(product.label)}</h4>
                          <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#52525B] text-pretty">{t(product.description)}</p>
                          <span className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#c91f28]">{t("View product")}<ArrowRight size={15} /></span>
                        </Link>
                      );
                    }
                    return (
                      <div
                        key={product.label}
                        aria-disabled="true"
                        className="flex flex-col rounded-xl border border-dashed border-[#e2e2e2] bg-[#fafafa] p-7 max-sm:p-4"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#eef1f5] text-[#a7b0bc]">
                            <Icon size={21} strokeWidth={1.9} />
                          </span>
                          <span className="rounded-full bg-[#eef1f5] px-[8px] py-[3px] text-[11px] font-semibold uppercase tracking-normal text-[#8a94a3]">{t("Coming soon")}</span>
                        </div>
                        <h4 className="mt-5 text-[#5f6674] font-semibold text-[20px] leading-[1.3] tracking-[-0.01em]">{t(product.label)}</h4>
                        <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#8a8f98] text-pretty">{t(product.description)}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[#ececec] bg-[#fafafa] py-[48px] max-sm:py-8 md:py-[104px]">
        <div className="brand-container">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <h2 className="max-sm:mx-auto max-sm:text-center text-black font-semibold text-[clamp(24px,6.9vw,29px)] leading-[1.12] tracking-[-0.03em] sm:text-[36px] md:text-[40px] lg:text-[44px]">{t("See how it is built")}</h2>
              <p className="mt-3 max-w-[520px] text-[15px] leading-[1.6] text-[#52525B] text-pretty">{t("Testimonials and case studies show the same engineering work in production.")}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:justify-end">
              <Link
                href="/testimonials"
                className="inline-flex items-center justify-center gap-2 sm:shrink-0 rounded-lg max-sm:px-5 max-sm:py-3 max-sm:text-[14px] lg:max-xl:px-4 lg:max-xl:text-[13px] text-center bg-[#c91f28] px-6 py-3.5 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-[#a71920]"
              >{t("View testimonials")}<ArrowRight size={17} />
              </Link>
              <Link
                href="/case-studies"
                className="inline-flex items-center justify-center gap-2 sm:shrink-0 rounded-lg max-sm:px-5 max-sm:py-3 max-sm:text-[14px] lg:max-xl:px-4 lg:max-xl:text-[13px] text-center border border-[#ececec] bg-white px-6 py-3.5 text-[15px] font-semibold text-black transition-colors duration-200 hover:border-[#c91f28] hover:text-[#c91f28]"
              >{t("See our work")}</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white max-sm:pb-8 pb-[48px] pt-[48px] md:pb-[96px] md:pt-[88px]">
        <div className="brand-container rounded-2xl border border-[#ececec] bg-white px-7 py-10 md:px-12 md:py-14">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <h2 className="max-sm:mx-auto max-sm:text-center text-black font-semibold text-[clamp(24px,6.9vw,29px)] leading-[1.12] tracking-[-0.03em] sm:text-[36px] md:text-[40px] lg:text-[44px]">{t("Not sure where to start?")}</h2>
              <p className="mt-3 max-w-[520px] text-[15px] leading-[1.6] text-[#52525B] text-pretty">{t("Tell us the goal — we will map the shortest safe path to value.")}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:justify-end">
              <Link
                href="/schedule-a-call"
                className="inline-flex items-center justify-center gap-2 sm:shrink-0 rounded-lg max-sm:px-5 max-sm:py-3 max-sm:text-[14px] lg:max-xl:px-4 lg:max-xl:text-[13px] text-center bg-[#c91f28] px-6 py-3.5 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-[#a71920]"
              >{t("Book a discovery call")}<ArrowRight size={17} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 sm:shrink-0 rounded-lg max-sm:px-5 max-sm:py-3 max-sm:text-[14px] lg:max-xl:px-4 lg:max-xl:text-[13px] text-center border border-[#ececec] bg-white px-6 py-3.5 text-[15px] font-semibold text-black transition-colors duration-200 hover:border-[#c91f28] hover:text-[#c91f28]"
              >{t("Contact us")}</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
