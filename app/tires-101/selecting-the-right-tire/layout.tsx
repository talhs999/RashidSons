import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Selecting the Right Tyre | Complete Buying Guide Pakistan",
  description:
    "How to choose the best car, SUV, 4x4, or commercial tyre for Pakistani roads, weather, and driving style. Expert guide by J. Rashid & Sons.",
  keywords: [
    "selecting right tyre Pakistan",
    "best car tyres for Pakistani roads",
    "all season vs performance tyres",
    "SUV 4x4 tyre buying guide",
    "J Rashid Sons tyre guide",
  ],
  alternates: {
    canonical: "https://jrashid.com.pk/tires-101/selecting-the-right-tire",
  },
  openGraph: {
    title: "Selecting the Right Tyre | J. Rashid & Sons Pakistan",
    description:
      "Match tread patterns, vehicle requirements, and climate conditions to pick the safest tyres for Pakistan.",
    url: "https://jrashid.com.pk/tires-101/selecting-the-right-tire",
    siteName: "J. Rashid & Sons",
    locale: "en_PK",
    type: "article",
    images: [
      {
        url: "/images/hero-bg.jpg",
        alt: "Selecting the Right Tyre Guide — J. Rashid & Sons Pakistan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Selecting the Right Tyre | J. Rashid & Sons Pakistan",
    description:
      "Match tread patterns, vehicle requirements, and climate conditions to pick the safest tyres for Pakistan.",
    images: ["/images/hero-bg.jpg"],
  },
};

const guideJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": "https://jrashid.com.pk/tires-101/selecting-the-right-tire/#article",
      headline: "Selecting the Right Tyre | Complete Buying Guide Pakistan",
      description:
        "How to choose the best car, SUV, 4x4, or commercial tyre for Pakistani roads and weather conditions.",
      publisher: { "@id": "https://jrashid.com.pk/#organization" },
      mainEntityOfPage:
        "https://jrashid.com.pk/tires-101/selecting-the-right-tire",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://jrashid.com.pk",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Tires 101",
          item: "https://jrashid.com.pk/tires-101",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Selecting the Right Tyre",
          item: "https://jrashid.com.pk/tires-101/selecting-the-right-tire",
        },
      ],
    },
  ],
};

export default function SelectingRightTireLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd) }}
      />
      {children}
    </>
  );
}
