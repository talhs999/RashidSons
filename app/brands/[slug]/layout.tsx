import { Metadata } from "next";
import {
  getBrandBySlug,
  getCategoriesByBrandId,
  getProductsByBrandId,
} from "@/lib/localDb";

interface LayoutProps {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);

  if (!brand) {
    return {
      title: "Brand Not Found | J. Rashid & Sons",
      robots: { index: false, follow: false },
    };
  }

  const title = `${brand.name} Tyres Pakistan | Official Importer & Warranty`;
  const description = `Official importer and distributor of authentic ${brand.name} tyres in Pakistan. Explore passenger, SUV 4x4, and commercial tyre ranges with nationwide wholesale dealers and warranty.`;
  const ogImage = brand.banner_image || brand.tire_image || brand.logo_url || "/images/hero-bg.jpg";
  const url = `https://jrashid.com.pk/brands/${brand.slug}`;

  return {
    title,
    description,
    keywords: [
      `${brand.name} tyres Pakistan`,
      `${brand.name} tyre price Pakistan`,
      `buy ${brand.name} tyres Lahore`,
      `${brand.name} authorized dealer Karachi`,
      `${brand.name} distributor Islamabad`,
      `genuine ${brand.name} tyres`,
    ],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${brand.name} Tyres Pakistan | J. Rashid & Sons`,
      description,
      url,
      siteName: "J. Rashid & Sons",
      locale: "en_PK",
      type: "website",
      images: [
        {
          url: ogImage,
          alt: `${brand.name} Tyres Pakistan — J. Rashid & Sons`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${brand.name} Tyres Pakistan | J. Rashid & Sons`,
      description,
      images: [ogImage],
    },
  };
}

export default async function BrandLayout({ children, params }: LayoutProps) {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);
  const categories = brand ? getCategoriesByBrandId(brand.id) : [];
  const products = brand ? getProductsByBrandId(brand.id) : [];

  const brandUrl = brand ? `https://jrashid.com.pk/brands/${brand.slug}` : "";

  const jsonLd = brand
    ? {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "CollectionPage",
            "@id": `${brandUrl}/#webpage`,
            url: brandUrl,
            name: `${brand.name} Tyres in Pakistan | J. Rashid & Sons`,
            description: brand.description,
            isPartOf: { "@id": "https://jrashid.com.pk/#website" },
            about: {
              "@type": "Brand",
              name: brand.name,
              url: brandUrl,
            },
            numberOfItems: products.length,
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
                name: "Brands",
                item: "https://jrashid.com.pk/brands",
              },
              {
                "@type": "ListItem",
                position: 3,
                name: brand.name,
                item: brandUrl,
              },
            ],
          },
          ...(categories.length > 0
            ? [
                {
                  "@type": "ItemList",
                  name: `${brand.name} Tyre Categories`,
                  numberOfItems: categories.length,
                  itemListElement: categories.map((cat: any, idx: number) => ({
                    "@type": "ListItem",
                    position: idx + 1,
                    name: `${brand.name} ${cat.name}`,
                    url: `${brandUrl}/${cat.slug}`,
                  })),
                },
              ]
            : []),
        ],
      }
    : null;

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      {children}
    </>
  );
}
