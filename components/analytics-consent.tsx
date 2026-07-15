"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "";
const metaPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "";
const portfolioDemo = process.env.NEXT_PUBLIC_PORTFOLIO_DEMO !== "false";
const storageKey = "kindpath_analytics_consent";

export function AnalyticsConsent() {
  const [choice, setChoice] = useState<"accepted" | "declined" | null>(null);
  const [ready, setReady] = useState(false);
  const analyticsConfigured = !portfolioDemo && Boolean(gaId || metaPixelId);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const saved = window.localStorage.getItem(storageKey);
      if (saved === "accepted" || saved === "declined") setChoice(saved);
      setReady(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  function save(value: "accepted" | "declined") {
    window.localStorage.setItem(storageKey, value);
    setChoice(value);
  }

  if (!analyticsConfigured) return null;

  return (
    <>
      {choice === "accepted" && gaId && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
          <Script id="kindpath-ga4" strategy="afterInteractive">{`
            window.dataLayer = window.dataLayer || [];
            window.gtag = function(){window.dataLayer.push(arguments);};
            window.gtag('js', new Date());
            window.gtag('config', '${gaId}', { anonymize_ip: true });
          `}</Script>
        </>
      )}

      {choice === "accepted" && metaPixelId && (
        <Script id="kindpath-meta-pixel" strategy="afterInteractive">{`
          !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
          n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}
          (window, document,'script','https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '${metaPixelId}');
          fbq('track', 'PageView');
        `}</Script>
      )}

      {ready && choice === null && (
        <section className="consent-banner" aria-label="Analytics preferences">
          <div>
            <b>Optional analytics</b>
            <p>With your permission, this site can use Meta and Google analytics to measure advertising results. The enquiry form works without them.</p>
          </div>
          <div className="consent-actions">
            <button type="button" className="button button-secondary" onClick={() => save("declined")}>Decline</button>
            <button type="button" className="button button-primary" onClick={() => save("accepted")}>Allow analytics</button>
          </div>
        </section>
      )}
    </>
  );
}
