import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tyre Sizing Information | How to Read Tyre Sidewall Markings",
  description:
    "Decode tyre width, aspect ratio, rim diameter, load index, and speed rating markings easily. Official tyre sizing guide by J. Rashid & Sons Pakistan.",
  keywords: [
    "tyre sizing guide Pakistan",
    "how to read tyre size",
    "tyre sidewall markings explained",
    "speed rating load index chart",
    "J Rashid Sons sizing guide",
  ],
  alternates: {
    canonical: "https://jrashid.com.pk/tires-101/sizing-information",
  },
  openGraph: {
    title: "Tyre Sizing Information | J. Rashid & Sons Pakistan",
    description:
      "Understand every number and letter on your tyre sidewall before buying replacement tyres in Pakistan.",
    url: "https://jrashid.com.pk/tires-101/sizing-information",
    siteName: "J. Rashid & Sons",
    locale: "en_PK",
    type: "article",
    images: [
      {
        url: "/images/sizing-1.jpg",
        alt: "How to Read Tyre Sidewall Markings — J. Rashid & Sons",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tyre Sizing Information | J. Rashid & Sons Pakistan",
    description:
      "Understand every number and letter on your tyre sidewall before buying replacement tyres in Pakistan.",
    images: ["/images/sizing-1.jpg"],
  },
};

const sizingJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": "https://jrashid.com.pk/tires-101/sizing-information/#article",
      headline: "Tyre Sizing Information | How to Read Tyre Sidewall Markings",
      description:
        "Decode tyre width, aspect ratio, rim diameter, load index, and speed rating markings easily.",
      publisher: { "@id": "https://jrashid.com.pk/#organization" },
      mainEntityOfPage: "https://jrashid.com.pk/tires-101/sizing-information",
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
          name: "Sizing Information",
          item: "https://jrashid.com.pk/tires-101/sizing-information",
        },
      ],
    },
  ],
};

export default function SizingInformationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(sizingJsonLd) }}
      />
      {children}
    </>
  );
}
