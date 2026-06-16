import type { Metadata } from "next";

const APP_NAME = process.env.NEXT_PUBLIC_APP_NAME || "CipherShield";
const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://ciphershield.com";

export const defaultMetadata: Metadata = {
  metadataBase: new URL(APP_URL),
  title: {
    default: `${APP_NAME} — Enterprise Cybersecurity Services`,
    template: `%s | ${APP_NAME}`,
  },
  description:
    "CipherShield delivers enterprise-grade penetration testing, cloud security assessments, and AI security services. Protect your digital assets with certified security experts.",
  keywords: [
    "cybersecurity",
    "penetration testing",
    "API security",
    "cloud security",
    "AI security",
    "web application security",
    "security audit",
  ],
  authors: [{ name: APP_NAME }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: APP_URL,
    siteName: APP_NAME,
    title: `${APP_NAME} — Enterprise Cybersecurity Services`,
    description:
      "Protect your organization with expert penetration testing and security assessments.",
  },
  twitter: {
    card: "summary_large_image",
    title: APP_NAME,
    description: "Enterprise-grade cybersecurity services and penetration testing.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export function generateJsonLd(type: "Organization" | "WebSite" | "Service", data?: Record<string, unknown>) {
  const base = {
    "@context": "https://schema.org",
    "@type": type,
  };

  if (type === "Organization") {
    return {
      ...base,
      name: APP_NAME,
      url: APP_URL,
      logo: `${APP_URL}/logo.png`,
      description: defaultMetadata.description,
      sameAs: [],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        email: "contact@ciphershield.com",
      },
      ...data,
    };
  }

  if (type === "WebSite") {
    return {
      ...base,
      name: APP_NAME,
      url: APP_URL,
      potentialAction: {
        "@type": "SearchAction",
        target: `${APP_URL}/blog?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
      ...data,
    };
  }

  return { ...base, ...data };
}
