import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Tyre Inquiries, Quotes & Support",
  description:
    "Get in touch with J. Rashid & Sons for authentic tyre quotes, dealership inquiries, 3D alignment assistance, and corporate fleet solutions in Pakistan.",
  keywords: [
    "contact J Rashid Sons",
    "tyre quote Pakistan",
    "tyre helpline Lahore",
    "Yokohama customer support Pakistan",
    "dealership application J Rashid",
    "tyre shop Lahore contact",
    "J Rashid Badami Bagh Lahore contact",
    "tyre quote Lahore",
  ],
  alternates: {
    canonical: "https://jrashid.com.pk/contact",
  },
  openGraph: {
    title: "Contact J. Rashid & Sons | Tyre Support & Wholesale Quotes",
    description:
      "Have questions or need a tyre quotation? Contact Pakistan's premier official importer and distributor network.",
    url: "https://jrashid.com.pk/contact",
    siteName: "J. Rashid & Sons",
    locale: "en_PK",
    type: "website",
    images: [
      {
        url: "/images/showroom.jpg",
        alt: "Contact J. Rashid & Sons Lahore Pakistan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact J. Rashid & Sons | Tyre Support & Wholesale Quotes",
    description:
      "Have questions or need a tyre quotation? Contact Pakistan's premier official importer and distributor network.",
    images: ["/images/showroom.jpg"],
  },
};

const contactJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": "https://jrashid.com.pk/contact/#webpage",
      url: "https://jrashid.com.pk/contact",
      name: "Contact J. Rashid & Sons",
      description:
        "Contact J. Rashid & Sons for tyre quotations, wholesale dealership inquiries, and 3D wheel alignment in Lahore, Pakistan.",
      isPartOf: { "@id": "https://jrashid.com.pk/#website" },
      mainEntity: { "@id": "https://jrashid.com.pk/#store" },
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
          name: "Contact Us",
          item: "https://jrashid.com.pk/contact",
        },
      ],
    },
  ],
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      {children}
    </>
  );
}
