import React from "react";
import { getTranslator } from "@/i18n/server";
import StockPriceCaseStudyHero from "./StockPriceCaseStudyHero";
import StockPriceTrustedBySection from "./StockPriceTrustedBySection";
import StockPriceAboutSection from "./StockPriceAboutSection";
import StockPriceTechnologyCTASection from "./StockPriceTechnologyCTASection";
import ContactLine from "@/components/contact/ContactLine";

import type { Metadata } from "next";
import { pageMetadata } from "@/i18n/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getTranslator();
  return pageMetadata({
    route: "/services/business-intelligence",
    title: t("Business Intelligence & AI Analytics Solutions | Magnetic Solution Limited"),
    description: t("Turn raw data into decisions with AI-driven business intelligence, predictive analytics and machine-learning proof-of-concept solutions."),
  });
}


const page = async () => {
  const { t } = await getTranslator();
  return (
    <div>
      <StockPriceCaseStudyHero />
      <StockPriceTrustedBySection />
      <StockPriceAboutSection />
      <StockPriceTechnologyCTASection />
      <section className="bg-white pb-[52px] max-sm:pb-7 md:pb-[72px]">
        <div className="brand-container">
          <ContactLine
            className="!mt-0 justify-center text-center"
            label={t("For business intelligence enquiries, email us at")}
          />
        </div>
      </section>
    </div>
  );
};

export default page;
