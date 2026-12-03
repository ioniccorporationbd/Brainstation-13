import { SITE_URL } from "@/i18n/seo";

/**
 * ContactPage structured data for /contact.
 *
 * References the sitewide Organization and WebSite nodes by @id (defined in
 * `src/app/layout.tsx`) instead of repeating name/telephone/email/address, so
 * search engines see a single canonical entity — no duplicate or conflicting
 * contact data.
 */
export default function ContactPageJsonLd({
  name,
  description,
}: {
  name: string;
  description: string;
}) {
  const url = `${SITE_URL}/contact`;
  const data = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${url}#contactpage`,
    url,
    name,
    description,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
    mainEntity: { "@id": `${SITE_URL}/#organization` },
  };
  return (
    <script
      type="application/ld+json"
      // Static, server-built JSON (no user input) — safe to inline.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
