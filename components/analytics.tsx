"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const MEASUREMENT_ID = "G-0KT0J2KRGH";
const CONSENT_KEY = "digital-nisal-analytics-consent";

declare global {
  interface Window {
    dataLayer: Array<unknown>;
    gtag: (...args: unknown[]) => void;
  }
}

function sendPageView(path: string) {
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || ((...args: unknown[]) => window.dataLayer.push(args));
  window.gtag("event", "page_view", {
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
  });
}

export function Analytics() {
  const pathname = usePathname();
  const [consent, setConsent] = useState<"granted" | "denied" | null>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem(CONSENT_KEY);
    if (saved === "granted" || saved === "denied") setConsent(saved);
  }, []);

  useEffect(() => {
    if (consent === "granted") sendPageView(pathname || "/");
  }, [consent, pathname]);

  const chooseConsent = (value: "granted" | "denied") => {
    window.localStorage.setItem(CONSENT_KEY, value);
    setConsent(value);
  };

  return (
    <>
      {consent === "granted" && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${MEASUREMENT_ID}', { send_page_view: false });`}
          </Script>
        </>
      )}
      {consent === null && (
        <aside className="analytics-consent" aria-label="Analytics consent">
          <p>We use anonymous analytics to improve this website.</p>
          <div>
            <button type="button" onClick={() => chooseConsent("denied")}>Decline</button>
            <button type="button" className="analytics-consent-accept" onClick={() => chooseConsent("granted")}>Allow analytics</button>
          </div>
        </aside>
      )}
    </>
  );
}
