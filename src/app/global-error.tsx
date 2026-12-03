"use client";

import {
  HTML_LANG,
  LOCALE_COOKIE,
  defaultLocale,
  normalizeLocale,
  type Locale,
} from "@/i18n/config";
import { tFor } from "@/i18n/translate";
import { COMPANY_CONTACT } from "@/config/companyContact";

/** This boundary replaces the root layout, so the language provider is gone —
 *  read the persisted locale straight from the cookie instead. */
function readLocale(): Locale {
  if (typeof document === "undefined") return defaultLocale;
  const match = document.cookie.match(
    new RegExp(`(?:^|;\\s*)${LOCALE_COOKIE}=([^;]*)`),
  );
  return match ? normalizeLocale(decodeURIComponent(match[1])) : defaultLocale;
}

/**
 * Last-resort boundary. Replaces the root layout, so it must render
 * <html>/<body> itself and cannot rely on Tailwind being loaded — the styles
 * below are self-contained and mirror the shared ErrorPage design.
 */
export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const locale = readLocale();
  const t = tFor(locale);
  return (
    <html lang={HTML_LANG[locale]}>
      <body>
        <style>{`
          :root { color-scheme: light; }
          * { box-sizing: border-box; }
          body {
            margin: 0;
            background: #ffffff;
            color: #000000;
            font-family: Ubuntu, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Arial, sans-serif;
            -webkit-font-smoothing: antialiased;
          }
          .ge-wrap {
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            text-align: center;
            padding: 64px 24px 88px;
          }
          .ge-logo { height: 54px; width: auto; margin-bottom: 28px; }
          .ge-pill {
            display: inline-block;
            background: #fdecec;
            color: #c91f28;
            font-size: 12.5px;
            font-weight: 700;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            border-radius: 999px;
            padding: 6px 14px;
            margin-bottom: 22px;
          }
          .ge-code {
            font-size: clamp(84px, 18vw, 148px);
            font-weight: 700;
            line-height: 0.9;
            letter-spacing: -0.055em;
            margin: 0;
            user-select: none;
          }
          .ge-code .accent { color: #c91f28; }
          .ge-title {
            font-size: clamp(27px, 4.5vw, 50px);
            font-weight: 600;
            letter-spacing: -0.02em;
            line-height: 1.15;
            margin: 24px 0 0;
          }
          .ge-desc {
            font-size: 15px;
            line-height: 1.6;
            color: #52525B;
            max-width: 540px;
            margin: 16px 0 0;
          }
          .ge-actions {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: center;
            gap: 12px;
            margin-top: 36px;
          }
          .ge-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            border-radius: 8px;
            padding: 14px 24px;
            font-size: 15px;
            font-weight: 600;
            text-decoration: none;
            cursor: pointer;
            transition: background-color 0.2s, border-color 0.2s, color 0.2s;
          }
          .ge-btn-primary { background: #c91f28; color: #ffffff; border: 1px solid #c91f28; }
          .ge-btn-primary:hover { background: #a71920; border-color: #a71920; }
          .ge-btn-secondary { background: #ffffff; color: #000000; border: 1px solid #ececec; }
          .ge-btn-secondary:hover { border-color: #c91f28; color: #c91f28; }
          .ge-contact {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: center;
            gap: 4px 26px;
            margin-top: 16px;
          }
          .ge-contact a {
            display: inline-flex;
            align-items: center;
            min-height: 44px;
            font-size: 14.5px;
            font-weight: 600;
            color: #000000;
            text-decoration: none;
          }
          .ge-contact a:hover { color: #c91f28; }
          .ge-contact .lbl { color: #52525B; font-weight: 500; margin-right: 6px; }
          .ge-note { margin-top: 22px; font-size: 13.5px; color: #8a8f98; }
          /* The "Contact our team" action keeps a 44px-tall tap area without
             changing the visual weight of the note line. */
          .ge-note a {
            display: inline-flex;
            align-items: center;
            min-height: 44px;
            margin: -12px 0;
            padding: 0 2px;
            color: #000000;
            font-weight: 600;
            text-underline-offset: 4px;
            text-decoration-color: #c91f28;
          }
          .ge-note a:focus-visible,
          .ge-contact a:focus-visible,
          .ge-btn:focus-visible { outline: 2px solid #c91f28; outline-offset: 2px; }
          .ge-note a:hover { color: #c91f28; }
        `}</style>
        <main className="ge-wrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/brand/magnetic-logo.png"
            alt={t("Magnetic Solution Limited")}
            className="ge-logo"
          />
          <title>{t("Internal Server Error | Magnetic Solution Limited")}</title>
          <meta name="robots" content="noindex, nofollow" />
          <span className="ge-pill">{t("Error 500")}</span>
          <p className="ge-code">
            5<span className="accent">0</span>0
          </p>
          <h1 className="ge-title">{t("Something went wrong")}</h1>
          <p className="ge-desc">{t("The application could not start this page. Try again — if it keeps happening, contact our team and we will look into it right away.")}</p>
          <div className="ge-actions">
            <button
              type="button"
              onClick={reset}
              className="ge-btn ge-btn-primary"
            >{t("Try Again")}</button>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/" className="ge-btn ge-btn-secondary">{t("Back to Home")}</a>
          </div>
          <div className="ge-contact">
            <a href={`tel:${COMPANY_CONTACT.primaryPhone.tel}`} aria-label={`${t("Call us")} ${COMPANY_CONTACT.primaryPhone.display}`}>
              <span className="lbl">{t("Call us")}:</span>
              {COMPANY_CONTACT.primaryPhone.display}
            </a>
            <a href={`mailto:${COMPANY_CONTACT.primaryEmail.mailto}`} aria-label={`${t("Email us")} ${COMPANY_CONTACT.primaryEmail.display}`}>
              <span className="lbl">{t("Email us")}:</span>
              {COMPANY_CONTACT.primaryEmail.display}
            </a>
          </div>
          <p className="ge-note">
            {t("Need help?")}{" "}
            <a href="/contact">{t("Contact our team")}</a>
          </p>
        </main>
      </body>
    </html>
  );
}
