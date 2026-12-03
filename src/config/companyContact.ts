/**
 * Centralized company contact configuration — Magnetic Solution Limited.
 *
 * Single source of truth for every first-party contact surface:
 * the global Our Offices section, page-level call CTAs, footer/structured
 * data and any future contact UI. Values are the officially approved ones;
 * do not add phone numbers, offices, emails, hours or map data here unless
 * they are formally approved.
 */

export type PhoneNumber = {
  /** Human-readable display value, exactly as approved. */
  display: string;
  /** Normalized E.164 value for tel: links. */
  tel: string;
};

export type EmailAddress = {
  /** Human-readable display value, exactly as approved. */
  display: string;
  /** mailto: target. */
  mailto: string;
};

export type OfficeLocation = {
  /** Short label ("Head Office" / "Corporate Office"). */
  label: string;
  /** Full address exactly as approved. */
  address: string;
  /** Street address line reused for Schema.org structured data. */
  streetAddress: string;
  addressLocality: string;
  addressCountry: string;
};

export const COMPANY_CONTACT = {
  name: "Magnetic Solution Limited",
  website: "https://magnetic.com.bd",
  websiteLabel: "magnetic.com.bd",

  headOffice: {
    label: "Head Office",
    address:
      "16/63 Taqwa Bhabon-1, Gobindopur, Mokhles Matubber Road, Jatrabari, Dhaka.",
    streetAddress:
      "16/63 Taqwa Bhabon-1, Gobindopur, Mokhles Matubber Road, Jatrabari",
    addressLocality: "Dhaka",
    addressCountry: "BD",
  } satisfies OfficeLocation,

  corporateOffice: {
    label: "Corporate Office",
    address:
      "FPAB Rupayon Tower, E7, Level - 7, Box Culvert Road, 2 Nayapaltan, Dhaka.",
    streetAddress:
      "FPAB Rupayon Tower, E7, Level - 7, Box Culvert Road, 2 Nayapaltan",
    addressLocality: "Dhaka",
    addressCountry: "BD",
  } satisfies OfficeLocation,

  phones: [
    { display: "+88 01958 52 42 01", tel: "+8801958524201" },
    { display: "+88 01958 52 42 02", tel: "+8801958524202" },
  ] satisfies PhoneNumber[],

  emails: [
    { display: "Info@magnetic.com.bd", mailto: "Info@magnetic.com.bd" },
    {
      display: "magneticsolutionlimited@gmail.com",
      mailto: "magneticsolutionlimited@gmail.com",
    },
  ] satisfies EmailAddress[],

  /** Primary values used in structured data / metadata. */
  primaryPhone: { display: "+88 01958 52 42 01", tel: "+8801958524201" },
  primaryEmail: { display: "Info@magnetic.com.bd", mailto: "Info@magnetic.com.bd" },
} as const;

export const COMPANY_PHONES = COMPANY_CONTACT.phones;
export const COMPANY_EMAILS = COMPANY_CONTACT.emails;
export const COMPANY_OFFICES = [
  COMPANY_CONTACT.headOffice,
  COMPANY_CONTACT.corporateOffice,
] as const;
