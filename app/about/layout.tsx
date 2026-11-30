import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | 70+ Years Tyre Importer & Distributor Legacy",
  description:
    "Learn about J. Rashid & Sons, Pakistan's pioneer tyre importer since 1948, from its first shop at Neela Gumbad, Lahore to its main branch at Circular Road, Badami Bagh, Lahore. Official distributor of Yokohama, Goodyear, Falken, Sunwide, and Warrior tyres.",
  keywords: [
    "About J Rashid Sons",
    "history of tyre importer Pakistan",
    "Yokohama importer Pakistan",
    "Goodyear distributor Pakistan",
    "tyre company Lahore",
    "tyre shop Badami Bagh Lahore",
    "tyre shop Neela Gumbad Lahore",
    "best tyre shop Lahore",
    "legacy tyre distributor",
  ],
  alternates: {
    canonical: "https://jrashid.com.pk/about",
  },
  openGraph: {
    title: "About J. Rashid & Sons | 70+ Years Tyre Excellence in Pakistan",
    description:
      "Since 1948, J. Rashid & Sons has been Pakistan's pioneer in automotive tyres, importing world-class Japanese and global tyre brands.",
    url: "https://jrashid.com.pk/about",
    siteName: "J. Rashid & Sons",
    locale: "en_PK",
    type: "website",
    images: [
      {
        url: "/images/about-history.jpg",
        alt: "J. Rashid & Sons Heritage Since 1948 in Lahore, Pakistan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About J. Rashid & Sons | 70+ Years Tyre Excellence in Pakistan",
    description:
      "Since 1948, J. Rashid & Sons has been Pakistan's pioneer in automotive tyres, importing world-class Japanese and global tyre brands.",
    images: ["/images/about-history.jpg"],
  },
};

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": "https://jrashid.com.pk/about/#webpage",
      url: "https://jrashid.com.pk/about",
      name: "About J. Rashid & Sons | 70+ Years Tyre Importer & Distributor Legacy",
      description:
        "Pakistan's pioneer tyre importer since 1948 and official distributor of Yokohama, Goodyear, Falken, Sunwide, Warrior, Atlas, and Risen tyres.",
      isPartOf: { "@id": "https://jrashid.com.pk/#website" },
      about: { "@id": "https://jrashid.com.pk/#organization" },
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
          name: "About Us",
          item: "https://jrashid.com.pk/about",
        },
      ],
    },
  ],
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
      {children}
    </>
  );
}
