import Script from "next/script";

export function Analytics() {
  const source = process.env.NEXT_PUBLIC_ANALYTICS_SRC;
  const domain = process.env.NEXT_PUBLIC_ANALYTICS_DOMAIN;

  if (!source || !domain) {
    return null;
  }

  return (
    <Script
      defer
      data-domain={domain}
      src={source}
      strategy="afterInteractive"
    />
  );
}
